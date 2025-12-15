<template>
  <div>
    <Navbar />
    <div class="container">
      <div class="page-header">
        <h1>费用列表</h1>
        <p>浏览和搜索学校各项费用</p>
      </div>
      
      <div class="filters">
        <div class="filter-group">
          <label>搜索</label>
          <input
            type="text"
            v-model="searchQuery"
            placeholder="搜索费用名称或学校..."
            class="search-input"
          />
        </div>
        <div class="filter-group">
          <label>学校</label>
          <select v-model="selectedSchool" class="filter-select">
            <option value="">全部学校</option>
            <option
              v-for="school in dataStore.schools"
              :key="school.school_id"
              :value="school.school_id"
            >
              {{ school.name }}
            </option>
          </select>
        </div>
        <div class="filter-group">
          <label>费用类别</label>
          <select v-model="selectedCategory" class="filter-select">
            <option value="">全部类别</option>
            <option
              v-for="category in dataStore.expenseCategories"
              :key="category.category_id"
              :value="category.category_id"
            >
              {{ category.name }}
            </option>
          </select>
        </div>
        <div class="filter-group">
          <label>排序方式</label>
          <select v-model="sortBy" class="filter-select">
            <option value="rating">评分最高</option>
            <option value="price_asc">价格从低到高</option>
            <option value="price_desc">价格从高到低</option>
            <option value="reviews">评论最多</option>
          </select>
        </div>
      </div>

      <div class="expense-list">
        <div
          v-for="expense in filteredExpenses"
          :key="expense.expense_id"
          class="expense-item"
          @click="$router.push(`/expense/${expense.expense_id}`)"
        >
          <div class="expense-info">
            <h3>{{ expense.name }}</h3>
            <p class="expense-description">{{ expense.description }}</p>
            <div class="expense-meta">
              <span class="school-badge">{{ getSchoolName(expense.school_id) }}</span>
              <span class="category-badge">{{ getCategoryName(expense.category_id) }}</span>
            </div>
          </div>
          <div class="expense-stats">
            <div class="price">¥{{ expense.price }}</div>
            <div class="rating-info">
              <StarRating :model-value="getAverageRating(expense.expense_id)" :readonly="true" />
              <span class="rating-text">
                {{ getAverageRating(expense.expense_id).toFixed(1) }} 
                ({{ getRatingCount(expense.expense_id) }}条评价)
              </span>
            </div>
          </div>
        </div>
      </div>

      <div v-if="filteredExpenses.length === 0" class="no-results">
        <p>没有找到匹配的费用</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Navbar from '../components/Navbar.vue'
import StarRating from '../components/StarRating.vue'
import { useDataStore } from '../stores/data'

const dataStore = useDataStore()

const searchQuery = ref('')
const selectedSchool = ref('')
const selectedCategory = ref('')
const sortBy = ref('rating')

const filteredExpenses = computed(() => {
  let expenses = [...dataStore.expenseItems]

  // 搜索过滤
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    expenses = expenses.filter(expense => {
      const school = dataStore.getSchoolById(expense.school_id)
      return (
        expense.name.toLowerCase().includes(query) ||
        expense.description.toLowerCase().includes(query) ||
        (school && school.name.toLowerCase().includes(query))
      )
    })
  }

  // 学校过滤
  if (selectedSchool.value) {
    expenses = expenses.filter(e => e.school_id === parseInt(selectedSchool.value))
  }

  // 类别过滤
  if (selectedCategory.value) {
    expenses = expenses.filter(e => e.category_id === parseInt(selectedCategory.value))
  }

  // 排序
  expenses.sort((a, b) => {
    switch (sortBy.value) {
      case 'rating':
        return getAverageRating(b.expense_id) - getAverageRating(a.expense_id)
      case 'price_asc':
        return a.price - b.price
      case 'price_desc':
        return b.price - a.price
      case 'reviews':
        return getRatingCount(b.expense_id) - getRatingCount(a.expense_id)
      default:
        return 0
    }
  })

  return expenses
})

function getSchoolName(schoolId) {
  const school = dataStore.getSchoolById(schoolId)
  return school ? school.name : '未知学校'
}

function getCategoryName(categoryId) {
  const category = dataStore.getCategoryById(categoryId)
  return category ? category.name : '未知类别'
}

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
.page-header {
  margin: 40px 0;
  text-align: center;
}

.page-header h1 {
  font-size: 36px;
  margin-bottom: 10px;
}

.page-header p {
  color: #666;
  font-size: 16px;
}

.filters {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.filter-group label {
  font-weight: 500;
  font-size: 14px;
}

.search-input,
.filter-select {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
}

.search-input:focus,
.filter-select:focus {
  border-color: #4CAF50;
  outline: none;
}

.expense-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.expense-item {
  background: white;
  padding: 25px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.expense-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.15);
}

.expense-info {
  flex: 1;
}

.expense-info h3 {
  font-size: 20px;
  margin-bottom: 8px;
  color: #333;
}

.expense-description {
  color: #666;
  margin-bottom: 12px;
  font-size: 14px;
}

.expense-meta {
  display: flex;
  gap: 10px;
}

.school-badge,
.category-badge {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.school-badge {
  background: #E3F2FD;
  color: #1976D2;
}

.category-badge {
  background: #F3E5F5;
  color: #7B1FA2;
}

.expense-stats {
  text-align: right;
  margin-left: 20px;
}

.expense-stats .price {
  font-size: 24px;
  font-weight: bold;
  color: #4CAF50;
  margin-bottom: 10px;
}

.rating-info {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 5px;
}

.rating-text {
  font-size: 12px;
  color: #666;
}

.no-results {
  text-align: center;
  padding: 60px 20px;
  color: #999;
}
</style>

