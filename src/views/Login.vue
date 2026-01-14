<template>
  <div>
    <Navbar />
    <div class="login-container">
      <div class="login-card">
        <h2>用户登录</h2>
        <form @submit.prevent="handleLogin">
          <div class="form-group">
            <label>用户名或邮箱</label>
            <input
              type="text"
              v-model="email"
              required
              placeholder="请输入用户名或邮箱"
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
          <button type="submit" class="btn btn-primary btn-full">用户登录</button>
        </form>
        <div class="login-links">
          <p class="register-link">
            还没有账号？<router-link to="/register">立即注册</router-link>
          </p>
          <router-link to="/admin-login" class="link-text">管理员登录</router-link>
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

async function handleLogin() {
  error.value = ''
  const success = await authStore.login(email.value, password.value)
  if (success) {
    router.push('/')
  } else {
    error.value = '邮箱或密码错误'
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
}

.form-group input:focus {
  border-color: #4CAF50;
}

.error-message {
  color: #f44336;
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
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.register-link {
  color: #666;
  margin: 0;
}

.register-link a {
  color: #666;
  font-weight: 500;
}

.register-link a:hover {
  color: #616161;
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

