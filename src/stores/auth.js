import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { mockUsers } from '../data/mockData'

export const useAuthStore = defineStore('auth', () => {
  const currentUser = ref(null)

  const isAuthenticated = computed(() => currentUser.value !== null)

  function login(email, password) {
    const user = mockUsers.find(u => u.email === email && u.password_hash === password)
    if (user) {
      currentUser.value = { ...user }
      // 保存到localStorage
      localStorage.setItem('currentUser', JSON.stringify(currentUser.value))
      return true
    }
    return false
  }

  function register(username, email, password) {
    // 检查邮箱是否已存在
    if (mockUsers.find(u => u.email === email)) {
      return { success: false, message: '该邮箱已被注册' }
    }
    
    // 创建新用户
    const newUser = {
      user_id: mockUsers.length + 1,
      username,
      email,
      password_hash: password,
      avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    
    mockUsers.push(newUser)
    currentUser.value = { ...newUser }
    localStorage.setItem('currentUser', JSON.stringify(currentUser.value))
    return { success: true, message: '注册成功' }
  }

  function logout() {
    currentUser.value = null
    localStorage.removeItem('currentUser')
  }

  function initAuth() {
    const savedUser = localStorage.getItem('currentUser')
    if (savedUser) {
      currentUser.value = JSON.parse(savedUser)
    }
  }

  return {
    currentUser,
    isAuthenticated,
    login,
    register,
    logout,
    initAuth
  }
})

