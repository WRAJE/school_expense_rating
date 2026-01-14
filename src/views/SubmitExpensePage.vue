<template>
  <div>
    <Navbar />
    <div class="container">
      <div class="page-header">
        <h1>投稿费用项目</h1>
        <p>提交费用项目信息，等待管理员审核通过后即可展示</p>
      </div>
      <SubmitExpense />
    </div>
  </div>
</template>

<script setup>
import Navbar from '../components/Navbar.vue'
import SubmitExpense from '../components/SubmitExpense.vue'
</script>

<style scoped>
.page-header {
  margin: 30px 0;
  text-align: center;
}

.page-header h1 {
  font-size: 32px;
  margin-bottom: 10px;
  color: #333;
}

.page-header p {
  color: #666;
  font-size: 16px;
}
</style>


