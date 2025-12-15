# 数据库设计说明

## 数据库ER图

```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│    USER     │────────>│    RATING    │<────────│ EXPENSE_ITEM│
│             │ creates │              │ is_rated│             │
│ - user_id   │         │ - rating_id  │         │ - expense_id│
│ - username  │         │ - overall    │         │ - name      │
│ - email     │         │ - value_for_ │         │ - price     │
│ - avatar    │         │   money      │         │ - school_id │
└─────────────┘         │ - transparency│         │ - category_ │
                        │ - necessity  │         │   id        │
                        │ - comment    │         └──────┬──────┘
                        └──────┬───────┘                │
                               │                        │
                               │ has                    │ belongs_to
                               │                        │
                        ┌──────▼───────┐         ┌──────▼──────┐
                        │   COMMENT    │         │   SCHOOL    │
                        │              │         │              │
                        │ - comment_id │         │ - school_id  │
                        │ - content    │         │ - name      │
                        │ - rating_id  │         │ - city      │
                        └──────┬───────┘         │ - province  │
                               │                 └─────────────┘
                               │ receives
                               │
                        ┌──────▼───────┐
                        │ COMMENT_VOTE │
                        │              │
                        │ - vote_id    │
                        │ - is_upvote  │
                        └──────────────┘

┌─────────────┐         ┌──────────────┐
│ EXPENSE_    │         │    TAG       │
│ CATEGORY    │         │              │
│             │         │ - tag_id     │
│ - category_ │         │ - name       │
│   id        │         └──────┬───────┘
│ - name      │                │
└──────┬──────┘                │ tags
       │                       │
       │ belongs_to            │
       │                       │
┌──────▼──────┐         ┌──────▼──────────┐
│ EXPENSE_    │         │  RATING_TAG     │
│ ITEM        │         │                 │
│             │         │ - rating_id     │
│ - expense_  │         │ - tag_id         │
│   id        │         └─────────────────┘
│ - category_ │
│   id        │
└─────────────┘
```

## 表结构详细说明

### 1. USER（用户表）
**用途**：存储用户账户信息

| 字段 | 类型 | 说明 |
|------|------|------|
| user_id | INT PK | 用户ID（主键） |
| username | STRING | 用户名 |
| email | STRING | 邮箱（用于登录） |
| password_hash | STRING | 密码哈希 |
| avatar_url | STRING | 头像URL |
| created_at | DATETIME | 创建时间 |
| updated_at | DATETIME | 更新时间 |

**支持的前端功能**：
- 用户注册和登录
- 个人资料展示
- 评价和评论的作者信息

---

### 2. SCHOOL（学校表）
**用途**：存储学校基本信息

| 字段 | 类型 | 说明 |
|------|------|------|
| school_id | INT PK | 学校ID（主键） |
| name | STRING | 学校名称 |
| address | STRING | 地址 |
| city | STRING | 城市 |
| province | STRING | 省份 |
| country | STRING | 国家 |
| website | STRING | 官网 |
| created_at | DATETIME | 创建时间 |
| updated_at | DATETIME | 更新时间 |

**支持的前端功能**：
- 学校筛选功能
- 费用详情页显示学校信息
- 统计页面按学校分组

---

### 3. EXPENSE_CATEGORY（费用类别表）
**用途**：定义费用类别（食堂餐费、住宿费等）

| 字段 | 类型 | 说明 |
|------|------|------|
| category_id | INT PK | 类别ID（主键） |
| name | STRING | 类别名称 |
| description | STRING | 类别描述 |
| created_at | DATETIME | 创建时间 |
| updated_at | DATETIME | 更新时间 |

**支持的前端功能**：
- 类别筛选功能
- 费用分类展示
- 统计页面的类别排名

---

### 4. EXPENSE_ITEM（费用项目表）
**用途**：存储具体的费用项目

| 字段 | 类型 | 说明 |
|------|------|------|
| expense_id | INT PK | 费用ID（主键） |
| school_id | INT FK | 所属学校（外键） |
| category_id | INT FK | 所属类别（外键） |
| name | STRING | 费用名称 |
| description | STRING | 费用描述 |
| price | DECIMAL | 价格 |
| created_at | DATETIME | 创建时间 |
| updated_at | DATETIME | 更新时间 |

**支持的前端功能**：
- 费用列表展示
- 费用详情页
- 价格排序
- 按学校和类别筛选

**关系**：
- 一个学校可以有多个费用（一对多）
- 一个类别可以有多个费用（一对多）

---

### 5. RATING（评价表）
**用途**：存储用户对费用的评价

| 字段 | 类型 | 说明 |
|------|------|------|
| rating_id | INT PK | 评价ID（主键） |
| user_id | INT FK | 用户ID（外键） |
| expense_id | INT FK | 费用ID（外键） |
| overall_rating | INT | 总体评分（1-5） |
| value_for_money | INT | 性价比评分（1-5） |
| transparency | INT | 透明度评分（1-5） |
| necessity | INT | 必要性评分（1-5） |
| comment | TEXT | 文字评论 |
| created_at | DATETIME | 创建时间 |
| updated_at | DATETIME | 更新时间 |

**支持的前端功能**：
- 多维度评分展示
- 评价列表
- 评分统计和平均分计算
- 按评分排序

**关系**：
- 一个用户可以对多个费用评价（一对多）
- 一个费用可以有多个评价（一对多）

---

### 6. COMMENT（评论表）
**用途**：存储用户对评价的评论

| 字段 | 类型 | 说明 |
|------|------|------|
| comment_id | INT PK | 评论ID（主键） |
| rating_id | INT FK | 评价ID（外键） |
| user_id | INT FK | 用户ID（外键） |
| content | TEXT | 评论内容 |
| created_at | DATETIME | 创建时间 |
| updated_at | DATETIME | 更新时间 |

**支持的前端功能**：
- 评论展示
- 评论列表
- 评论作者信息

**关系**：
- 一个评价可以有多个评论（一对多）
- 一个用户可以发表多个评论（一对多）

---

### 7. COMMENT_VOTE（评论投票表）
**用途**：记录用户对评论的点赞

| 字段 | 类型 | 说明 |
|------|------|------|
| vote_id | INT PK | 投票ID（主键） |
| comment_id | INT FK | 评论ID（外键） |
| user_id | INT FK | 用户ID（外键） |
| is_upvote | BOOLEAN | 是否点赞（True/False） |
| created_at | DATETIME | 创建时间 |

**支持的前端功能**：
- 点赞功能
- 点赞数统计
- 防止重复点赞（通过user_id + comment_id唯一性）

**关系**：
- 一个评论可以有多个投票（一对多）
- 一个用户可以对多个评论投票（一对多）

---

### 8. TAG（标签表）
**用途**：存储标签信息

| 字段 | 类型 | 说明 |
|------|------|------|
| tag_id | INT PK | 标签ID（主键） |
| name | STRING | 标签名称 |
| created_at | DATETIME | 创建时间 |

**支持的前端功能**：
- 标签选择
- 标签展示
- 按标签筛选（未来功能）

---

### 9. RATING_TAG（评价标签关联表）
**用途**：建立评价和标签的多对多关系

| 字段 | 类型 | 说明 |
|------|------|------|
| rating_id | INT FK | 评价ID（外键） |
| tag_id | INT FK | 标签ID（外键） |

**支持的前端功能**：
- 一个评价可以有多个标签
- 标签展示在评价下方
- 按标签查询评价

**关系**：
- 多对多关系：一个评价可以有多个标签，一个标签可以用于多个评价

---

### 10. COMMENT_TAG（评论标签关联表）
**用途**：建立评论和标签的多对多关系（预留功能）

| 字段 | 类型 | 说明 |
|------|------|------|
| comment_id | INT FK | 评论ID（外键） |
| tag_id | INT FK | 标签ID（外键） |

**支持的前端功能**：
- 为评论添加标签（未来功能）

---

## 数据库设计如何支持前端功能

### 功能1：搜索和筛选

**前端需求**：按学校、类别筛选费用

**数据库支持**：
```sql
-- 按学校筛选
SELECT * FROM EXPENSE_ITEM 
WHERE school_id = ?

-- 按类别筛选
SELECT * FROM EXPENSE_ITEM 
WHERE category_id = ?

-- 组合筛选
SELECT * FROM EXPENSE_ITEM 
WHERE school_id = ? AND category_id = ?
```

**表关系**：
- EXPENSE_ITEM.school_id → SCHOOL.school_id
- EXPENSE_ITEM.category_id → EXPENSE_CATEGORY.category_id

---

### 功能2：多维度评分

**前端需求**：显示总体、性价比、透明度、必要性评分

**数据库支持**：
```sql
-- 计算平均分
SELECT 
  AVG(overall_rating) as avg_overall,
  AVG(value_for_money) as avg_value,
  AVG(transparency) as avg_transparency,
  AVG(necessity) as avg_necessity
FROM RATING
WHERE expense_id = ?
```

**表结构**：
- RATING表包含四个评分字段
- 可以分别查询和计算每个维度的平均分

---

### 功能3：评论和点赞

**前端需求**：显示评价下的评论，支持点赞

**数据库支持**：
```sql
-- 获取评价的所有评论
SELECT * FROM COMMENT
WHERE rating_id = ?

-- 统计评论点赞数
SELECT COUNT(*) FROM COMMENT_VOTE
WHERE comment_id = ? AND is_upvote = TRUE

-- 检查用户是否已点赞
SELECT * FROM COMMENT_VOTE
WHERE comment_id = ? AND user_id = ?
```

**表关系**：
- COMMENT.rating_id → RATING.rating_id
- COMMENT_VOTE.comment_id → COMMENT.comment_id
- COMMENT_VOTE.user_id → USER.user_id

---

### 功能4：标签系统

**前端需求**：为评价添加标签，显示标签

**数据库支持**：
```sql
-- 获取评价的所有标签
SELECT t.* FROM TAG t
JOIN RATING_TAG rt ON t.tag_id = rt.tag_id
WHERE rt.rating_id = ?

-- 添加标签关联
INSERT INTO RATING_TAG (rating_id, tag_id) VALUES (?, ?)
```

**表关系**：
- RATING_TAG建立RATING和TAG的多对多关系
- 一个评价可以有多个标签

---

### 功能5：统计排名

**前端需求**：计算最贵类别、评分最高学校等

**数据库支持**：
```sql
-- 最贵的费用类别
SELECT 
  c.category_id,
  c.name,
  AVG(e.price) as avg_price
FROM EXPENSE_CATEGORY c
JOIN EXPENSE_ITEM e ON c.category_id = e.category_id
GROUP BY c.category_id, c.name
ORDER BY avg_price DESC

-- 评分最高的学校
SELECT 
  s.school_id,
  s.name,
  AVG(r.overall_rating) as avg_rating
FROM SCHOOL s
JOIN EXPENSE_ITEM e ON s.school_id = e.school_id
JOIN RATING r ON e.expense_id = r.expense_id
GROUP BY s.school_id, s.name
ORDER BY avg_rating DESC
```

**表关系**：
- 通过JOIN关联多个表
- 使用聚合函数计算统计数据

---

## 数据流示例

### 场景：用户查看费用详情页

**前端请求**：`GET /expense/1`

**数据库查询流程**：

1. **查询费用基本信息**
```sql
SELECT * FROM EXPENSE_ITEM WHERE expense_id = 1
```

2. **关联查询学校信息**
```sql
SELECT s.* FROM SCHOOL s
JOIN EXPENSE_ITEM e ON s.school_id = e.school_id
WHERE e.expense_id = 1
```

3. **关联查询类别信息**
```sql
SELECT c.* FROM EXPENSE_CATEGORY c
JOIN EXPENSE_ITEM e ON c.category_id = e.category_id
WHERE e.expense_id = 1
```

4. **查询所有评价**
```sql
SELECT * FROM RATING WHERE expense_id = 1
ORDER BY created_at DESC
```

5. **对每个评价，查询评论**
```sql
SELECT * FROM COMMENT WHERE rating_id = ?
```

6. **对每个评论，查询点赞数**
```sql
SELECT COUNT(*) FROM COMMENT_VOTE 
WHERE comment_id = ? AND is_upvote = TRUE
```

7. **对每个评价，查询标签**
```sql
SELECT t.* FROM TAG t
JOIN RATING_TAG rt ON t.tag_id = rt.tag_id
WHERE rt.rating_id = ?
```

**前端展示**：将所有数据组合展示在详情页

---

## 设计优势

1. **标准化设计**：遵循数据库范式，减少数据冗余
2. **关系清晰**：表之间的关系明确，支持复杂查询
3. **扩展性强**：易于添加新功能（如举报功能、审核功能）
4. **性能优化**：通过外键和索引优化查询性能
5. **数据完整性**：通过外键约束保证数据一致性

---

## 未来扩展建议

1. **REPORT（举报表）**：支持用户举报不当内容
2. **ADMIN（管理员表）**：支持管理员审核功能
3. **NOTIFICATION（通知表）**：支持用户通知功能
4. **FAVORITE（收藏表）**：支持用户收藏功能

