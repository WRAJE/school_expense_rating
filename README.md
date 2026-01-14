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

### 前端
- Vue 3
- Vue Router 4
- Pinia (状态管理)
- Vite (构建工具)

### 后端
- Django 4.2
- Django REST Framework
- SQLite (开发环境)

## 安装和运行

### 快速启动（推荐）

#### 方式一：使用启动脚本

**启动后端**（在一个终端）：
```bash
./start-backend.sh
```

**启动前端**（在另一个终端）：
```bash
./start-frontend.sh
```

#### 方式二：手动启动

### 后端设置

1. 进入后端目录并创建虚拟环境（推荐）：
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # macOS/Linux
# 或 venv\Scripts\activate  # Windows
```

2. 安装 Python 依赖：
```bash
pip install -r requirements.txt
```

3. 运行数据库迁移：
```bash
python manage.py makemigrations
python manage.py migrate
```

4. 创建超级用户（管理员）：
```bash
python manage.py createsuperuser
```

5. 启动 Django 开发服务器：
```bash
python manage.py runserver
```

后端 API 将在 `http://127.0.0.1:8000` 运行。

### 前端设置

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm run dev
```

前端将在 `http://localhost:3000` 启动

详细启动说明请参考 `START_SERVERS.md`

3. 构建生产版本：
```bash
npm run build
```

4. 预览生产构建：
```bash
npm run preview
```

## 创建管理员账号

详细说明请参考 `ADMIN_SETUP.md` 文件。

**快速创建管理员账号**：
```bash
cd backend
source venv/bin/activate
python manage.py createsuperuser
```

按照提示输入用户名、邮箱和密码即可。创建的管理员账号可以：
- 登录管理员界面（`/admin-login`）
- 审核用户注册申请
- 管理所有用户、评论、投稿等

## 用户账号

普通用户可以通过以下方式创建账号：

1. **通过前端注册**：访问注册页面进行注册（需要等待管理员审核）
2. **通过 Django Admin**：访问 `http://127.0.0.1:8000/admin/` 创建用户（需要管理员权限）

## 项目结构

```
school-expense-rating/
├── backend/              # Django 后端
│   ├── api/              # API 应用
│   │   ├── models.py     # 数据模型
│   │   ├── views.py      # API 视图
│   │   ├── serializers.py # 序列化器
│   │   └── urls.py       # URL 路由
│   ├── config/           # Django 配置
│   │   ├── settings.py   # 项目设置
│   │   └── urls.py       # 主 URL 配置
│   ├── manage.py         # Django 管理脚本
│   └── requirements.txt  # Python 依赖
├── src/                  # Vue 前端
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
│   ├── data/             # 数据（已迁移到后端）
│   │   └── mockData.js   # 空数据文件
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

## API 文档

详细的 API 文档请参考 `backend/README.md`。

主要 API 端点：
- `/api/users/` - 用户相关（注册、登录）
- `/api/schools/` - 学校
- `/api/categories/` - 费用类别
- `/api/expenses/` - 费用项目
- `/api/ratings/` - 评价
- `/api/comments/` - 评论
- `/api/votes/` - 评论投票（点赞/踩）
- `/api/tags/` - 标签
- `/api/submissions/` - 投稿

## 注意事项

- 后端使用 SQLite 数据库（开发环境）
- 前端需要连接 Django 后端 API
- 所有示例数据已从 `mockData.js` 中删除
- 用户数据存储在 Django 数据库中

## 开发说明

这是一个全栈项目，包含：
- **前端**：Vue 3 + Vite
- **后端**：Django REST Framework

前端通过 REST API 与后端通信。开发时需要同时运行前端和后端服务器。

