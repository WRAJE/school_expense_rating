<template>
  <nav class="navbar">
    <div class="container">
      <div class="nav-content">
        <router-link to="/" class="logo">
          <h1>学校费用评价平台</h1>
        </router-link>
        <div class="nav-links">
          <router-link to="/" class="nav-link">首页</router-link>
          <router-link to="/expenses" class="nav-link">费用列表</router-link>
          <router-link to="/statistics" class="nav-link">统计排名</router-link>
          <template v-if="authStore.isAuthenticated && authStore.currentUser && authStore.currentUser.username">
            <router-link v-if="authStore.isAdmin" to="/admin" class="nav-link">管理员</router-link>
            <router-link to="/profile" class="nav-link">
              <Avatar :username="authStore.currentUser.username" :size="24" />
              {{ authStore.currentUser.username }}
            </router-link>
            <button @click="handleLogout" class="btn btn-outline">退出</button>
          </template>
          <template v-else>
            <router-link to="/login" class="btn btn-outline">用户登录</router-link>
            <router-link to="/admin-login" class="btn btn-outline admin-login-btn">管理员登录</router-link>
            <router-link to="/register" class="btn btn-primary">注册</router-link>
          </template>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'
import Avatar from './Avatar.vue'

const authStore = useAuthStore()
const router = useRouter()

function handleLogout() {
  authStore.logout()
  router.push('/')
}
</script>

<style scoped>
.navbar {
  background: white;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  padding: 15px 0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo h1 {
  font-size: 24px;
  color: #616161;
  margin: 0;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 20px;
}

.nav-link {
  color: #333;
  font-weight: 500;
  transition: color 0.3s;
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-link:hover {
  color: #616161;
}

.nav-link.router-link-active {
  color: #616161;
}

.admin-login-btn {
  border-color: #616161;
  color: #616161;
}

.admin-login-btn:hover {
  background: #616161;
  color: white;
}

</style>

