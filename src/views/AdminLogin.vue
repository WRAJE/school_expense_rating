<template>
  <div>
    <Navbar />
    <div class="login-container">
      <div class="login-card admin-login-card">
        <h2>管理员登录</h2>
        <form @submit.prevent="handleAdminLogin">
          <div class="form-group">
            <label>管理员邮箱</label>
            <input
              type="email"
              v-model="email"
              required
              placeholder="请输入管理员邮箱"
            />
          </div>
          <div class="form-group">
            <label>密码</label>
            <input
              type="password"
              v-model="password"
              required
              placeholder="请输入密码"
            />
          </div>
          <div v-if="error" class="error-message">{{ error }}</div>
          <button type="submit" class="btn btn-primary btn-full">管理员登录</button>
        </form>
        <div class="login-links">
          <router-link to="/login" class="link-text">普通用户登录</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import Navbar from '../components/Navbar.vue'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const error = ref('')

async function handleAdminLogin() {
  error.value = ''
  const success = await authStore.adminLogin(email.value, password.value)
  if (success) {
    router.push('/admin')
  } else {
    error.value = '管理员邮箱或密码错误，或该账号不是管理员'
  }
}
</script>

<style scoped>
.login-container {
  min-height: calc(100vh - 80px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}

.login-card {
  background: white;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  width: 100%;
  max-width: 400px;
}

.admin-login-card {
  border-top: 4px solid #616161;
}

.login-card h2 {
  text-align: center;
  margin-bottom: 30px;
  font-size: 28px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
}

.form-group input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  box-sizing: border-box;
}

.form-group input:focus {
  border-color: #616161;
  outline: none;
}

.error-message {
  color: #666;
  margin-bottom: 15px;
  font-size: 14px;
}

.btn-full {
  width: 100%;
  margin-top: 10px;
}

.login-links {
  text-align: center;
  margin-top: 20px;
}

.link-text {
  color: #666;
  font-size: 14px;
  text-decoration: none;
}

.link-text:hover {
  color: #616161;
  text-decoration: underline;
}

.demo-info {
  margin-top: 30px;
  padding: 15px;
  background: #f5f5f5;
  border-radius: 6px;
  font-size: 12px;
  color: #666;
}

.demo-info p {
  margin: 5px 0;
}
</style>

