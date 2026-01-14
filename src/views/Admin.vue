<template>
  <div>
    <Navbar />
    <div class="container">
      <div class="admin-header">
        <h1>管理员控制台</h1>
        <p class="admin-subtitle">管理系统用户、投稿、评论和费用数据</p>
      </div>

      <div class="admin-tabs">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="activeTab = tab.id"
          class="tab-button"
          :class="{ active: activeTab === tab.id }"
        >
          {{ tab.name }}
        </button>
      </div>

      <!-- 加载状态 -->
      <div v-if="loading" class="loading-state">
        <p>加载中...</p>
      </div>

      <!-- 用户管理 -->
      <div v-if="activeTab === 'users' && !loading" class="admin-section">
        <div class="section-header">
          <h2>用户管理</h2>
          <div class="section-stats">
            <span>总计：{{ allUsers.length }} 人</span>
            <span class="pending-count">待审核：<strong>{{ pendingUsersCount }}</strong> 人</span>
          </div>
        </div>
        <div v-if="pendingUsersCount > 0" class="pending-notice">
          <p>⚠️ 有 {{ pendingUsersCount }} 个用户正在等待审核</p>
        </div>
        <div class="users-list">
          <div
            v-for="user in allUsers"
            :key="user.id || user.userId || user.user_id"
            class="user-card"
          >
            <div class="user-info">
              <Avatar :username="user.username" :size="60" />
              <div class="user-details">
                <h3>{{ user.username }}</h3>
                <p class="user-email">{{ user.email }}</p>
                <div class="user-status">
                  <span class="status-badge" :class="{ approved: user.isApproved || user.is_approved, pending: !(user.isApproved || user.is_approved) }">
                    {{ (user.isApproved || user.is_approved) ? '已审核' : '待审核' }}
                  </span>
                  <span v-if="user.isBanned || user.is_banned" class="status-badge banned">已禁言</span>
                  <span v-if="(user.warnings || 0) > 0" class="status-badge warning">警告 {{ user.warnings }}次</span>
                  <span v-if="user.isAdmin || user.is_admin" class="status-badge admin">管理员</span>
                </div>
              </div>
            </div>
            <div class="user-actions">
              <template v-if="!(user.isAdmin || user.is_admin)">
                <template v-if="!(user.isApproved || user.is_approved)">
                  <button
                    @click="approveUser(user.id || user.userId || user.user_id)"
                    class="btn btn-primary btn-small"
                    :disabled="processing"
                  >
                    通过审核
                  </button>
                  <button
                    @click="rejectUser(user.id || user.userId || user.user_id)"
                    class="btn btn-danger btn-small"
                    :disabled="processing"
                  >
                    拒绝注册
                  </button>
                </template>
                <button
                  v-if="(user.isApproved || user.is_approved) && !(user.isBanned || user.is_banned)"
                  @click="banUser(user.id || user.userId || user.user_id)"
                  class="btn btn-danger btn-small"
                  :disabled="processing"
                >
                  禁言
                </button>
                <button
                  v-if="user.isBanned || user.is_banned"
                  @click="unbanUser(user.id || user.userId || user.user_id)"
                  class="btn btn-secondary btn-small"
                  :disabled="processing"
                >
                  解除禁言
                </button>
                <button
                  v-if="(user.isApproved || user.is_approved)"
                  @click="warnUser(user.id || user.userId || user.user_id)"
                  class="btn btn-warning btn-small"
                  :disabled="processing"
                >
                  发出警告
                </button>
                <button
                  v-if="(user.isApproved || user.is_approved)"
                  @click="deleteUser(user.id || user.userId || user.user_id)"
                  class="btn btn-danger btn-small"
                  :disabled="processing"
                >
                  删除账号
                </button>
              </template>
            </div>
          </div>
          <div v-if="allUsers.length === 0" class="empty-state">
            暂无用户数据
          </div>
        </div>
      </div>

      <!-- 投稿审核 -->
      <div v-if="activeTab === 'submissions' && !loading" class="admin-section">
        <div class="section-header">
          <h2>投稿审核</h2>
          <span class="section-stats">待审核：{{ pendingSubmissions.length }} 条</span>
        </div>
        <div class="submissions-list">
          <div
            v-for="submission in pendingSubmissions"
            :key="submission.id || submission.submissionId || submission.submission_id"
            class="submission-card"
          >
            <div class="submission-info">
              <h3>{{ submission.name }}</h3>
              <p class="submission-description">{{ submission.description }}</p>
              <div class="submission-details">
                <span>学校：{{ getSchoolName(submission.school || submission.schoolId || submission.school_id) }}</span>
                <span>类别：{{ getCategoryName(submission.category || submission.categoryId || submission.category_id) }}</span>
                <span class="submission-price">价格：¥{{ submission.price }}</span>
              </div>
              <div class="submission-meta">
                <span>投稿人：{{ getUserName(submission.user || submission.userId || submission.user_id) }}</span>
                <span>投稿时间：{{ formatDate(submission.createdAt || submission.created_at) }}</span>
              </div>
            </div>
            <div class="submission-actions">
              <button
                @click="approveSubmission(submission.id || submission.submissionId || submission.submission_id)"
                class="btn btn-primary btn-small"
                :disabled="processing"
              >
                通过
              </button>
              <button
                @click="rejectSubmission(submission.id || submission.submissionId || submission.submission_id)"
                class="btn btn-danger btn-small"
                :disabled="processing"
              >
                拒绝
              </button>
            </div>
          </div>
          <div v-if="pendingSubmissions.length === 0" class="empty-state">
            暂无待审核的投稿
          </div>
        </div>
      </div>

      <!-- 评论管理 -->
      <div v-if="activeTab === 'comments' && !loading" class="admin-section">
        <div class="section-header">
          <h2>评论管理</h2>
          <span class="section-stats">总计：{{ allComments.length }} 条</span>
        </div>
        <div class="comments-list">
          <div
            v-for="comment in allComments"
            :key="comment.id || comment.commentId || comment.comment_id"
            class="comment-card"
          >
            <div class="comment-header">
              <img
                :src="getUserAvatar(comment.user || comment.userId || comment.user_id)"
                :alt="getUserName(comment.user || comment.userId || comment.user_id)"
                class="comment-avatar"
              />
              <div class="comment-author-info">
                <span class="comment-author">{{ getUserName(comment.user || comment.userId || comment.user_id) }}</span>
                <span class="comment-date">{{ formatDate(comment.createdAt || comment.created_at) }}</span>
              </div>
            </div>
            <div class="comment-content">{{ comment.content }}</div>
            <div class="comment-meta">
              <span>评价ID: {{ comment.rating || comment.ratingId || comment.rating_id }}</span>
            </div>
            <div class="comment-actions">
              <button
                @click="deleteComment(comment.id || comment.commentId || comment.comment_id)"
                class="btn btn-danger btn-small"
                :disabled="processing"
              >
                删除评论
              </button>
            </div>
          </div>
          <div v-if="allComments.length === 0" class="empty-state">
            暂无评论数据
          </div>
        </div>
      </div>

      <!-- 费用管理 -->
      <div v-if="activeTab === 'expenses' && !loading" class="admin-section">
        <div class="section-header">
          <h2>费用管理</h2>
        </div>
        <div class="expenses-management">
          <div class="add-expense-section">
            <h3>添加费用项目</h3>
            <form @submit.prevent="addExpense" class="expense-form">
              <div class="form-row">
                <div class="form-group">
                  <label>学校</label>
                  <select v-model="newExpense.school" required>
                    <option value="">选择学校</option>
                    <option
                      v-for="school in dataStore.schools"
                      :key="school.id || school.schoolId || school.school_id"
                      :value="school.id || school.schoolId || school.school_id"
                    >
                      {{ school.name }}
                    </option>
                  </select>
                </div>
                <div class="form-group">
                  <label>费用类别</label>
                  <select v-model="newExpense.category" required>
                    <option value="">选择类别</option>
                    <option
                      v-for="category in dataStore.expenseCategories"
                      :key="category.id || category.categoryId || category.category_id"
                      :value="category.id || category.categoryId || category.category_id"
                    >
                      {{ category.name }}
                    </option>
                  </select>
                </div>
              </div>
              <div class="form-group">
                <label>费用名称</label>
                <input v-model="newExpense.name" type="text" required />
              </div>
              <div class="form-group">
                <label>描述</label>
                <textarea v-model="newExpense.description" rows="3"></textarea>
              </div>
              <div class="form-group">
                <label>价格</label>
                <input v-model="newExpense.price" type="number" step="0.01" required />
              </div>
              <button type="submit" class="btn btn-primary" :disabled="processing">添加费用</button>
            </form>
          </div>

          <div class="expenses-list-section">
            <h3>所有费用项目</h3>
            <div class="expenses-table">
              <div class="table-header">
                <div>费用名称</div>
                <div>学校</div>
                <div>类别</div>
                <div>价格</div>
                <div>操作</div>
              </div>
              <div
                v-for="expense in dataStore.expenseItems"
                :key="expense.id || expense.expenseId || expense.expense_id"
                class="table-row"
              >
                <div>{{ expense.name }}</div>
                <div>{{ getSchoolName(expense.school || expense.schoolId || expense.school_id) }}</div>
                <div>{{ getCategoryName(expense.category || expense.categoryId || expense.category_id) }}</div>
                <div>¥{{ expense.price }}</div>
                <div>
                  <button
                    @click="deleteExpense(expense.id || expense.expenseId || expense.expense_id)"
                    class="btn btn-danger btn-small"
                    :disabled="processing"
                  >
                    删除
                  </button>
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
import { ref, computed, onMounted } from 'vue'
import Navbar from '../components/Navbar.vue'
import Avatar from '../components/Avatar.vue'
import { useAuthStore } from '../stores/auth'
import { useDataStore } from '../stores/data'
import { api } from '../services/api'

const authStore = useAuthStore()
const dataStore = useDataStore()

const activeTab = ref('users')
const loading = ref(false)
const processing = ref(false)
const allUsers = ref([])
const allComments = ref([])

const tabs = [
  { id: 'users', name: '用户管理' },
  { id: 'submissions', name: '投稿审核' },
  { id: 'comments', name: '评论管理' },
  { id: 'expenses', name: '费用管理' }
]

const pendingUsersCount = computed(() => {
  return allUsers.value.filter(u => !(u.isApproved || u.is_approved)).length
})

const pendingSubmissions = computed(() => {
  return dataStore.submissions.filter(s => s.status === 'pending')
})

const newExpense = ref({
  school: '',
  category: '',
  name: '',
  description: '',
  price: ''
})

onMounted(async () => {
  await loadData()
})

async function loadData() {
  loading.value = true
  try {
    await Promise.all([
      loadUsers(),
      loadComments(),
      dataStore.loadExpenses(),
      dataStore.loadSchools(),
      dataStore.loadCategories(),
      dataStore.getPendingSubmissions(),
    ])
  } catch (error) {
    console.error('Load data error:', error)
    alert('加载数据失败，请刷新页面重试')
  } finally {
    loading.value = false
  }
}

async function loadUsers() {
  try {
    const data = await api.get('/users/')
    allUsers.value = data.results || data
  } catch (error) {
    console.error('Load users error:', error)
  }
}

async function loadComments() {
  try {
    const data = await api.getComments()
    allComments.value = data.results || data
  } catch (error) {
    console.error('Load comments error:', error)
  }
}

function getUserName(userId) {
  const user = allUsers.value.find(u => (u.id === userId) || (u.userId === userId) || (u.user_id === userId))
  return user ? user.username : '未知用户'
}

function getUserAvatar(userId) {
  const user = allUsers.value.find(u => (u.id === userId) || (u.userId === userId) || (u.user_id === userId))
  return user ? (user.avatarUrl || user.avatar_url) : 'https://api.dicebear.com/7.x/avataaars/svg?seed=anonymous'
}

function getSchoolName(schoolId) {
  const school = dataStore.schools.find(s => (s.id === schoolId) || (s.schoolId === schoolId) || (s.school_id === schoolId))
  return school ? school.name : '未知学校'
}

function getCategoryName(categoryId) {
  const category = dataStore.expenseCategories.find(c => (c.id === categoryId) || (c.categoryId === categoryId) || (c.category_id === categoryId))
  return category ? category.name : '未知类别'
}

function formatDate(dateString) {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN')
}

async function approveUser(userId) {
  if (!confirm('确定要通过此用户的审核吗？')) return
  processing.value = true
  try {
    await api.approveUser(userId)
    await loadUsers()
    alert('用户审核通过')
  } catch (error) {
    alert('操作失败：' + (error.message || '未知错误'))
  } finally {
    processing.value = false
  }
}

async function rejectUser(userId) {
  if (!confirm('确定要拒绝此用户的注册申请吗？该用户将被删除。')) return
  processing.value = true
  try {
    await api.rejectUser(userId)
    await loadUsers()
    alert('已拒绝该用户注册')
  } catch (error) {
    alert('操作失败：' + (error.message || '未知错误'))
  } finally {
    processing.value = false
  }
}

async function banUser(userId) {
  if (!confirm('确定要禁言此用户吗？')) return
  processing.value = true
  try {
    await api.banUser(userId)
    await loadUsers()
    alert('用户已被禁言')
  } catch (error) {
    alert('操作失败：' + (error.message || '未知错误'))
  } finally {
    processing.value = false
  }
}

async function unbanUser(userId) {
  if (!confirm('确定要解除此用户的禁言吗？')) return
  processing.value = true
  try {
    await api.unbanUser(userId)
    await loadUsers()
    alert('已解除用户禁言')
  } catch (error) {
    alert('操作失败：' + (error.message || '未知错误'))
  } finally {
    processing.value = false
  }
}

async function warnUser(userId) {
  if (!confirm('确定要向此用户发出警告吗？')) return
  processing.value = true
  try {
    const response = await api.warnUser(userId)
    await loadUsers()
    alert(`已向用户发出警告（警告次数：${response.warnings}）`)
  } catch (error) {
    alert('操作失败：' + (error.message || '未知错误'))
  } finally {
    processing.value = false
  }
}

async function deleteUser(userId) {
  if (!confirm('确定要删除此用户吗？此操作不可恢复。')) return
  processing.value = true
  try {
    await api.deleteUser(userId)
    await loadUsers()
    alert('用户已删除')
  } catch (error) {
    alert('操作失败：' + (error.message || '未知错误'))
  } finally {
    processing.value = false
  }
}

async function deleteComment(commentId) {
  if (!confirm('确定要删除此评论吗？')) return
  processing.value = true
  try {
    await api.deleteComment(commentId)
    await loadComments()
    alert('评论已删除')
  } catch (error) {
    alert('操作失败：' + (error.message || '未知错误'))
  } finally {
    processing.value = false
  }
}

async function addExpense() {
  processing.value = true
  try {
    await api.createExpense({
      school: newExpense.value.school,
      category: newExpense.value.category,
      name: newExpense.value.name,
      description: newExpense.value.description,
      price: parseFloat(newExpense.value.price),
    })
    await dataStore.loadExpenses()
    alert('费用项目已添加')
    newExpense.value = {
      school: '',
      category: '',
      name: '',
      description: '',
      price: ''
    }
  } catch (error) {
    alert('操作失败：' + (error.message || '未知错误'))
  } finally {
    processing.value = false
  }
}

async function deleteExpense(expenseId) {
  if (!confirm('确定要删除此费用项目吗？')) return
  processing.value = true
  try {
    await api.deleteExpense(expenseId)
    await dataStore.loadExpenses()
    alert('费用项目已删除')
  } catch (error) {
    alert('操作失败：' + (error.message || '未知错误'))
  } finally {
    processing.value = false
  }
}

async function approveSubmission(submissionId) {
  if (!confirm('确定要通过此投稿吗？通过后将添加到费用列表中。')) return
  processing.value = true
  try {
    await dataStore.approveSubmission(submissionId)
    await dataStore.getPendingSubmissions()
    alert('投稿已通过，已添加到费用列表')
  } catch (error) {
    alert('操作失败：' + (error.message || '未知错误'))
  } finally {
    processing.value = false
  }
}

async function rejectSubmission(submissionId) {
  if (!confirm('确定要拒绝此投稿吗？')) return
  processing.value = true
  try {
    await dataStore.rejectSubmission(submissionId)
    await dataStore.getPendingSubmissions()
    alert('投稿已拒绝')
  } catch (error) {
    alert('操作失败：' + (error.message || '未知错误'))
  } finally {
    processing.value = false
  }
}
</script>

<style scoped>
.admin-header {
  margin: 30px 0;
}

.admin-header h1 {
  font-size: 32px;
  color: #333;
  margin-bottom: 8px;
}

.admin-subtitle {
  color: #666;
  font-size: 16px;
}

.admin-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
  border-bottom: 2px solid #eee;
}

.tab-button {
  padding: 12px 24px;
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  color: #666;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
  margin-bottom: -2px;
}

.tab-button:hover {
  color: #333;
}

.tab-button.active {
  color: #616161;
  border-bottom-color: #616161;
}

.loading-state {
  text-align: center;
  padding: 60px 20px;
  color: #666;
}

.admin-section {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin-bottom: 30px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-header h2 {
  font-size: 24px;
  color: #333;
  margin: 0;
}

.section-stats {
  color: #666;
  font-size: 14px;
  display: flex;
  gap: 15px;
}

.section-stats .pending-count {
  color: #e65100;
  font-weight: 500;
}

.section-stats .pending-count strong {
  color: #ff6f00;
  font-size: 16px;
}

.pending-notice {
  background: #fff3e0;
  border: 2px solid #ff9800;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 20px;
  text-align: center;
}

.pending-notice p {
  margin: 0;
  color: #e65100;
  font-weight: 500;
  font-size: 16px;
}

.users-list,
.comments-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.user-card,
.comment-card {
  padding: 20px;
  background: #f9f9f9;
  border-radius: 6px;
  display: flex;
  justify-content: space-between;
  align-items: start;
  transition: box-shadow 0.3s;
  border: 1px solid #e0e0e0;
}

.user-card:hover,
.comment-card:hover {
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.user-card:has(.status-badge.pending) {
  background: #fff8e1;
  border: 2px solid #ffc107;
}

.user-info {
  display: flex;
  gap: 15px;
  flex: 1;
}

.user-details h3 {
  margin-bottom: 5px;
  font-size: 18px;
  color: #333;
}

.user-email {
  color: #666;
  font-size: 14px;
  margin-bottom: 10px;
}

.user-status {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.status-badge {
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.status-badge.approved {
  background: #e8f5e9;
  color: #2e7d32;
}

.status-badge.pending {
  background: #fff3e0;
  color: #e65100;
}

.status-badge.banned {
  background: #ffebee;
  color: #c62828;
}

.status-badge.warning {
  background: #fff9c4;
  color: #f57f17;
}

.status-badge.admin {
  background: #e3f2fd;
  color: #1565c0;
}

.user-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.btn-small {
  padding: 6px 12px;
  font-size: 12px;
}

.btn-danger {
  background-color: #d32f2f;
  color: white;
}

.btn-danger:hover:not(:disabled) {
  background-color: #b71c1c;
}

.btn-warning {
  background-color: #f57c00;
  color: white;
}

.btn-warning:hover:not(:disabled) {
  background-color: #e65100;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.comment-header {
  display: flex;
  gap: 12px;
  margin-bottom: 10px;
}

.comment-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}

.comment-author-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.comment-author {
  font-weight: 500;
  font-size: 14px;
  color: #333;
}

.comment-date {
  font-size: 12px;
  color: #999;
}

.comment-content {
  margin: 10px 0;
  line-height: 1.6;
  color: #333;
}

.comment-meta {
  font-size: 12px;
  color: #666;
  margin-bottom: 10px;
}

.comment-actions {
  display: flex;
  gap: 8px;
}

.expenses-management {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.add-expense-section {
  padding: 20px;
  background: #f9f9f9;
  border-radius: 6px;
}

.add-expense-section h3 {
  margin-bottom: 15px;
  font-size: 18px;
  color: #333;
}

.expense-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-weight: 500;
  font-size: 14px;
  color: #333;
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: #616161;
}

.expenses-list-section h3 {
  margin-bottom: 15px;
  font-size: 18px;
  color: #333;
}

.expenses-table {
  border: 1px solid #ddd;
  border-radius: 6px;
  overflow: hidden;
}

.table-header {
  display: grid;
  grid-template-columns: 2fr 1.5fr 1.5fr 1fr 1fr;
  background: #f5f5f5;
  padding: 12px;
  font-weight: 600;
  font-size: 14px;
  color: #333;
}

.table-row {
  display: grid;
  grid-template-columns: 2fr 1.5fr 1.5fr 1fr 1fr;
  padding: 12px;
  border-top: 1px solid #eee;
  align-items: center;
  transition: background-color 0.3s;
}

.table-row:hover {
  background: #f9f9f9;
}

.submissions-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.submission-card {
  padding: 20px;
  background: #f9f9f9;
  border-radius: 6px;
  display: flex;
  justify-content: space-between;
  align-items: start;
  transition: box-shadow 0.3s;
}

.submission-card:hover {
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.submission-info {
  flex: 1;
}

.submission-info h3 {
  font-size: 18px;
  margin-bottom: 8px;
  color: #333;
}

.submission-description {
  color: #666;
  margin-bottom: 12px;
  line-height: 1.5;
}

.submission-details {
  display: flex;
  gap: 15px;
  margin-bottom: 8px;
  font-size: 14px;
  color: #666;
}

.submission-price {
  font-weight: 600;
  color: #616161;
}

.submission-meta {
  display: flex;
  gap: 15px;
  font-size: 12px;
  color: #999;
  margin-top: 8px;
}

.submission-actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}

.empty-state {
  text-align: center;
  padding: 40px;
  color: #999;
  font-size: 14px;
}
</style>
