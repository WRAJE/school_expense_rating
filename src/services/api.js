// API 服务 - 处理与 Django 后端的通信
// 使用代理路径，让 Vite 代理到后端，这样可以保持同源，session cookie 可以正常工作
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

// 辅助函数：处理响应
async function handleResponse(response) {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: '请求失败' }))
    throw new Error(error.message || error.detail || '请求失败')
  }
  return response.json()
}

// 辅助函数：转换字段名（Django 下划线转前端驼峰）
function convertToFrontendFormat(data) {
  if (Array.isArray(data)) {
    return data.map(convertToFrontendFormat)
  }
  if (data && typeof data === 'object' && data !== null) {
    const converted = {}
    for (const [key, value] of Object.entries(data)) {
      // 转换字段名（下划线转驼峰）
      let newKey = key
      if (key.includes('_') && key !== 'created_at' && key !== 'updated_at' && key !== 'date_joined') {
        newKey = key.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase())
      }
      
      // 递归处理嵌套对象和数组
      let processedValue = value
      if (value && typeof value === 'object') {
        processedValue = Array.isArray(value)
          ? value.map(convertToFrontendFormat)
          : convertToFrontendFormat(value)
      }
      
      converted[newKey] = processedValue
      
      // 保留原始字段名以兼容旧代码
      if (key !== newKey) {
        converted[key] = processedValue
      }
      
      // 特殊字段：添加兼容的 id 字段
      if (key === 'id') {
        // 根据上下文推断类型
        if (data.user !== undefined || key.includes('user')) {
          converted.userId = value
          converted.user_id = value
        }
        if (data.school !== undefined || key.includes('school')) {
          converted.schoolId = value
          converted.school_id = value
        }
        if (data.category !== undefined || key.includes('category')) {
          converted.categoryId = value
          converted.category_id = value
        }
        if (data.expense !== undefined || key.includes('expense')) {
          converted.expenseId = value
          converted.expense_id = value
        }
        if (data.rating !== undefined || key.includes('rating')) {
          converted.ratingId = value
          converted.rating_id = value
        }
        if (data.comment !== undefined || key.includes('comment')) {
          converted.commentId = value
          converted.comment_id = value
        }
        if (data.tag !== undefined || key.includes('tag')) {
          converted.tagId = value
          converted.tag_id = value
        }
        if (data.submission !== undefined || key.includes('submission')) {
          converted.submissionId = value
          converted.submission_id = value
        }
      }
      
      // 处理外键字段（如 school, category, expense 等）
      if (key === 'school' && typeof value === 'number') {
        converted.schoolId = value
        converted.school_id = value
      }
      if (key === 'category' && typeof value === 'number') {
        converted.categoryId = value
        converted.category_id = value
      }
      if (key === 'expense' && typeof value === 'number') {
        converted.expenseId = value
        converted.expense_id = value
      }
      if (key === 'rating' && typeof value === 'number') {
        converted.ratingId = value
        converted.rating_id = value
      }
      if (key === 'comment' && typeof value === 'number') {
        converted.commentId = value
        converted.comment_id = value
      }
      if (key === 'user' && typeof value === 'number') {
        converted.userId = value
        converted.user_id = value
      }
    }
    return converted
  }
  return data
}

// 辅助函数：转换字段名（前端驼峰转 Django 下划线）
function convertToBackendFormat(data) {
  if (Array.isArray(data)) {
    return data.map(convertToBackendFormat)
  }
  if (data && typeof data === 'object') {
    const converted = {}
    for (const [key, value] of Object.entries(data)) {
      // 转换字段名
      const newKey = key.replace(/([A-Z])/g, '_$1').toLowerCase()
      
      // 递归处理嵌套对象
      converted[newKey] = value && typeof value === 'object' && !Array.isArray(value)
        ? convertToBackendFormat(value)
        : value
    }
    return converted
  }
  return data
}

// API 请求函数
export const api = {
  // 通用请求方法
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`
    const config = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      credentials: 'include', // 包含 cookies（用于 session 认证）
    }

    // 转换请求体
    if (config.body && typeof config.body === 'object') {
      config.body = JSON.stringify(convertToBackendFormat(config.body))
    }

    try {
      const response = await fetch(url, config)
      const data = await handleResponse(response)
      return convertToFrontendFormat(data)
    } catch (error) {
      console.error('API Error:', error)
      throw error
    }
  },

  // GET 请求
  async get(endpoint, params = {}) {
    const queryString = new URLSearchParams(params).toString()
    const url = queryString ? `${endpoint}?${queryString}` : endpoint
    return this.request(url)
  },

  // POST 请求
  async post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: data,
    })
  },

  // PUT 请求
  async put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: data,
    })
  },

  // PATCH 请求
  async patch(endpoint, data) {
    return this.request(endpoint, {
      method: 'PATCH',
      body: data,
    })
  },

  // DELETE 请求
  async delete(endpoint) {
    return this.request(endpoint, {
      method: 'DELETE',
    })
  },

  // 用户相关
  async register(username, email, password) {
    return this.post('/users/register/', { username, email, password })
  },

  async login(usernameOrEmail, password) {
    return this.post('/users/login/', { email: usernameOrEmail, password })
  },

  async adminLogin(email, password) {
    return this.post('/users/admin_login/', { email, password })
  },

  async logout() {
    return this.post('/users/logout/', {})
  },

  async getCurrentUser() {
    try {
      return await this.get('/users/me/')
    } catch {
      return null
    }
  },

  // 学校
  async getSchools() {
    return this.get('/schools/')
  },

  async getSchool(id) {
    return this.get(`/schools/${id}/`)
  },

  // 费用类别
  async getCategories() {
    return this.get('/categories/')
  },

  async getCategory(id) {
    return this.get(`/categories/${id}/`)
  },

  // 费用项目
  async getExpenses(params = {}) {
    return this.get('/expenses/', params)
  },

  async getExpense(id) {
    return this.get(`/expenses/${id}/`)
  },

  async getExpenseRatings(expenseId) {
    return this.get(`/expenses/${expenseId}/ratings/`)
  },

  // 评价
  async getRatings(params = {}) {
    return this.get('/ratings/', params)
  },

  async getRating(id) {
    return this.get(`/ratings/${id}/`)
  },

  async createRating(rating) {
    return this.post('/ratings/', rating)
  },

  // 评论
  async getComments(params = {}) {
    return this.get('/comments/', params)
  },

  async getComment(id) {
    return this.get(`/comments/${id}/`)
  },

  async createComment(comment) {
    return this.post('/comments/', comment)
  },

  // 评论投票
  async createVote(vote) {
    return this.post('/votes/', vote)
  },

  // 标签
  async getTags() {
    return this.get('/tags/')
  },

  async getTag(id) {
    return this.get(`/tags/${id}/`)
  },

  // 投稿
  async getSubmissions(params = {}) {
    return this.get('/submissions/', params)
  },

  async getSubmission(id) {
    return this.get(`/submissions/${id}/`)
  },

  async createSubmission(submission) {
    return this.post('/submissions/', submission)
  },

  async approveSubmission(id) {
    return this.post(`/submissions/${id}/approve/`, {})
  },

  async rejectSubmission(id) {
    return this.post(`/submissions/${id}/reject/`, {})
  },

  // 管理员功能
  async approveUser(id) {
    return this.post(`/users/${id}/approve/`, {})
  },

  async rejectUser(id) {
    return this.post(`/users/${id}/reject/`, {})
  },

  async getPendingUsers() {
    return this.get('/users/pending/')
  },

  async banUser(id) {
    return this.post(`/users/${id}/ban/`, {})
  },

  async unbanUser(id) {
    return this.post(`/users/${id}/unban/`, {})
  },

  async warnUser(id) {
    return this.post(`/users/${id}/warn/`, {})
  },

  async deleteUser(id) {
    return this.delete(`/users/${id}/`)
  },

  async deleteComment(id) {
    return this.delete(`/comments/${id}/`)
  },

  async deleteExpense(id) {
    return this.delete(`/expenses/${id}/`)
  },

  async createExpense(expense) {
    return this.post('/expenses/', expense)
  },

  async createSchool(school) {
    return this.post('/schools/', school)
  },

  async createCategory(category) {
    return this.post('/categories/', category)
  },
}

