import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from '../services/api'

export const useDataStore = defineStore('data', () => {
  // 响应式数据
  const users = ref([])
  const schools = ref([])
  const expenseCategories = ref([])
  const expenseItems = ref([])
  const ratings = ref([])
  const comments = ref([])
  const tags = ref([])
  const submissions = ref([])

  // 加载状态
  const loading = ref(false)

  // 初始化数据
  async function init() {
    loading.value = true
    try {
      await Promise.all([
        loadSchools(),
        loadCategories(),
        loadTags(),
        loadExpenses(),
      ])
    } catch (error) {
      console.error('Init data error:', error)
    } finally {
      loading.value = false
    }
  }

  // 加载学校
  async function loadSchools() {
    try {
      const data = await api.getSchools()
      schools.value = data.results || data
    } catch (error) {
      console.error('Load schools error:', error)
    }
  }

  // 加载费用类别
  async function loadCategories() {
    try {
      const data = await api.getCategories()
      expenseCategories.value = data.results || data
    } catch (error) {
      console.error('Load categories error:', error)
    }
  }

  // 加载标签
  async function loadTags() {
    try {
      const data = await api.getTags()
      tags.value = data.results || data
    } catch (error) {
      console.error('Load tags error:', error)
    }
  }

  // 加载费用项目
  async function loadExpenses(params = {}) {
    try {
      const data = await api.getExpenses(params)
      expenseItems.value = data.results || data
      return expenseItems.value
    } catch (error) {
      console.error('Load expenses error:', error)
      return []
    }
  }

  // 加载评价
  async function loadRatings(params = {}) {
    try {
      const data = await api.getRatings(params)
      const newRatings = data.results || data
      // 合并到现有评价中，避免重复
      newRatings.forEach(rating => {
        const index = ratings.value.findIndex(r => r.ratingId === rating.ratingId || r.rating_id === rating.ratingId)
        if (index >= 0) {
          ratings.value[index] = rating
        } else {
          ratings.value.push(rating)
        }
      })
      return newRatings
    } catch (error) {
      console.error('Load ratings error:', error)
      return []
    }
  }

  // 加载评论
  async function loadComments(params = {}) {
    try {
      const data = await api.getComments(params)
      const newComments = data.results || data
      // 合并到现有评论中
      newComments.forEach(comment => {
        const index = comments.value.findIndex(c => c.commentId === comment.commentId || c.comment_id === comment.commentId)
        if (index >= 0) {
          comments.value[index] = comment
        } else {
          comments.value.push(comment)
        }
      })
      return newComments
    } catch (error) {
      console.error('Load comments error:', error)
      return []
    }
  }

  // 获取学校信息
  function getSchoolById(schoolId) {
    return schools.value.find(s => (s.id === schoolId) || (s.schoolId === schoolId) || (s.school_id === schoolId))
  }

  // 获取费用类别
  function getCategoryById(categoryId) {
    return expenseCategories.value.find(c => (c.id === categoryId) || (c.categoryId === categoryId) || (c.category_id === categoryId))
  }

  // 获取费用项
  function getExpenseById(expenseId) {
    return expenseItems.value.find(e => (e.id === expenseId) || (e.expenseId === expenseId) || (e.expense_id === expenseId))
  }

  // 获取用户信息（从 API）
  async function getUserById(userId) {
    try {
      const response = await api.get(`/users/${userId}/`)
      return {
        ...response,
        userId: response.id,
        user_id: response.id,
      }
    } catch (error) {
      console.error('Get user error:', error)
      return null
    }
  }

  // 获取费用的所有评价
  async function getRatingsByExpenseId(expenseId) {
    try {
      const data = await api.getExpenseRatings(expenseId)
      const expenseRatings = data.results || data
      // 更新本地缓存
      expenseRatings.forEach(rating => {
        const index = ratings.value.findIndex(r => (r.ratingId === rating.ratingId) || (r.rating_id === rating.ratingId))
        if (index >= 0) {
          ratings.value[index] = rating
        } else {
          ratings.value.push(rating)
        }
      })
      return expenseRatings
    } catch (error) {
      console.error('Get ratings by expense error:', error)
      // 返回本地缓存
      return ratings.value.filter(r => (r.expenseId === expenseId) || (r.expense_id === expenseId))
    }
  }

  // 获取评价的所有评论
  async function getCommentsByRatingId(ratingId) {
    try {
      const data = await api.getComments({ rating_id: ratingId })
      const ratingComments = data.results || data
      // 更新本地缓存
      ratingComments.forEach(comment => {
        const index = comments.value.findIndex(c => (c.commentId === comment.commentId) || (c.comment_id === comment.commentId))
        if (index >= 0) {
          comments.value[index] = comment
        } else {
          comments.value.push(comment)
        }
      })
      return ratingComments
    } catch (error) {
      console.error('Get comments by rating error:', error)
      // 返回本地缓存
      return comments.value.filter(c => (c.ratingId === ratingId) || (c.rating_id === ratingId))
    }
  }

  // 获取评论的点赞数
  function getCommentVoteCount(commentId) {
    const comment = comments.value.find(c => (c.commentId === commentId) || (c.comment_id === commentId))
    return comment?.upvoteCount || 0
  }

  // 获取评论的踩数
  function getCommentDownvoteCount(commentId) {
    const comment = comments.value.find(c => (c.commentId === commentId) || (c.comment_id === commentId))
    return comment?.downvoteCount || 0
  }

  // 获取用户对评论的投票状态
  function getUserVoteStatus(commentId, userId) {
    const comment = comments.value.find(c => (c.commentId === commentId) || (c.comment_id === commentId))
    return comment?.userVoteStatus || null
  }

  // 获取评价的标签
  function getRatingTags(ratingId) {
    const rating = ratings.value.find(r => (r.ratingId === ratingId) || (r.rating_id === ratingId))
    return rating?.tags || []
  }

  // 添加评价
  async function addRating(rating) {
    try {
      const response = await api.createRating({
        expense: rating.expense_id || rating.expenseId,
        overallRating: rating.overall_rating || rating.overallRating,
        valueForMoney: rating.value_for_money || rating.valueForMoney,
        transparency: rating.transparency,
        necessity: rating.necessity,
        comment: rating.comment,
        tagIds: rating.tag_ids || rating.tagIds || [],
      })
      const newRating = {
        ...response,
        ratingId: response.id,
        rating_id: response.id,
        expenseId: response.expense,
        expense_id: response.expense,
      }
      ratings.value.push(newRating)
      return newRating
    } catch (error) {
      console.error('Add rating error:', error)
      throw error
    }
  }

  // 添加评论
  async function addComment(comment) {
    try {
      const response = await api.createComment({
        rating: comment.rating_id || comment.ratingId,
        content: comment.content,
      })
      const newComment = {
        ...response,
        commentId: response.id,
        comment_id: response.id,
        ratingId: response.rating,
        rating_id: response.rating,
      }
      comments.value.push(newComment)
      return newComment
    } catch (error) {
      console.error('Add comment error:', error)
      throw error
    }
  }

  // 添加或切换评论投票
  async function addCommentVote(vote) {
    try {
      const response = await api.createVote({
        comment: vote.comment_id || vote.commentId,
        isUpvote: vote.is_upvote !== undefined ? vote.is_upvote : vote.isUpvote,
      })
      
      // 刷新评论以获取最新投票数
      const commentId = vote.comment_id || vote.commentId
      await loadComments({ rating_id: vote.rating_id || vote.ratingId })
      
      return response
    } catch (error) {
      console.error('Add comment vote error:', error)
      throw error
    }
  }

  // 添加评价标签（在创建评价时处理）
  function addRatingTag(ratingId, tagId) {
    // 这个功能在创建评价时通过 tagIds 参数处理
    console.warn('addRatingTag is deprecated, use tagIds in addRating instead')
  }

  // 添加投稿
  async function addSubmission(submission) {
    try {
      const response = await api.createSubmission({
        school: submission.school_id || submission.schoolId,
        category: submission.category_id || submission.categoryId,
        name: submission.name,
        description: submission.description,
        price: submission.price,
      })
      const newSubmission = {
        ...response,
        submissionId: response.id,
        submission_id: response.id,
      }
      submissions.value.push(newSubmission)
      return newSubmission
    } catch (error) {
      console.error('Add submission error:', error)
      throw error
    }
  }

  // 审核投稿
  async function approveSubmission(submissionId) {
    try {
      await api.approveSubmission(submissionId)
      const submission = submissions.value.find(s => (s.submissionId === submissionId) || (s.submission_id === submissionId))
      if (submission) {
        submission.status = 'approved'
      }
      return true
    } catch (error) {
      console.error('Approve submission error:', error)
      return false
    }
  }

  // 拒绝投稿
  async function rejectSubmission(submissionId) {
    try {
      await api.rejectSubmission(submissionId)
      const submission = submissions.value.find(s => (s.submissionId === submissionId) || (s.submission_id === submissionId))
      if (submission) {
        submission.status = 'rejected'
      }
      return true
    } catch (error) {
      console.error('Reject submission error:', error)
      return false
    }
  }

  // 获取待审核的投稿
  async function getPendingSubmissions() {
    try {
      const data = await api.getSubmissions({ status: 'pending' })
      submissions.value = data.results || data
      return submissions.value.filter(s => s.status === 'pending')
    } catch (error) {
      console.error('Get pending submissions error:', error)
      return submissions.value.filter(s => s.status === 'pending')
    }
  }

  return {
    users,
    schools,
    expenseCategories,
    expenseItems,
    ratings,
    comments,
    tags,
    submissions,
    loading,
    init,
    loadSchools,
    loadCategories,
    loadTags,
    loadExpenses,
    loadRatings,
    loadComments,
    getSchoolById,
    getCategoryById,
    getExpenseById,
    getUserById,
    getRatingsByExpenseId,
    getCommentsByRatingId,
    getCommentVoteCount,
    getCommentDownvoteCount,
    getUserVoteStatus,
    getRatingTags,
    addRating,
    addComment,
    addCommentVote,
    addRatingTag,
    addSubmission,
    approveSubmission,
    rejectSubmission,
    getPendingSubmissions,
  }
})
