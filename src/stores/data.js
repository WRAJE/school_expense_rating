import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  mockUsers,
  mockSchools,
  mockExpenseCategories,
  mockExpenseItems,
  mockRatings,
  mockComments,
  mockCommentVotes,
  mockTags,
  mockRatingTags,
  mockCommentTags
} from '../data/mockData'

export const useDataStore = defineStore('data', () => {
  const users = ref([...mockUsers])
  const schools = ref([...mockSchools])
  const expenseCategories = ref([...mockExpenseCategories])
  const expenseItems = ref([...mockExpenseItems])
  const ratings = ref([...mockRatings])
  const comments = ref([...mockComments])
  const commentVotes = ref([...mockCommentVotes])
  const tags = ref([...mockTags])
  const ratingTags = ref([...mockRatingTags])
  const commentTags = ref([...mockCommentTags])

  // 获取学校信息
  function getSchoolById(schoolId) {
    return schools.value.find(s => s.school_id === schoolId)
  }

  // 获取费用类别
  function getCategoryById(categoryId) {
    return expenseCategories.value.find(c => c.category_id === categoryId)
  }

  // 获取费用项
  function getExpenseById(expenseId) {
    return expenseItems.value.find(e => e.expense_id === expenseId)
  }

  // 获取用户信息
  function getUserById(userId) {
    return users.value.find(u => u.user_id === userId)
  }

  // 获取费用的所有评价
  function getRatingsByExpenseId(expenseId) {
    return ratings.value.filter(r => r.expense_id === expenseId)
  }

  // 获取评价的所有评论
  function getCommentsByRatingId(ratingId) {
    return comments.value.filter(c => c.rating_id === ratingId)
  }

  // 获取评论的投票数
  function getCommentVoteCount(commentId) {
    return commentVotes.value.filter(v => v.comment_id === commentId && v.is_upvote).length
  }

  // 获取评价的标签
  function getRatingTags(ratingId) {
    const tagIds = ratingTags.value
      .filter(rt => rt.rating_id === ratingId)
      .map(rt => rt.tag_id)
    return tags.value.filter(t => tagIds.includes(t.tag_id))
  }

  // 添加评价
  function addRating(rating) {
    const newRating = {
      ...rating,
      rating_id: ratings.value.length + 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    ratings.value.push(newRating)
    return newRating
  }

  // 添加评论
  function addComment(comment) {
    const newComment = {
      ...comment,
      comment_id: comments.value.length + 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    comments.value.push(newComment)
    return newComment
  }

  // 添加评论投票
  function addCommentVote(vote) {
    const existingVote = commentVotes.value.find(
      v => v.comment_id === vote.comment_id && v.user_id === vote.user_id
    )
    if (existingVote) {
      return false
    }
    const newVote = {
      ...vote,
      vote_id: commentVotes.value.length + 1,
      created_at: new Date().toISOString()
    }
    commentVotes.value.push(newVote)
    return true
  }

  // 添加评价标签
  function addRatingTag(ratingId, tagId) {
    const exists = ratingTags.value.find(
      rt => rt.rating_id === ratingId && rt.tag_id === tagId
    )
    if (!exists) {
      ratingTags.value.push({ rating_id: ratingId, tag_id: tagId })
    }
  }

  return {
    users,
    schools,
    expenseCategories,
    expenseItems,
    ratings,
    comments,
    commentVotes,
    tags,
    ratingTags,
    commentTags,
    getSchoolById,
    getCategoryById,
    getExpenseById,
    getUserById,
    getRatingsByExpenseId,
    getCommentsByRatingId,
    getCommentVoteCount,
    getRatingTags,
    addRating,
    addComment,
    addCommentVote,
    addRatingTag
  }
})

