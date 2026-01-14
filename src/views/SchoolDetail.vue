<template>
  <div>
    <Navbar />
    <div class="container" v-if="school">
      <div class="school-header">
        <div class="school-info">
          <h1>{{ school.name }}</h1>
          <p class="school-location">{{ school.address }}</p>
          <p class="school-location">{{ school.city }}, {{ school.province }}, {{ school.country }}</p>
          <a v-if="school.website" :href="school.website" target="_blank" class="school-website">
            {{ school.website }}
          </a>
        </div>
        <div class="school-stats-overview">
          <div class="stat-box">
            <div class="stat-number">{{ expenseCount }}</div>
            <div class="stat-label">费用项目</div>
          </div>
          <div class="stat-box">
            <div class="stat-rating-text">{{ getRatingText(avgRating) }}</div>
            <div class="stat-label">平均评分</div>
          </div>
          <div class="stat-box">
            <div class="stat-number">{{ totalRatings }}</div>
            <div class="stat-label">评价总数</div>
          </div>
        </div>
      </div>

      <div class="categories-section">
        <div
          v-for="category in categoriesWithExpenses"
          :key="category.category_id"
          class="category-block"
        >
          <h2 class="category-title">{{ category.name }}</h2>
          <div class="expenses-grid">
            <div
              v-for="expense in category.expenses"
              :key="expense.expense_id"
              class="expense-card"
              @click="$router.push(`/expense/${expense.expense_id}`)"
            >
              <div class="expense-header">
                <h3>{{ expense.name }}</h3>
                <span class="price">¥{{ expense.price }}</span>
              </div>
              <p class="expense-description">{{ expense.description }}</p>
              <div class="rating-summary">
                <TextRating :model-value="Math.round(getAverageRating(expense.expense_id))" :readonly="true" />
                <span class="rating-count">({{ getRatingCount(expense.expense_id) }}条评价)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="container">
      <div class="not-found">
        <p>学校不存在</p>
        <router-link to="/" class="btn btn-primary">返回首页</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Navbar from '../components/Navbar.vue'
import TextRating from '../components/TextRating.vue'
import { useDataStore } from '../stores/data'

const route = useRoute()
const router = useRouter()
const dataStore = useDataStore()

const school = ref(null)
const schoolId = parseInt(route.params.id)

onMounted(async () => {
  // 加载数据（不阻塞页面渲染）
  Promise.all([
    dataStore.loadExpenses(),
    dataStore.loadSchools(),
    dataStore.loadCategories(),
    dataStore.loadRatings(),
  ]).then(() => {
    school.value = dataStore.getSchoolById(schoolId)
    if (!school.value) {
      router.push('/')
    }
  }).catch(error => {
    console.error('Load school data error:', error)
    school.value = dataStore.getSchoolById(schoolId)
    if (!school.value) {
      router.push('/')
    }
  })
})

const schoolExpenses = computed(() => {
  return dataStore.expenseItems.filter(e => e.school_id === schoolId)
})

const expenseCount = computed(() => schoolExpenses.value.length)

const avgRating = computed(() => {
  const allRatings = []
  schoolExpenses.value.forEach(expense => {
    const ratings = dataStore.getRatingsByExpenseId(expense.expense_id)
    allRatings.push(...ratings)
  })
  if (allRatings.length === 0) return 0
  return allRatings.reduce((sum, r) => sum + r.overall_rating, 0) / allRatings.length
})

const totalRatings = computed(() => {
  let count = 0
  schoolExpenses.value.forEach(expense => {
    count += dataStore.getRatingsByExpenseId(expense.expense_id).length
  })
  return count
})

const categoriesWithExpenses = computed(() => {
  const categoriesMap = {}
  
  schoolExpenses.value.forEach(expense => {
    const categoryId = expense.category_id
    if (!categoriesMap[categoryId]) {
      const category = dataStore.getCategoryById(categoryId)
      categoriesMap[categoryId] = {
        category_id: categoryId,
        name: category ? category.name : '未知类别',
        expenses: []
      }
    }
    categoriesMap[categoryId].expenses.push(expense)
  })
  
  return Object.values(categoriesMap)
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

function getRatingText(rating) {
  if (rating === 0) return '未评分'
  const ratingMap = {
    5: '夯',
    4: '顶级',
    3: '人上人',
    2: 'NPC',
    1: '拉完了'
  }
  const roundedRating = Math.round(rating)
  return ratingMap[roundedRating] || '未评分'
}
</script>

<style scoped>
.school-header {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin: 30px 0;
  display: flex;
  justify-content: space-between;
  align-items: start;
}

.school-info h1 {
  font-size: 32px;
  margin-bottom: 10px;
  color: #333;
}

.school-location {
  color: #666;
  margin-bottom: 5px;
  font-size: 14px;
}

.school-website {
  color: #616161;
  font-size: 14px;
  text-decoration: underline;
  margin-top: 10px;
  display: inline-block;
}

.school-stats-overview {
  display: flex;
  gap: 30px;
}

.stat-box {
  text-align: center;
  min-width: 120px;
}

.stat-number {
  font-size: 32px;
  font-weight: bold;
  color: #616161;
  margin-bottom: 5px;
}

.stat-rating-text {
  font-size: 32px;
  font-weight: bold;
  color: #616161;
  margin-bottom: 5px;
}

.stat-label {
  color: #666;
  font-size: 14px;
  margin-bottom: 8px;
}

.categories-section {
  margin-bottom: 30px;
}

.category-block {
  margin-bottom: 40px;
}

.category-title {
  font-size: 24px;
  color: #333;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #616161;
}

.expenses-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.expense-card {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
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
  margin-bottom: 10px;
}

.expense-header h3 {
  font-size: 18px;
  margin: 0;
  flex: 1;
  color: #333;
}

.price {
  font-size: 20px;
  font-weight: bold;
  color: #616161;
}

.expense-description {
  color: #666;
  font-size: 14px;
  margin: 10px 0;
  line-height: 1.5;
}

.rating-summary {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 15px;
}

.rating-count {
  color: #666;
  font-size: 14px;
}

.not-found {
  text-align: center;
  padding: 60px 20px;
}

.not-found p {
  font-size: 18px;
  color: #999;
  margin-bottom: 20px;
}
</style>

