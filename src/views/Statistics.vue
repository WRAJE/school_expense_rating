<template>
  <div>
    <Navbar />
    <div class="container">
      <div class="page-header">
        <h1>统计与排名</h1>
        <p>了解费用趋势和学校排名</p>
      </div>

      <div class="stats-grid">
        <div class="stat-card-large">
          <h3>最贵的费用类别</h3>
          <div class="stat-list">
            <div
              v-for="(item, index) in mostExpensiveCategories"
              :key="item.category_id"
              class="stat-item"
            >
              <span class="stat-rank">{{ index + 1 }}</span>
              <span class="stat-name">{{ item.name }}</span>
              <span class="stat-value">¥{{ item.avgPrice.toFixed(2) }}</span>
            </div>
          </div>
        </div>

        <div class="stat-card-large">
          <h3>最便宜的费用类别</h3>
          <div class="stat-list">
            <div
              v-for="(item, index) in cheapestCategories"
              :key="item.category_id"
              class="stat-item"
            >
              <span class="stat-rank">{{ index + 1 }}</span>
              <span class="stat-name">{{ item.name }}</span>
              <span class="stat-value">¥{{ item.avgPrice.toFixed(2) }}</span>
            </div>
          </div>
        </div>

        <div class="stat-card-large">
          <h3>评分最高的学校</h3>
          <div class="stat-list">
            <div
              v-for="(item, index) in topRatedSchools"
              :key="item.school_id"
              class="stat-item"
            >
              <span class="stat-rank">{{ index + 1 }}</span>
              <span class="stat-name">{{ item.name }}</span>
              <div class="stat-rating">
                <StarRating :model-value="item.avgRating" :readonly="true" />
                <span class="rating-value">{{ item.avgRating.toFixed(1) }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="stat-card-large">
          <h3>评价最多的费用</h3>
          <div class="stat-list">
            <div
              v-for="(item, index) in mostReviewedExpenses"
              :key="item.expense_id"
              class="stat-item"
              @click="$router.push(`/expense/${item.expense_id}`)"
            >
              <span class="stat-rank">{{ index + 1 }}</span>
              <span class="stat-name">{{ item.name }}</span>
              <span class="stat-value">{{ item.reviewCount }}条评价</span>
            </div>
          </div>
        </div>
      </div>

      <div class="charts-section">
        <div class="chart-card">
          <h3>费用类别分布</h3>
          <div class="category-distribution">
            <div
              v-for="category in categoryDistribution"
              :key="category.category_id"
              class="distribution-item"
            >
              <div class="distribution-header">
                <span class="category-name">{{ category.name }}</span>
                <span class="category-count">{{ category.count }}项</span>
              </div>
              <div class="distribution-bar">
                <div
                  class="distribution-fill"
                  :style="{ width: `${(category.count / maxCategoryCount) * 100}%` }"
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div class="chart-card">
          <h3>学校费用统计</h3>
          <div class="school-stats">
            <div
              v-for="school in schoolStats"
              :key="school.school_id"
              class="school-stat-item"
            >
              <div class="school-stat-header">
                <h4>{{ school.name }}</h4>
                <span class="expense-count">{{ school.expenseCount }}项费用</span>
              </div>
              <div class="school-stat-details">
                <div class="detail-item">
                  <span>平均价格:</span>
                  <span class="detail-value">¥{{ school.avgPrice.toFixed(2) }}</span>
                </div>
                <div class="detail-item">
                  <span>平均评分:</span>
                  <div class="detail-rating">
                    <StarRating :model-value="school.avgRating" :readonly="true" />
                    <span>{{ school.avgRating.toFixed(1) }}</span>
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

// 最贵的费用类别
const mostExpensiveCategories = computed(() => {
  const categoryStats = {}
  
  dataStore.expenseItems.forEach(expense => {
    if (!categoryStats[expense.category_id]) {
      categoryStats[expense.category_id] = {
        category_id: expense.category_id,
        prices: []
      }
    }
    categoryStats[expense.category_id].prices.push(expense.price)
  })

  const categories = Object.values(categoryStats).map(stat => {
    const category = dataStore.getCategoryById(stat.category_id)
    return {
      category_id: stat.category_id,
      name: category ? category.name : '未知',
      avgPrice: stat.prices.reduce((a, b) => a + b, 0) / stat.prices.length
    }
  })

  return categories.sort((a, b) => b.avgPrice - a.avgPrice).slice(0, 5)
})

// 最便宜的费用类别
const cheapestCategories = computed(() => {
  const categoryStats = {}
  
  dataStore.expenseItems.forEach(expense => {
    if (!categoryStats[expense.category_id]) {
      categoryStats[expense.category_id] = {
        category_id: expense.category_id,
        prices: []
      }
    }
    categoryStats[expense.category_id].prices.push(expense.price)
  })

  const categories = Object.values(categoryStats).map(stat => {
    const category = dataStore.getCategoryById(stat.category_id)
    return {
      category_id: stat.category_id,
      name: category ? category.name : '未知',
      avgPrice: stat.prices.reduce((a, b) => a + b, 0) / stat.prices.length
    }
  })

  return categories.sort((a, b) => a.avgPrice - b.avgPrice).slice(0, 5)
})

// 评分最高的学校
const topRatedSchools = computed(() => {
  const schoolStats = {}
  
  dataStore.ratings.forEach(rating => {
    const expense = dataStore.getExpenseById(rating.expense_id)
    if (expense) {
      if (!schoolStats[expense.school_id]) {
        schoolStats[expense.school_id] = {
          school_id: expense.school_id,
          ratings: []
        }
      }
      schoolStats[expense.school_id].ratings.push(rating.overall_rating)
    }
  })

  const schools = Object.values(schoolStats).map(stat => {
    const school = dataStore.getSchoolById(stat.school_id)
    return {
      school_id: stat.school_id,
      name: school ? school.name : '未知',
      avgRating: stat.ratings.reduce((a, b) => a + b, 0) / stat.ratings.length
    }
  })

  return schools.sort((a, b) => b.avgRating - a.avgRating).slice(0, 5)
})

// 评价最多的费用
const mostReviewedExpenses = computed(() => {
  const expenseStats = {}
  
  dataStore.ratings.forEach(rating => {
    if (!expenseStats[rating.expense_id]) {
      expenseStats[rating.expense_id] = 0
    }
    expenseStats[rating.expense_id]++
  })

  const expenses = Object.entries(expenseStats).map(([expenseId, count]) => {
    const expense = dataStore.getExpenseById(parseInt(expenseId))
    return {
      expense_id: parseInt(expenseId),
      name: expense ? expense.name : '未知',
      reviewCount: count
    }
  })

  return expenses.sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 5)
})

// 费用类别分布
const categoryDistribution = computed(() => {
  const distribution = {}
  
  dataStore.expenseItems.forEach(expense => {
    if (!distribution[expense.category_id]) {
      distribution[expense.category_id] = 0
    }
    distribution[expense.category_id]++
  })

  return Object.entries(distribution).map(([categoryId, count]) => {
    const category = dataStore.getCategoryById(parseInt(categoryId))
    return {
      category_id: parseInt(categoryId),
      name: category ? category.name : '未知',
      count
    }
  }).sort((a, b) => b.count - a.count)
})

const maxCategoryCount = computed(() => {
  return Math.max(...categoryDistribution.value.map(c => c.count), 1)
})

// 学校统计
const schoolStats = computed(() => {
  const stats = {}
  
  dataStore.expenseItems.forEach(expense => {
    if (!stats[expense.school_id]) {
      stats[expense.school_id] = {
        school_id: expense.school_id,
        expenses: [],
        ratings: []
      }
    }
    stats[expense.school_id].expenses.push(expense)
    
    const ratings = dataStore.getRatingsByExpenseId(expense.expense_id)
    stats[expense.school_id].ratings.push(...ratings.map(r => r.overall_rating))
  })

  return Object.values(stats).map(stat => {
    const school = dataStore.getSchoolById(stat.school_id)
    const avgPrice = stat.expenses.reduce((sum, e) => sum + e.price, 0) / stat.expenses.length
    const avgRating = stat.ratings.length > 0
      ? stat.ratings.reduce((sum, r) => sum + r, 0) / stat.ratings.length
      : 0
    
    return {
      school_id: stat.school_id,
      name: school ? school.name : '未知',
      expenseCount: stat.expenses.length,
      avgPrice,
      avgRating
    }
  })
})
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

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.stat-card-large {
  background: white;
  padding: 25px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.stat-card-large h3 {
  margin-bottom: 20px;
  font-size: 20px;
  color: #333;
}

.stat-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 12px;
  background: #f9f9f9;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
}

.stat-item:hover {
  background: #f0f0f0;
}

.stat-rank {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #4CAF50;
  color: white;
  border-radius: 50%;
  font-weight: bold;
  font-size: 14px;
}

.stat-name {
  flex: 1;
  font-weight: 500;
}

.stat-value {
  font-weight: bold;
  color: #4CAF50;
}

.stat-rating {
  display: flex;
  align-items: center;
  gap: 8px;
}

.rating-value {
  font-weight: bold;
  color: #4CAF50;
}

.charts-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 30px;
  margin-bottom: 30px;
}

.chart-card {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.chart-card h3 {
  margin-bottom: 25px;
  font-size: 24px;
}

.category-distribution {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.distribution-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.distribution-header {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
}

.category-name {
  font-weight: 500;
}

.category-count {
  color: #666;
}

.distribution-bar {
  height: 8px;
  background: #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
}

.distribution-fill {
  height: 100%;
  background: linear-gradient(90deg, #4CAF50, #45a049);
  transition: width 0.3s;
}

.school-stats {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.school-stat-item {
  padding: 20px;
  background: #f9f9f9;
  border-radius: 6px;
}

.school-stat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.school-stat-header h4 {
  font-size: 18px;
  margin: 0;
}

.expense-count {
  color: #666;
  font-size: 14px;
}

.school-stat-details {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
}

.detail-value {
  font-weight: bold;
  color: #4CAF50;
}

.detail-rating {
  display: flex;
  align-items: center;
  gap: 8px;
}

@media (max-width: 768px) {
  .charts-section {
    grid-template-columns: 1fr;
  }
}
</style>

