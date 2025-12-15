<template>
  <div>
    <Navbar />
    <div class="container">
      <div class="schools-list">
        <div
          v-for="school in schoolsWithExpenses"
          :key="school.school_id"
          class="school-section"
        >
          <div class="school-header">
            <h2 class="school-name">{{ school.name }}</h2>
            <span class="school-location">{{ school.city }}, {{ school.province }}</span>
          </div>
          
          <div class="categories-container">
            <div
              v-for="category in school.categories"
              :key="category.category_id"
              class="category-section"
            >
              <h3 class="category-title">{{ category.name }}</h3>
              <div class="expenses-grid">
                <div
                  v-for="expense in category.expenses"
                  :key="expense.expense_id"
                  class="expense-card"
                  @click="$router.push(`/expense/${expense.expense_id}`)"
                >
                  <div class="expense-header">
                    <h4>{{ expense.name }}</h4>
                    <span class="price">¥{{ expense.price }}</span>
                  </div>
                  <p class="expense-description">{{ expense.description }}</p>
                  <div class="rating-summary">
                    <StarRating :model-value="getAverageRating(expense.expense_id)" :readonly="true" />
                    <span class="rating-count">({{ getRatingCount(expense.expense_id) }}条评价)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import Navbar from '../components/Navbar.vue'
import StarRating from '../components/StarRating.vue'
import { useDataStore } from '../stores/data'

const dataStore = useDataStore()

// 按学校分组，每个学校下按类别分组费用
const schoolsWithExpenses = computed(() => {
  const schoolsMap = {}
  
  // 初始化学校
  dataStore.schools.forEach(school => {
    schoolsMap[school.school_id] = {
      ...school,
      categories: {}
    }
  })
  
  // 按学校和类别分组费用
  dataStore.expenseItems.forEach(expense => {
    const school = schoolsMap[expense.school_id]
    if (!school) return
    
    const categoryId = expense.category_id
    if (!school.categories[categoryId]) {
      const category = dataStore.getCategoryById(categoryId)
      school.categories[categoryId] = {
        category_id: categoryId,
        name: category ? category.name : '未知类别',
        expenses: []
      }
    }
    
    school.categories[categoryId].expenses.push(expense)
  })
  
  // 转换为数组并过滤掉没有费用的学校
  return Object.values(schoolsMap)
    .filter(school => Object.keys(school.categories).length > 0)
    .map(school => ({
      ...school,
      categories: Object.values(school.categories)
        .filter(category => category.expenses.length > 0)
    }))
})

function getAverageRating(expenseId) {
  const ratings = dataStore.getRatingsByExpenseId(expenseId)
  if (ratings.length === 0) return 0
  const sum = ratings.reduce((acc, r) => acc + r.overall_rating, 0)
  return sum / ratings.length
}

function getRatingCount(expenseId) {
  return dataStore.getRatingsByExpenseId(expenseId).length
}
</script>

<style scoped>
.schools-list {
  padding: 30px 0;
}

.school-section {
  margin-bottom: 50px;
}

.school-header {
  margin-bottom: 25px;
  padding-bottom: 15px;
  border-bottom: 2px solid #4CAF50;
}

.school-header .school-name {
  font-size: 28px;
  color: #333;
  margin-bottom: 5px;
}

.school-location {
  color: #666;
  font-size: 14px;
}

.categories-container {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.category-section {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
}

.category-title {
  font-size: 20px;
  color: #333;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #ddd;
}

.expenses-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 15px;
}

.expense-card {
  background: white;
  padding: 18px;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  cursor: pointer;
  transition: all 0.3s;
}

.expense-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.15);
}

.expense-header {
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 8px;
}

.expense-header h4 {
  font-size: 16px;
  margin: 0;
  flex: 1;
  color: #333;
  font-weight: 500;
}

.price {
  font-size: 18px;
  font-weight: bold;
  color: #4CAF50;
  white-space: nowrap;
}

.expense-description {
  color: #666;
  font-size: 13px;
  margin: 8px 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.rating-summary {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
}

.rating-count {
  color: #666;
  font-size: 12px;
}
</style>

