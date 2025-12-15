<template>
  <div>
    <Navbar />
    <div class="container" v-if="authStore.isAuthenticated">
      <div class="profile-header">
        <div class="profile-avatar">
          <img :src="authStore.currentUser.avatar_url" :alt="authStore.currentUser.username" />
        </div>
        <div class="profile-info">
          <h1>{{ authStore.currentUser.username }}</h1>
          <p class="profile-email">{{ authStore.currentUser.email }}</p>
          <p class="profile-joined">
            加入时间: {{ formatDate(authStore.currentUser.created_at) }}
          </p>
        </div>
      </div>

      <div class="profile-stats">
        <div class="stat-card">
          <div class="stat-number">{{ userRatings.length }}</div>
          <div class="stat-label">我的评价</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">{{ userComments.length }}</div>
          <div class="stat-label">我的评论</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">{{ userVotes.length }}</div>
          <div class="stat-label">我的点赞</div>
        </div>
      </div>

      <div class="profile-content">
        <div class="content-section">
          <h2>我的评价</h2>
          <div v-if="userRatings.length === 0" class="empty-state">
            <p>您还没有发表任何评价</p>
            <router-link to="/expenses" class="btn btn-primary">去评价</router-link>
          </div>
          <div v-else class="ratings-list">
            <div
              v-for="rating in userRatings"
              :key="rating.rating_id"
              class="rating-item"
              @click="$router.push(`/expense/${rating.expense_id}`)"
            >
              <div class="rating-item-header">
                <h3>{{ getExpenseName(rating.expense_id) }}</h3>
                <StarRating :model-value="rating.overall_rating" :readonly="true" />
              </div>
              <div class="rating-item-meta">
                <span class="school-name">{{ getSchoolNameByExpense(rating.expense_id) }}</span>
                <span class="rating-date">{{ formatDate(rating.created_at) }}</span>
              </div>
              <div v-if="rating.comment" class="rating-item-comment">
                {{ rating.comment }}
              </div>
              <div class="rating-item-details">
                <span>性价比: {{ rating.value_for_money }}⭐</span>
                <span>透明度: {{ rating.transparency }}⭐</span>
                <span>必要性: {{ rating.necessity }}⭐</span>
              </div>
            </div>
          </div>
        </div>

        <div class="content-section">
          <h2>我的评论</h2>
          <div v-if="userComments.length === 0" class="empty-state">
            <p>您还没有发表任何评论</p>
          </div>
          <div v-else class="comments-list">
            <div
              v-for="comment in userComments"
              :key="comment.comment_id"
              class="comment-item"
              @click="goToExpense(comment)"
            >
              <div class="comment-content">{{ comment.content }}</div>
              <div class="comment-meta">
                <span>{{ formatDate(comment.created_at) }}</span>
                <span>👍 {{ getCommentVoteCount(comment.comment_id) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="container">
      <div class="not-authenticated">
        <p>请先登录</p>
        <router-link to="/login" class="btn btn-primary">去登录</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import Navbar from '../components/Navbar.vue'
import StarRating from '../components/StarRating.vue'
import { useAuthStore } from '../stores/auth'
import { useDataStore } from '../stores/data'

const router = useRouter()
const authStore = useAuthStore()
const dataStore = useDataStore()

const userRatings = computed(() => {
  if (!authStore.isAuthenticated) return []
  return dataStore.ratings.filter(r => r.user_id === authStore.currentUser.user_id)
})

const userComments = computed(() => {
  if (!authStore.isAuthenticated) return []
  return dataStore.comments.filter(c => c.user_id === authStore.currentUser.user_id)
})

const userVotes = computed(() => {
  if (!authStore.isAuthenticated) return []
  return dataStore.commentVotes.filter(v => v.user_id === authStore.currentUser.user_id)
})

function getExpenseName(expenseId) {
  const expense = dataStore.getExpenseById(expenseId)
  return expense ? expense.name : '未知费用'
}

function getSchoolNameByExpense(expenseId) {
  const expense = dataStore.getExpenseById(expenseId)
  if (!expense) return '未知学校'
  const school = dataStore.getSchoolById(expense.school_id)
  return school ? school.name : '未知学校'
}

function getCommentVoteCount(commentId) {
  return dataStore.getCommentVoteCount(commentId)
}

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN')
}

function goToExpense(comment) {
  // 通过评论找到对应的评价，再找到费用
  const rating = dataStore.ratings.find(r => r.rating_id === comment.rating_id)
  if (rating) {
    router.push(`/expense/${rating.expense_id}`)
  }
}
</script>

<style scoped>
.profile-header {
  background: white;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin: 30px 0;
  display: flex;
  gap: 30px;
  align-items: center;
}

.profile-avatar img {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  border: 4px solid #4CAF50;
}

.profile-info h1 {
  font-size: 32px;
  margin-bottom: 10px;
}

.profile-email {
  color: #666;
  margin-bottom: 8px;
  font-size: 16px;
}

.profile-joined {
  color: #999;
  font-size: 14px;
}

.profile-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.stat-card {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  text-align: center;
}

.stat-number {
  font-size: 36px;
  font-weight: bold;
  color: #4CAF50;
  margin-bottom: 8px;
}

.stat-label {
  color: #666;
  font-size: 14px;
}

.profile-content {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.content-section {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.content-section h2 {
  margin-bottom: 20px;
  font-size: 24px;
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: #999;
}

.empty-state p {
  margin-bottom: 20px;
}

.ratings-list,
.comments-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.rating-item,
.comment-item {
  padding: 20px;
  background: #f9f9f9;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
}

.rating-item:hover,
.comment-item:hover {
  background: #f0f0f0;
  transform: translateX(5px);
}

.rating-item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.rating-item-header h3 {
  font-size: 18px;
  margin: 0;
}

.rating-item-meta {
  display: flex;
  gap: 15px;
  margin-bottom: 10px;
  font-size: 14px;
  color: #666;
}

.rating-item-comment {
  margin: 10px 0;
  padding: 12px;
  background: white;
  border-radius: 4px;
  line-height: 1.6;
}

.rating-item-details {
  display: flex;
  gap: 15px;
  font-size: 14px;
  color: #666;
}

.comment-content {
  margin-bottom: 10px;
  line-height: 1.6;
}

.comment-meta {
  display: flex;
  gap: 15px;
  font-size: 12px;
  color: #999;
}

.not-authenticated {
  text-align: center;
  padding: 60px 20px;
}

.not-authenticated p {
  font-size: 18px;
  color: #999;
  margin-bottom: 20px;
}
</style>

