import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { api } from '../services/api'

export const useAuthStore = defineStore('auth', () => {
  const currentUser = ref(null)

  // 验证用户数据是否完整有效
  function isValidUser(user) {
    return user && 
           user.id && 
           user.username && 
           typeof user.username === 'string' && 
           user.username.trim().length > 0
  }

  const isAuthenticated = computed(() => {
    return currentUser.value !== null && 
           isValidUser(currentUser.value)
  })
  const isAdmin = computed(() => currentUser.value?.isAdmin === true)

  async function login(email, password) {
    try {
      const response = await api.login(email, password)
      if (response.success && response.user && isValidUser(response.user)) {
        currentUser.value = {
          ...response.user,
          userId: response.user.id, // 兼容旧代码
          user_id: response.user.id,
        }
        localStorage.setItem('currentUser', JSON.stringify(currentUser.value))
        return true
      }
      return false
    } catch (error) {
      console.error('Login error:', error)
      return false
    }
  }

  async function adminLogin(email, password) {
    try {
      const response = await api.adminLogin(email, password)
      if (response.success && response.user && isValidUser(response.user)) {
        currentUser.value = {
          ...response.user,
          userId: response.user.id,
          user_id: response.user.id,
        }
        localStorage.setItem('currentUser', JSON.stringify(currentUser.value))
        return true
      }
      return false
    } catch (error) {
      console.error('Admin login error:', error)
      return false
    }
  }

  async function register(username, email, password) {
    try {
      const response = await api.register(username, email, password)
      // 注册后用户需要等待审核，不自动登录
      if (response.success) {
        // 清除可能存在的旧用户数据
        currentUser.value = null
        localStorage.removeItem('currentUser')
        return { success: true, message: response.message || '注册成功' }
      }
      return { success: false, message: response.message || '注册失败' }
    } catch (error) {
      return { success: false, message: error.message || '注册失败' }
    }
  }

  async function logout() {
    try {
      await api.logout()
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      currentUser.value = null
      localStorage.removeItem('currentUser')
    }
  }

  async function initAuth() {
    // 先尝试从 localStorage 快速恢复（不阻塞）
    const savedUser = localStorage.getItem('currentUser')
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser)
        if (isValidUser(parsedUser)) {
          // 临时使用 localStorage 的数据，让页面快速显示
          currentUser.value = parsedUser
        }
      } catch (error) {
        console.error('Parse localStorage error:', error)
      }
    }
    
    // 然后从服务器验证 session（异步，不阻塞）
    try {
      const user = await api.getCurrentUser()
      if (user && isValidUser(user)) {
        // 服务器验证成功，更新用户信息
        currentUser.value = {
          ...user,
          userId: user.id,
          user_id: user.id,
        }
        localStorage.setItem('currentUser', JSON.stringify(currentUser.value))
      } else {
        // 服务器返回无效用户，清除
        if (!savedUser || !isValidUser(JSON.parse(savedUser))) {
          currentUser.value = null
          localStorage.removeItem('currentUser')
        }
      }
    } catch (error) {
      // API 调用失败，如果 localStorage 也没有有效数据，清除
      if (!savedUser) {
        currentUser.value = null
        localStorage.removeItem('currentUser')
      }
      // 如果有 localStorage 数据，保持使用（可能是网络问题）
    }
  }

  return {
    currentUser,
    isAuthenticated,
    isAdmin,
    login,
    adminLogin,
    register,
    logout,
    initAuth
  }
})
