<template>
  <div>
    <Navbar />
    <div class="container" v-if="expense">
      <div class="expense-header">
        <div class="expense-title">
          <h1>{{ expense.name }}</h1>
          <p class="expense-description">{{ expense.description }}</p>
          <div class="expense-meta">
            <span class="school-badge">{{ getSchoolName(expense.school_id) }}</span>
            <span class="category-badge">{{ getCategoryName(expense.category_id) }}</span>
          </div>
        </div>
        <div class="expense-price">
          <div class="price">¥{{ expense.price }}</div>
          <div class="overall-rating">
            <TextRating :model-value="Math.round(averageRating)" :readonly="true" />
            <span class="rating-text">({{ ratingCount }}条评价)</span>
          </div>
        </div>
      </div>

      <div class="rating-breakdown">
        <h2>评分详情</h2>
        <div class="breakdown-grid">
          <div class="breakdown-item">
            <span class="breakdown-label">总体评分</span>
            <TextRating :model-value="Math.round(averageRating)" :readonly="true" />
          </div>
          <div class="breakdown-item">
            <span class="breakdown-label">性价比</span>
            <TextRating :model-value="Math.round(averageValueForMoney)" :readonly="true" />
          </div>
          <div class="breakdown-item">
            <span class="breakdown-label">透明度</span>
            <TextRating :model-value="Math.round(averageTransparency)" :readonly="true" />
          </div>
          <div class="breakdown-item">
            <span class="breakdown-label">必要性</span>
            <TextRating :model-value="Math.round(averageNecessity)" :readonly="true" />
          </div>
        </div>
      </div>

      <div class="actions-section">
        <button
          v-if="authStore.isAuthenticated"
          @click="showRatingForm = true"
          class="btn btn-primary"
        >
          添加评价
        </button>
        <router-link v-else to="/login" class="btn btn-primary">
          登录后评价
        </router-link>
      </div>

      <div v-if="showRatingForm && authStore.isAuthenticated" class="rating-form-card">
        <h3>添加评价</h3>
        <form @submit.prevent="submitRating">
          <div class="form-group">
            <label>总体评分</label>
            <TextRating v-model="newRating.overall_rating" />
          </div>
          <div class="form-group">
            <label>性价比</label>
            <TextRating v-model="newRating.value_for_money" />
          </div>
          <div class="form-group">
            <label>透明度</label>
            <TextRating v-model="newRating.transparency" />
          </div>
          <div class="form-group">
            <label>必要性</label>
            <TextRating v-model="newRating.necessity" />
          </div>
          <div class="form-group">
            <label>评论</label>
            <textarea
              v-model="newRating.comment"
              rows="4"
              placeholder="分享你的使用体验..."
              class="form-textarea"
            ></textarea>
          </div>
          <div class="form-group">
            <label>标签</label>
            <div class="tag-selector">
              <span
                v-for="tag in dataStore.tags"
                :key="tag.tag_id"
                class="tag-option"
                :class="{ active: selectedTags.includes(tag.tag_id) }"
                @click="toggleTag(tag.tag_id)"
              >
                {{ tag.name }}
              </span>
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary">提交评价</button>
            <button type="button" @click="cancelRating" class="btn btn-outline">取消</button>
          </div>
        </form>
      </div>

      <div class="ratings-section">
        <h2>用户评价 ({{ ratingCount }})</h2>
        <div class="ratings-list">
          <div
            v-for="rating in ratings"
            :key="rating.rating_id"
            class="rating-card"
          >
            <div class="rating-header">
              <div class="user-info">
                <img
                  :src="getUserAvatar(rating.user_id)"
                  :alt="getUserName(rating.user_id)"
                  class="user-avatar"
                />
                <div>
                  <div class="user-name">{{ getUserName(rating.user_id) }}</div>
                  <div class="rating-date">{{ formatDate(rating.created_at) }}</div>
                </div>
              </div>
              <div class="rating-stars">
                <TextRating :model-value="rating.overall_rating" :readonly="true" />
              </div>
            </div>
            <div class="rating-details">
              <div class="detail-item">
                <span>性价比:</span>
                <TextRating :model-value="rating.value_for_money" :readonly="true" />
              </div>
              <div class="detail-item">
                <span>透明度:</span>
                <TextRating :model-value="rating.transparency" :readonly="true" />
              </div>
              <div class="detail-item">
                <span>必要性:</span>
                <TextRating :model-value="rating.necessity" :readonly="true" />
              </div>
            </div>
            <div v-if="rating.comment" class="rating-comment">
              {{ rating.comment }}
            </div>
            <div class="rating-tags">
              <span
                v-for="tag in getRatingTags(rating.rating_id)"
                :key="tag.tag_id"
                class="tag"
              >
                {{ tag.name }}
              </span>
            </div>
            <div class="comments-section">
              <div
                v-for="comment in getCommentsByRating(rating.rating_id)"
                :key="comment.comment_id"
                class="comment-item"
              >
                <div class="comment-header">
                  <img
                    :src="getUserAvatar(comment.user_id)"
                    :alt="getUserName(comment.user_id)"
                    class="comment-avatar"
                  />
                  <span class="comment-author">{{ getUserName(comment.user_id) }}</span>
                  <span class="comment-date">{{ formatDate(comment.created_at) }}</span>
                </div>
                <div class="comment-content">{{ comment.content }}</div>
                <div class="comment-actions">
                  <button
                    @click="voteComment(comment.comment_id, true)"
                    class="vote-btn"
                    :class="{ active: getUserVoteStatus(comment.comment_id) === 'upvote' }"
                  >
                    👍 {{ getCommentVoteCount(comment.comment_id) }}
                  </button>
                  <button
                    @click="voteComment(comment.comment_id, false)"
                    class="vote-btn downvote-btn"
                    :class="{ active: getUserVoteStatus(comment.comment_id) === 'downvote' }"
                  >
                    👎 {{ getCommentDownvoteCount(comment.comment_id) }}
                  </button>
                </div>
              </div>
              <div v-if="authStore.isAuthenticated" class="add-comment">
                <input
                  v-model="newComments[rating.rating_id]"
                  @keyup.enter="submitComment(rating.rating_id)"
                  placeholder="添加评论..."
                  class="comment-input"
                />
                <button
                  @click="submitComment(rating.rating_id)"
                  class="btn btn-secondary btn-small"
                >
                  发送
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="container">
      <div class="not-found">
        <p>费用不存在</p>
        <router-link to="/expenses" class="btn btn-primary">返回列表</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Navbar from '../components/Navbar.vue'
import TextRating from '../components/TextRating.vue'
import { useAuthStore } from '../stores/auth'
import { useDataStore } from '../stores/data'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const dataStore = useDataStore()

const expense = ref(null)
const showRatingForm = ref(false)
const newComments = ref({})

const newRating = ref({
  overall_rating: 0,
  value_for_money: 0,
  transparency: 0,
  necessity: 0,
  comment: ''
})

const selectedTags = ref([])

const expenseId = parseInt(route.params.id)

onMounted(async () => {
  // 确保认证状态已初始化
  await authStore.initAuth()
  
  // 加载数据（不阻塞页面渲染）
  Promise.all([
    dataStore.loadExpenses(),
    dataStore.loadSchools(),
    dataStore.loadCategories(),
    dataStore.loadRatings(),
    dataStore.loadTags(),
    dataStore.loadComments(),
  ]).then(() => {
    expense.value = dataStore.getExpenseById(expenseId)
    if (!expense.value) {
      router.push('/expenses')
    }
  }).catch(error => {
    console.error('Load expense data error:', error)
    expense.value = dataStore.getExpenseById(expenseId)
    if (!expense.value) {
      router.push('/expenses')
    }
  })
})

const ratings = computed(() => {
  return dataStore.getRatingsByExpenseId(expenseId)
})

const ratingCount = computed(() => ratings.value.length)

const averageRating = computed(() => {
  if (ratings.value.length === 0) return 0
  const sum = ratings.value.reduce((acc, r) => acc + r.overall_rating, 0)
  return sum / ratings.value.length
})

const averageValueForMoney = computed(() => {
  if (ratings.value.length === 0) return 0
  const sum = ratings.value.reduce((acc, r) => acc + r.value_for_money, 0)
  return sum / ratings.value.length
})

const averageTransparency = computed(() => {
  if (ratings.value.length === 0) return 0
  const sum = ratings.value.reduce((acc, r) => acc + r.transparency, 0)
  return sum / ratings.value.length
})

const averageNecessity = computed(() => {
  if (ratings.value.length === 0) return 0
  const sum = ratings.value.reduce((acc, r) => acc + r.necessity, 0)
  return sum / ratings.value.length
})

function getSchoolName(schoolId) {
  const school = dataStore.getSchoolById(schoolId)
  return school ? school.name : '未知学校'
}

function getCategoryName(categoryId) {
  const category = dataStore.getCategoryById(categoryId)
  return category ? category.name : '未知类别'
}

function getUserName(userId) {
  const user = dataStore.getUserById(userId)
  return user ? user.username : '匿名用户'
}

function getUserAvatar(userId) {
  const user = dataStore.getUserById(userId)
  return user ? user.avatar_url : 'https://api.dicebear.com/7.x/avataaars/svg?seed=anonymous'
}

function getRatingTags(ratingId) {
  return dataStore.getRatingTags(ratingId)
}

function getCommentsByRating(ratingId) {
  return dataStore.getCommentsByRatingId(ratingId)
}

function getCommentVoteCount(commentId) {
  return dataStore.getCommentVoteCount(commentId)
}

function getCommentDownvoteCount(commentId) {
  return dataStore.getCommentDownvoteCount(commentId)
}

function getUserVoteStatus(commentId) {
  if (!authStore.isAuthenticated) return null
  return dataStore.getUserVoteStatus(commentId, authStore.currentUser.user_id)
}

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN')
}

function toggleTag(tagId) {
  const index = selectedTags.value.indexOf(tagId)
  if (index > -1) {
    selectedTags.value.splice(index, 1)
  } else {
    selectedTags.value.push(tagId)
  }
}

function submitRating() {
  if (!newRating.value.overall_rating || newRating.value.overall_rating === 0) {
    alert('请至少选择总体评分')
    return
  }

  const rating = dataStore.addRating({
    user_id: authStore.currentUser.user_id,
    expense_id: expenseId,
    overall_rating: newRating.value.overall_rating,
    value_for_money: newRating.value.value_for_money || newRating.value.overall_rating,
    transparency: newRating.value.transparency || newRating.value.overall_rating,
    necessity: newRating.value.necessity || newRating.value.overall_rating,
    comment: newRating.value.comment
  })

  // 添加标签
  selectedTags.value.forEach(tagId => {
    dataStore.addRatingTag(rating.rating_id, tagId)
  })

  // 重置表单
  newRating.value = {
    overall_rating: 5,
    value_for_money: 5,
    transparency: 5,
    necessity: 5,
    comment: ''
  }
  selectedTags.value = []
  showRatingForm.value = false
}

function cancelRating() {
  showRatingForm.value = false
  newRating.value = {
    overall_rating: 5,
    value_for_money: 5,
    transparency: 5,
    necessity: 5,
    comment: ''
  }
  selectedTags.value = []
}

function submitComment(ratingId) {
  const content = newComments.value[ratingId]
  if (!content || !content.trim()) return

  dataStore.addComment({
    rating_id: ratingId,
    user_id: authStore.currentUser.user_id,
    content: content.trim()
  })

  newComments.value[ratingId] = ''
}

function voteComment(commentId, isUpvote) {
  if (!authStore.isAuthenticated) {
    router.push('/login')
    return
  }

  const result = dataStore.addCommentVote({
    comment_id: commentId,
    user_id: authStore.currentUser.user_id,
    is_upvote: isUpvote
  })

  // 切换功能已内置在 addCommentVote 中，无需额外提示
}
</script>

<style scoped>
.expense-header {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin: 30px 0;
  display: flex;
  justify-content: space-between;
  align-items: start;
}

.expense-title h1 {
  font-size: 32px;
  margin-bottom: 10px;
}

.expense-description {
  color: #666;
  margin-bottom: 15px;
  font-size: 16px;
}

.expense-meta {
  display: flex;
  gap: 10px;
}

.school-badge,
.category-badge {
  padding: 6px 14px;
  border-radius: 12px;
  font-size: 14px;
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

.expense-price {
  text-align: right;
}

.expense-price .price {
  font-size: 36px;
  font-weight: bold;
  color: #616161;
  margin-bottom: 15px;
}

.overall-rating {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}

.rating-text {
  font-size: 14px;
  color: #666;
}

.rating-breakdown {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin-bottom: 30px;
}

.rating-breakdown h2 {
  margin-bottom: 20px;
  font-size: 24px;
}

.breakdown-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.breakdown-item {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 15px;
  background: #f9f9f9;
  border-radius: 6px;
}

.breakdown-label {
  font-weight: 500;
  color: #666;
}

.breakdown-value {
  font-size: 18px;
  font-weight: bold;
  color: #616161;
}

.actions-section {
  margin-bottom: 30px;
}

.rating-form-card {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin-bottom: 30px;
}

.rating-form-card h3 {
  margin-bottom: 20px;
  font-size: 20px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
}

.form-textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  resize: vertical;
}

.tag-selector {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.tag-option {
  padding: 6px 14px;
  border: 1px solid #ddd;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 14px;
}

.tag-option:hover {
  border-color: #616161;
}

.tag-option.active {
  background: #616161;
  color: white;
  border-color: #616161;
}

.form-actions {
  display: flex;
  gap: 10px;
}

.ratings-section {
  margin-bottom: 30px;
}

.ratings-section h2 {
  margin-bottom: 20px;
  font-size: 24px;
}

.ratings-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.rating-card {
  background: white;
  padding: 25px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.rating-header {
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 15px;
}

.user-info {
  display: flex;
  gap: 12px;
  align-items: center;
}

.user-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
}

.user-name {
  font-weight: 500;
  margin-bottom: 4px;
}

.rating-date {
  font-size: 12px;
  color: #999;
}

.rating-details {
  display: flex;
  gap: 20px;
  margin-bottom: 15px;
  flex-wrap: wrap;
}

.detail-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}

.rating-comment {
  margin: 15px 0;
  padding: 15px;
  background: #f9f9f9;
  border-radius: 6px;
  line-height: 1.6;
}

.rating-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 15px;
}

.tag {
  padding: 4px 12px;
  background: #E3F2FD;
  color: #1976D2;
  border-radius: 12px;
  font-size: 12px;
}

.comments-section {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.comment-item {
  margin-bottom: 15px;
  padding: 12px;
  background: #f9f9f9;
  border-radius: 6px;
}

.comment-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.comment-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
}

.comment-author {
  font-weight: 500;
  font-size: 14px;
}

.comment-date {
  font-size: 12px;
  color: #999;
  margin-left: auto;
}

.comment-content {
  margin: 8px 0;
  line-height: 1.5;
}

.comment-actions {
  margin-top: 8px;
  display: flex;
  gap: 8px;
}

.vote-btn {
  background: transparent;
  border: 1px solid #ddd;
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s;
}

.vote-btn:hover:not(:disabled) {
  background: #f0f0f0;
}

.vote-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.vote-btn.active {
  background: #E3F2FD;
  border-color: #1976D2;
  color: #1976D2;
  font-weight: 500;
}

.downvote-btn.active {
  background: #FFEBEE;
  border-color: #D32F2F;
  color: #D32F2F;
}

.add-comment {
  display: flex;
  gap: 10px;
  margin-top: 15px;
}

.comment-input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
}

.btn-small {
  padding: 10px 20px;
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

