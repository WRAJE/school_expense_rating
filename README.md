# 学校费用评价平台

一个用于评价和分享学校各项费用的Web平台，帮助学生、家长和其他用户了解学校费用的真实情况。

## 功能特性

### 核心功能
- ✅ 用户注册和登录
- ✅ 费用浏览和搜索
- ✅ 多维度评分系统（总体评分、性价比、透明度、必要性）
- ✅ 评论和互动系统
- ✅ 标签系统
- ✅ 统计和排名功能

### 页面
- 首页：展示平台介绍和最近评价的费用
- 费用列表：支持搜索、筛选和排序
- 费用详情：查看详细评价、添加评价和评论
- 个人资料：查看个人评价和评论历史
- 统计排名：查看费用统计和学校排名

## 技术栈

- Vue 3
- Vue Router 4
- Pinia (状态管理)
- Vite (构建工具)

## 安装和运行

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

服务器将在 `http://localhost:3000` 启动

### 3. 构建生产版本

```bash
npm run build
```

### 4. 预览生产构建

```bash
npm run preview
```

## 演示账号

- 邮箱: `zhangsan@example.com`
- 密码: `password123`

## 项目结构

```
school-expense-rating/
├── src/
│   ├── components/       # 可复用组件
│   │   ├── Navbar.vue    # 导航栏
│   │   └── StarRating.vue # 星级评分组件
│   ├── views/            # 页面组件
│   │   ├── Home.vue       # 首页
│   │   ├── Login.vue      # 登录页
│   │   ├── Register.vue   # 注册页
│   │   ├── ExpenseList.vue # 费用列表页
│   │   ├── ExpenseDetail.vue # 费用详情页
│   │   ├── Profile.vue    # 个人资料页
│   │   └── Statistics.vue # 统计排名页
│   ├── stores/           # Pinia状态管理
│   │   ├── auth.js        # 认证状态
│   │   └── data.js        # 数据状态
│   ├── router/           # 路由配置
│   ├── data/             # 模拟数据
│   │   └── mockData.js   # JSON模拟数据
│   ├── App.vue           # 根组件
│   ├── main.js           # 入口文件
│   └── style.css         # 全局样式
├── index.html
├── package.json
└── vite.config.js
```

## 数据库设计

项目基于以下数据库结构设计：

- **USER**: 用户信息
- **SCHOOL**: 学校信息
- **EXPENSE_CATEGORY**: 费用类别
- **EXPENSE_ITEM**: 费用项目
- **RATING**: 评价
- **COMMENT**: 评论
- **COMMENT_VOTE**: 评论投票
- **TAG**: 标签
- **RATING_TAG**: 评价标签关联
- **COMMENT_TAG**: 评论标签关联

## 功能说明

### 搜索和筛选
- 按费用名称或学校名称搜索
- 按学校筛选
- 按费用类别筛选
- 多种排序方式（评分、价格、评论数）

### 评分系统
- 总体评分（1-5星）
- 性价比评分
- 透明度评分
- 必要性评分
- 文字评论

### 互动功能
- 对评论点赞
- 添加标签
- 查看其他用户评价

### 统计功能
- 最贵/最便宜的费用类别
- 评分最高的学校
- 评价最多的费用
- 费用类别分布
- 学校费用统计

## 注意事项

- 本项目使用模拟JSON数据，不连接真实后端
- 用户数据存储在localStorage中
- 所有数据在页面刷新后会重置为初始模拟数据（除了登录状态）

## 开发说明

这是一个前端原型项目，主要用于演示和测试用户界面和交互流程。在实际部署时，需要连接真实的后端API来替换模拟数据。

