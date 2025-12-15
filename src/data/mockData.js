// 模拟数据
export const mockUsers = [
  {
    user_id: 1,
    username: '张三',
    email: 'zhangsan@example.com',
    password_hash: 'password123',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan',
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z'
  },
  {
    user_id: 2,
    username: '李四',
    email: 'lisi@example.com',
    password_hash: 'password123',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi',
    created_at: '2024-01-16T10:00:00Z',
    updated_at: '2024-01-16T10:00:00Z'
  },
  {
    user_id: 3,
    username: '王五',
    email: 'wangwu@example.com',
    password_hash: 'password123',
    avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu',
    created_at: '2024-01-17T10:00:00Z',
    updated_at: '2024-01-17T10:00:00Z'
  }
]

export const mockSchools = [
  {
    school_id: 1,
    name: '北京大学',
    address: '北京市海淀区颐和园路5号',
    city: '北京',
    province: '北京市',
    country: '中国',
    website: 'https://www.pku.edu.cn',
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-01-10T10:00:00Z'
  },
  {
    school_id: 2,
    name: '清华大学',
    address: '北京市海淀区清华园1号',
    city: '北京',
    province: '北京市',
    country: '中国',
    website: 'https://www.tsinghua.edu.cn',
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-01-10T10:00:00Z'
  },
  {
    school_id: 3,
    name: '复旦大学',
    address: '上海市杨浦区邯郸路220号',
    city: '上海',
    province: '上海市',
    country: '中国',
    website: 'https://www.fudan.edu.cn',
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-01-10T10:00:00Z'
  }
]

export const mockExpenseCategories = [
  {
    category_id: 1,
    name: '食堂餐费',
    description: '学校食堂的餐食费用',
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-01-10T10:00:00Z'
  },
  {
    category_id: 2,
    name: '住宿费',
    description: '学生宿舍住宿费用',
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-01-10T10:00:00Z'
  },
  {
    category_id: 3,
    name: '学杂费',
    description: '学费和杂费',
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-01-10T10:00:00Z'
  },
  {
    category_id: 4,
    name: '交通费',
    description: '校车等交通费用',
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-01-10T10:00:00Z'
  },
  {
    category_id: 5,
    name: '社团活动费',
    description: '学生社团活动相关费用',
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-01-10T10:00:00Z'
  },
  {
    category_id: 6,
    name: '书籍/教材费',
    description: '教材和书籍购买费用',
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-01-10T10:00:00Z'
  },
  {
    category_id: 7,
    name: '体育/健身房费用',
    description: '体育设施和健身房使用费用',
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-01-10T10:00:00Z'
  },
  {
    category_id: 8,
    name: '自动售货机费用',
    description: '校园自动售货机商品费用',
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-01-10T10:00:00Z'
  },
  {
    category_id: 9,
    name: '咖啡吧费用',
    description: '校园咖啡吧消费',
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-01-10T10:00:00Z'
  }
]

export const mockExpenseItems = [
  {
    expense_id: 1,
    school_id: 1,
    category_id: 1,
    name: '午餐套餐A',
    description: '一荤两素，米饭免费',
    price: 15.00,
    created_at: '2024-01-12T10:00:00Z',
    updated_at: '2024-01-12T10:00:00Z'
  },
  {
    expense_id: 2,
    school_id: 1,
    category_id: 1,
    name: '午餐套餐B',
    description: '两荤一素，米饭免费',
    price: 20.00,
    created_at: '2024-01-12T10:00:00Z',
    updated_at: '2024-01-12T10:00:00Z'
  },
  {
    expense_id: 3,
    school_id: 1,
    category_id: 2,
    name: '四人间宿舍（学期）',
    description: '标准四人间，含水电',
    price: 1200.00,
    created_at: '2024-01-12T10:00:00Z',
    updated_at: '2024-01-12T10:00:00Z'
  },
  {
    expense_id: 4,
    school_id: 1,
    category_id: 2,
    name: '双人间宿舍（学期）',
    description: '标准双人间，含水电',
    price: 2000.00,
    created_at: '2024-01-12T10:00:00Z',
    updated_at: '2024-01-12T10:00:00Z'
  },
  {
    expense_id: 5,
    school_id: 2,
    category_id: 1,
    name: '早餐套餐',
    description: '包子+豆浆+鸡蛋',
    price: 8.00,
    created_at: '2024-01-12T10:00:00Z',
    updated_at: '2024-01-12T10:00:00Z'
  },
  {
    expense_id: 6,
    school_id: 2,
    category_id: 3,
    name: '本科学费（年）',
    description: '本科生年度学费',
    price: 5000.00,
    created_at: '2024-01-12T10:00:00Z',
    updated_at: '2024-01-12T10:00:00Z'
  },
  {
    expense_id: 7,
    school_id: 3,
    category_id: 4,
    name: '校车月票',
    description: '校园内校车月票',
    price: 100.00,
    created_at: '2024-01-12T10:00:00Z',
    updated_at: '2024-01-12T10:00:00Z'
  },
  {
    expense_id: 8,
    school_id: 3,
    category_id: 5,
    name: '摄影社团年费',
    description: '摄影社团年度会员费',
    price: 200.00,
    created_at: '2024-01-12T10:00:00Z',
    updated_at: '2024-01-12T10:00:00Z'
  }
]

export const mockTags = [
  { tag_id: 1, name: '物有所值', created_at: '2024-01-10T10:00:00Z' },
  { tag_id: 2, name: '价格偏高', created_at: '2024-01-10T10:00:00Z' },
  { tag_id: 3, name: '收费不明确', created_at: '2024-01-10T10:00:00Z' },
  { tag_id: 4, name: '强制性费用', created_at: '2024-01-10T10:00:00Z' },
  { tag_id: 5, name: '性价比高', created_at: '2024-01-10T10:00:00Z' },
  { tag_id: 6, name: '服务好', created_at: '2024-01-10T10:00:00Z' },
  { tag_id: 7, name: '环境不错', created_at: '2024-01-10T10:00:00Z' }
]

export const mockRatings = [
  {
    rating_id: 1,
    user_id: 1,
    expense_id: 1,
    overall_rating: 4,
    value_for_money: 4,
    transparency: 5,
    necessity: 5,
    comment: '价格合理，菜品丰富，性价比很高！',
    created_at: '2024-01-20T10:00:00Z',
    updated_at: '2024-01-20T10:00:00Z'
  },
  {
    rating_id: 2,
    user_id: 2,
    expense_id: 1,
    overall_rating: 3,
    value_for_money: 3,
    transparency: 4,
    necessity: 4,
    comment: '味道还可以，但价格稍微有点贵。',
    created_at: '2024-01-21T10:00:00Z',
    updated_at: '2024-01-21T10:00:00Z'
  },
  {
    rating_id: 3,
    user_id: 1,
    expense_id: 3,
    overall_rating: 5,
    value_for_money: 5,
    transparency: 5,
    necessity: 5,
    comment: '宿舍条件很好，价格合理，强烈推荐！',
    created_at: '2024-01-22T10:00:00Z',
    updated_at: '2024-01-22T10:00:00Z'
  },
  {
    rating_id: 4,
    user_id: 3,
    expense_id: 5,
    overall_rating: 4,
    value_for_money: 4,
    transparency: 4,
    necessity: 4,
    comment: '早餐很丰富，营养搭配合理。',
    created_at: '2024-01-23T10:00:00Z',
    updated_at: '2024-01-23T10:00:00Z'
  }
]

export const mockComments = [
  {
    comment_id: 1,
    rating_id: 1,
    user_id: 2,
    content: '我也觉得性价比很高，特别是米饭免费这一点很棒！',
    created_at: '2024-01-20T11:00:00Z',
    updated_at: '2024-01-20T11:00:00Z'
  },
  {
    comment_id: 2,
    rating_id: 1,
    user_id: 3,
    content: '同意，菜品质量也不错。',
    created_at: '2024-01-20T12:00:00Z',
    updated_at: '2024-01-20T12:00:00Z'
  },
  {
    comment_id: 3,
    rating_id: 3,
    user_id: 2,
    content: '四人间确实不错，我也住过。',
    created_at: '2024-01-22T11:00:00Z',
    updated_at: '2024-01-22T11:00:00Z'
  }
]

export const mockCommentVotes = [
  { vote_id: 1, comment_id: 1, user_id: 1, is_upvote: true, created_at: '2024-01-20T11:30:00Z' },
  { vote_id: 2, comment_id: 1, user_id: 3, is_upvote: true, created_at: '2024-01-20T12:00:00Z' },
  { vote_id: 3, comment_id: 2, user_id: 1, is_upvote: true, created_at: '2024-01-20T12:30:00Z' },
  { vote_id: 4, comment_id: 3, user_id: 1, is_upvote: true, created_at: '2024-01-22T12:00:00Z' }
]

export const mockRatingTags = [
  { rating_id: 1, tag_id: 1 },
  { rating_id: 1, tag_id: 5 },
  { rating_id: 2, tag_id: 2 },
  { rating_id: 3, tag_id: 1 },
  { rating_id: 3, tag_id: 6 },
  { rating_id: 3, tag_id: 7 },
  { rating_id: 4, tag_id: 5 }
]

export const mockCommentTags = [
  { comment_id: 1, tag_id: 1 },
  { comment_id: 2, tag_id: 5 }
]

