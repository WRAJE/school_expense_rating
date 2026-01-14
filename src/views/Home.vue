<template>
  <div>
    <Navbar />
    <div class="container">
      <!-- 平台介绍和使用指南 -->
      <div class="intro-section">
        <div class="intro-header">
          <h1>学校费用评价平台</h1>
          <p class="intro-subtitle">分享真实费用信息，帮助更多人做出明智决策</p>
        </div>

        <div class="guide-section">
          <div class="guide-card">
            <h2>📋 使用规则</h2>
            <ul class="rules-list">
              <li>请发布真实、准确的费用信息，不得发布虚假或误导性内容</li>
              <li>尊重他人，不得发布侮辱、诽谤或侵犯他人权益的内容</li>
              <li>禁止发布广告、营销信息或进行商业推广</li>
              <li>禁止恶意刷屏、重复发布相同内容</li>
              <li>遵守国家法律法规，不得发布违法信息</li>
              <li>违反规则的用户可能面临警告、禁言或账号封禁</li>
            </ul>
          </div>

          <div class="guide-card">
            <h2>🚀 如何使用</h2>
            <div class="usage-steps">
              <div class="step-item">
                <div class="step-number">1</div>
                <div class="step-content">
                  <h3>注册账号</h3>
                  <p>点击右上角"注册"按钮，填写用户名、邮箱和密码完成注册</p>
                </div>
              </div>
              <div class="step-item">
                <div class="step-number">2</div>
                <div class="step-content">
                  <h3>浏览费用</h3>
                  <p>在"费用列表"页面搜索、筛选和查看不同学校的费用项目</p>
                </div>
              </div>
              <div class="step-item">
                <div class="step-number">3</div>
                <div class="step-content">
                  <h3>查看评价</h3>
                  <p>点击费用项目查看详情，了解其他用户的评价和评分</p>
                </div>
              </div>
              <div class="step-item">
                <div class="step-number">4</div>
                <div class="step-content">
                  <h3>添加评价</h3>
                  <p>登录后可以为费用添加多维度评分、文字评论和标签</p>
                </div>
              </div>
              <div class="step-item">
                <div class="step-number">5</div>
                <div class="step-content">
                  <h3>互动交流</h3>
                  <p>对其他用户的评价进行评论，为有用的评论点赞或踩</p>
                </div>
              </div>
              <div class="step-item">
                <div class="step-number">6</div>
                <div class="step-content">
                  <h3>投稿费用</h3>
                  <p>发现新的费用项目？可以通过"投稿费用"功能提交，管理员审核后会添加到平台</p>
                </div>
              </div>
            </div>
          </div>

          <div class="guide-card">
            <h2>📊 评分说明</h2>
            <div class="rating-guide">
              <p>我们采用多维度评分系统，帮助您更全面地了解费用情况：</p>
              <ul>
                <li><strong>总体评分：</strong>对费用的整体满意度（1-5星）</li>
                <li><strong>性价比：</strong>价格与价值的匹配程度</li>
                <li><strong>透明度：</strong>费用说明是否清晰明确</li>
                <li><strong>必要性：</strong>该费用是否必要合理</li>
              </ul>
            </div>
          </div>

          <div class="legal-links">
            <p class="legal-notice">
              <strong>重要提示：</strong>使用本平台前，请仔细阅读
              <router-link to="/terms" class="legal-link">《法律免责声明》</router-link>
              和
              <router-link to="/privacy" class="legal-link">《用户隐私协议》</router-link>
              。注册即表示您已充分理解并同意接受相关条款。
            </p>
          </div>
        </div>
      </div>

      <!-- 学校列表 -->
      <div class="schools-section">
        <h2 class="section-title">学校费用信息</h2>
        <div class="schools-list">
          <div
            v-for="school in schoolsWithStats"
            :key="school.school_id"
            class="school-item"
            @click="$router.push(`/school/${school.school_id}`)"
          >
            <div class="school-main">
              <div class="school-info">
                <h2 class="school-name">{{ school.name }}</h2>
                <span class="school-location">{{ school.city }}, {{ school.province }}</span>
              </div>
              <div class="school-stats">
                <div class="stat-item">
                  <span class="stat-label">费用项目</span>
                  <span class="stat-value">{{ school.expenseCount }}项</span>
                </div>
                <div class="stat-item">
                  <span class="stat-label">平均评分</span>
                  <span class="stat-value rating-text">{{ getRatingText(school.avgRating) }}</span>
                </div>
                <div class="stat-item">
                  <span class="stat-label">评价总数</span>
                  <span class="stat-value">{{ school.ratingCount }}条</span>
                </div>
              </div>
            </div>
            <div class="school-reviews">
              <div class="reviews-header">学生评价</div>
              <div class="reviews-scroll">
                <div
                  v-for="review in school.recentReviews"
                  :key="review.rating_id"
                  class="review-item"
                >
                  <Avatar :username="getUserName(review.user_id)" :size="32" />
                  <div class="review-content">
                    <div class="review-author">{{ getUserName(review.user_id) }}</div>
                    <div class="review-text">{{ review.comment || '暂无评论' }}</div>
                    <div class="review-rating">评分：{{ getRatingText(review.overall_rating) }}</div>
                  </div>
                </div>
                <div v-if="school.recentReviews.length === 0" class="no-reviews">
                  暂无评价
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
import { computed } from 'vue'
import Navbar from '../components/Navbar.vue'
import Avatar from '../components/Avatar.vue'
import { useDataStore } from '../stores/data'

const dataStore = useDataStore()

// 计算学校统计信息
const schoolsWithStats = computed(() => {
  return dataStore.schools.map(school => {
    const expenses = dataStore.expenseItems.filter(e => e.school_id === school.school_id)
    const allRatings = []
    
    expenses.forEach(expense => {
      const ratings = dataStore.getRatingsByExpenseId(expense.expense_id)
      allRatings.push(...ratings)
    })
    
    const avgRating = allRatings.length > 0
      ? allRatings.reduce((sum, r) => sum + r.overall_rating, 0) / allRatings.length
      : 0
    
    // 获取最近的评价（最多3条）
    const recentReviews = allRatings
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, 3)
    
    return {
      ...school,
      expenseCount: expenses.length,
      ratingCount: allRatings.length,
      avgRating,
      recentReviews
    }
  }).filter(school => school.expenseCount > 0)
})

function getUserName(userId) {
  const user = dataStore.getUserById(userId)
  return user ? user.username : '匿名用户'
}

function getRatingText(rating) {
  if (rating === 0) return '未评分'
  const ratingMap = {
    5: '夯',
    4: '顶级',
    3: '人上人',
    2: 'NPC',
    1: '拉完了'
  }
  // 将评分四舍五入到最近的整数
  const roundedRating = Math.round(rating)
  return ratingMap[roundedRating] || '未评分'
}
</script>

<style scoped>
.schools-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 30px 0;
}

.school-item {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  padding: 25px;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  gap: 30px;
}

.school-item:hover {
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.school-main {
  flex: 1;
  min-width: 0;
}

.school-info {
  margin-bottom: 15px;
  padding-bottom: 15px;
  border-bottom: 2px solid #616161;
}

.school-name {
  font-size: 24px;
  color: #333;
  margin-bottom: 8px;
  font-weight: 600;
}

.school-location {
  color: #666;
  font-size: 14px;
}

.school-stats {
  display: flex;
  gap: 30px;
  flex-wrap: wrap;
}

.stat-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.stat-label {
  color: #666;
  font-size: 12px;
}

.stat-value {
  color: #333;
  font-weight: 500;
  font-size: 16px;
}

.rating-text {
  color: #616161;
  font-weight: 600;
}

.school-reviews {
  width: 350px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
}

.reviews-header {
  font-weight: 600;
  font-size: 14px;
  color: #333;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #eee;
}

.reviews-scroll {
  max-height: 200px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-right: 8px;
}

.reviews-scroll::-webkit-scrollbar {
  width: 6px;
}

.reviews-scroll::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.reviews-scroll::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 3px;
}

.reviews-scroll::-webkit-scrollbar-thumb:hover {
  background: #555;
}

.review-item {
  display: flex;
  gap: 12px;
  padding: 10px;
  background: #f9f9f9;
  border-radius: 6px;
}

.review-content {
  flex: 1;
  min-width: 0;
}

.review-author {
  font-weight: 500;
  font-size: 13px;
  color: #333;
  margin-bottom: 4px;
}

.review-text {
  font-size: 12px;
  color: #666;
  line-height: 1.4;
  margin-bottom: 4px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.review-rating {
  font-size: 11px;
  color: #999;
  margin-top: 4px;
}

.no-reviews {
  text-align: center;
  color: #999;
  font-size: 12px;
  padding: 20px;
}

.intro-section {
  margin: 30px 0;
}

.intro-header {
  text-align: center;
  margin-bottom: 40px;
  padding: 40px 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.intro-header h1 {
  font-size: 36px;
  color: #333;
  margin-bottom: 12px;
}

.intro-subtitle {
  font-size: 18px;
  color: #666;
}

.guide-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 40px;
}

.guide-card {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.guide-card h2 {
  font-size: 24px;
  color: #333;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 2px solid #616161;
}

.rules-list {
  list-style: none;
  padding: 0;
}

.rules-list li {
  padding: 12px 0;
  padding-left: 24px;
  position: relative;
  color: #333;
  line-height: 1.6;
  border-bottom: 1px solid #f0f0f0;
}

.rules-list li:last-child {
  border-bottom: none;
}

.rules-list li::before {
  content: "•";
  position: absolute;
  left: 0;
  color: #616161;
  font-weight: bold;
  font-size: 20px;
}

.usage-steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.step-item {
  display: flex;
  gap: 15px;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 6px;
  transition: transform 0.3s, box-shadow 0.3s;
}

.step-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.step-number {
  width: 40px;
  height: 40px;
  background: #616161;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 18px;
  flex-shrink: 0;
}

.step-content h3 {
  font-size: 16px;
  color: #333;
  margin-bottom: 6px;
}

.step-content p {
  font-size: 14px;
  color: #666;
  line-height: 1.5;
  margin: 0;
}

.rating-guide {
  color: #333;
}

.rating-guide p {
  margin-bottom: 15px;
  font-size: 15px;
}

.rating-guide ul {
  list-style: none;
  padding: 0;
}

.rating-guide li {
  padding: 10px 0;
  padding-left: 24px;
  position: relative;
  line-height: 1.6;
}

.rating-guide li::before {
  content: "✓";
  position: absolute;
  left: 0;
  color: #616161;
  font-weight: bold;
}

.legal-links {
  background: #fff3e0;
  padding: 20px;
  border-radius: 6px;
  border-left: 4px solid #ff9800;
}

.legal-notice {
  margin: 0;
  color: #666;
  font-size: 14px;
  line-height: 1.6;
}

.legal-link {
  color: #616161;
  font-weight: 500;
  text-decoration: underline;
}

.legal-link:hover {
  color: #333;
}

.schools-section {
  margin-top: 40px;
}

.section-title {
  font-size: 28px;
  color: #333;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 2px solid #616161;
}
</style>

