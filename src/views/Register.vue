<template>
  <div>
    <Navbar />
    <div class="register-container">
      <div class="register-card">
        <h2>注册</h2>
        <form @submit.prevent="handleRegister">
          <div class="form-group">
            <label>用户名</label>
            <input
              type="text"
              v-model="username"
              required
              placeholder="请输入用户名"
            />
          </div>
          <div class="form-group">
            <label>邮箱</label>
            <input
              type="email"
              v-model="email"
              required
              placeholder="请输入邮箱"
            />
          </div>
          <div class="form-group">
            <label>密码</label>
            <input
              type="password"
              v-model="password"
              required
              placeholder="请输入密码"
              minlength="6"
            />
          </div>
          <div class="form-group">
            <label>确认密码</label>
            <input
              type="password"
              v-model="confirmPassword"
              required
              placeholder="请再次输入密码"
            />
          </div>
          
          <div class="agreement-section">
            <div class="agreement-item">
              <label class="checkbox-label">
                <input
                  type="checkbox"
                  v-model="agreedToTerms"
                  required
                  class="checkbox-input"
                />
                <span>我已阅读并同意 <router-link to="/terms" target="_blank" class="agreement-link">《法律免责声明》</router-link></span>
              </label>
            </div>
            <div class="agreement-item">
              <label class="checkbox-label">
                <input
                  type="checkbox"
                  v-model="agreedToPrivacy"
                  required
                  class="checkbox-input"
                />
                <span>我已阅读并同意 <router-link to="/privacy" target="_blank" class="agreement-link">《用户隐私协议》</router-link></span>
              </label>
            </div>
          </div>
          
          <div v-if="error" class="error-message">{{ error }}</div>
          <div v-if="success" class="success-message">{{ success }}</div>
          <button 
            type="submit" 
            class="btn btn-primary btn-full"
            :disabled="!agreedToTerms || !agreedToPrivacy"
          >
            注册
          </button>
        </form>
        <p class="login-link">
          已有账号？<router-link to="/login">立即登录</router-link>
        </p>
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

const username = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const agreedToTerms = ref(false)
const agreedToPrivacy = ref(false)
const error = ref('')
const success = ref('')

async function handleRegister() {
  error.value = ''
  success.value = ''
  
  if (!agreedToTerms.value || !agreedToPrivacy.value) {
    error.value = '请阅读并同意法律免责声明和用户隐私协议'
    return
  }
  
  if (password.value !== confirmPassword.value) {
    error.value = '两次输入的密码不一致'
    return
  }
  
  if (password.value.length < 6) {
    error.value = '密码长度至少为6位'
    return
  }
  
  try {
    const result = await authStore.register(username.value, email.value, password.value)
    if (result.success) {
      success.value = '注册成功！您的账号正在等待管理员审核，审核通过后即可登录使用。'
      setTimeout(() => {
        router.push('/')
      }, 3000)
    } else {
      error.value = result.message
    }
  } catch (err) {
    error.value = err.message || '注册失败，请重试'
  }
}
</script>

<style scoped>
.register-container {
  min-height: calc(100vh - 80px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}

.register-card {
  background: white;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  width: 100%;
  max-width: 400px;
}

.register-card h2 {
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
  border-color: #616161;
}

.error-message {
  color: #f44336;
  margin-bottom: 15px;
  font-size: 14px;
}

.success-message {
  color: #616161;
  margin-bottom: 15px;
  font-size: 14px;
}

.btn-full {
  width: 100%;
  margin-top: 10px;
}

.login-link {
  text-align: center;
  margin-top: 20px;
  color: #666;
}

.login-link a {
  color: #616161;
  font-weight: 500;
}

.agreement-section {
  margin: 20px 0;
  padding: 15px;
  background: #f9f9f9;
  border-radius: 6px;
}

.agreement-item {
  margin-bottom: 12px;
}

.agreement-item:last-child {
  margin-bottom: 0;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  cursor: pointer;
  font-size: 14px;
  color: #333;
  line-height: 1.5;
}

.checkbox-input {
  margin-top: 2px;
  cursor: pointer;
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

.agreement-link {
  color: #616161;
  font-weight: 500;
  text-decoration: underline;
}

.agreement-link:hover {
  color: #333;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>

