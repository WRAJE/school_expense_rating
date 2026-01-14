<template>
  <div class="submit-expense-card">
    <h3>投稿费用项目</h3>
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label>学校</label>
        <select v-model="form.school_id" required>
          <option value="">选择学校</option>
          <option
            v-for="school in dataStore.schools"
            :key="school.school_id"
            :value="school.school_id"
          >
            {{ school.name }}
          </option>
        </select>
      </div>
      <div class="form-group">
        <label>费用类别</label>
        <select v-model="form.category_id" required>
          <option value="">选择类别</option>
          <option
            v-for="category in dataStore.expenseCategories"
            :key="category.category_id"
            :value="category.category_id"
          >
            {{ category.name }}
          </option>
        </select>
      </div>
      <div class="form-group">
        <label>费用名称</label>
        <input v-model="form.name" type="text" required placeholder="例如：午餐套餐A" />
      </div>
      <div class="form-group">
        <label>描述</label>
        <textarea v-model="form.description" rows="3" placeholder="详细描述该费用项目"></textarea>
      </div>
      <div class="form-group">
        <label>价格</label>
        <input v-model="form.price" type="number" step="0.01" required placeholder="0.00" />
      </div>
      <div v-if="submitSuccess" class="success-message">
        投稿成功！等待管理员审核。
      </div>
      <div v-if="submitError" class="error-message">
        {{ submitError }}
      </div>
      <button type="submit" class="btn btn-primary" :disabled="submitting">
        {{ submitting ? '提交中...' : '提交审核' }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useDataStore } from '../stores/data'

const authStore = useAuthStore()
const dataStore = useDataStore()

const form = ref({
  school_id: '',
  category_id: '',
  name: '',
  description: '',
  price: ''
})

const submitting = ref(false)
const submitSuccess = ref(false)
const submitError = ref('')

function handleSubmit() {
  if (!authStore.isAuthenticated) {
    submitError.value = '请先登录'
    return
  }

  submitting.value = true
  submitError.value = ''
  submitSuccess.value = false

  try {
    const submission = {
      user_id: authStore.currentUser.user_id,
      school_id: parseInt(form.value.school_id),
      category_id: parseInt(form.value.category_id),
      name: form.value.name,
      description: form.value.description,
      price: parseFloat(form.value.price)
    }

    dataStore.addSubmission(submission)
    submitSuccess.value = true
    
    // 重置表单
    form.value = {
      school_id: '',
      category_id: '',
      name: '',
      description: '',
      price: ''
    }

    setTimeout(() => {
      submitSuccess.value = false
    }, 3000)
  } catch (error) {
    submitError.value = '提交失败，请重试'
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.submit-expense-card {
  background: white;
  padding: 25px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin-bottom: 30px;
}

.submit-expense-card h3 {
  margin-bottom: 20px;
  font-size: 20px;
  color: #333;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  font-size: 14px;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: #616161;
  outline: none;
}

.success-message {
  padding: 12px;
  background: #e8f5e9;
  color: #2e7d32;
  border-radius: 6px;
  margin-bottom: 15px;
  font-size: 14px;
}

.error-message {
  padding: 12px;
  background: #ffebee;
  color: #c62828;
  border-radius: 6px;
  margin-bottom: 15px;
  font-size: 14px;
}
</style>


