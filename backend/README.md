# Django 后端 API

学校费用评价平台的 Django REST API 后端。

## 安装和设置

### 1. 创建虚拟环境（推荐）

```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # macOS/Linux
# 或
venv\Scripts\activate  # Windows
```

### 2. 安装依赖

```bash
pip install -r requirements.txt
```

### 3. 数据库迁移

```bash
python manage.py makemigrations
python manage.py migrate
```

### 4. 创建超级用户（管理员）

```bash
python manage.py createsuperuser
```

### 5. 运行开发服务器

```bash
python manage.py runserver
```

服务器将在 `http://127.0.0.1:8000` 运行。

## API 端点

### 用户相关
- `POST /api/users/register/` - 用户注册
- `POST /api/users/login/` - 用户登录
- `POST /api/users/admin_login/` - 管理员登录
- `POST /api/users/logout/` - 用户登出

### 学校
- `GET /api/schools/` - 获取所有学校
- `GET /api/schools/{id}/` - 获取学校详情
- `POST /api/schools/` - 创建学校（需要认证）

### 费用类别
- `GET /api/categories/` - 获取所有类别
- `GET /api/categories/{id}/` - 获取类别详情

### 费用项目
- `GET /api/expenses/` - 获取所有费用项目
  - 查询参数：
    - `search` - 搜索（名称或学校名称）
    - `school_id` - 按学校筛选
    - `category_id` - 按类别筛选
    - `sort_by` - 排序（price_asc, price_desc, rating, comments）
- `GET /api/expenses/{id}/` - 获取费用详情
- `GET /api/expenses/{id}/ratings/` - 获取费用的所有评价

### 评价
- `GET /api/ratings/` - 获取所有评价
  - 查询参数：
    - `expense_id` - 按费用筛选
    - `user_id` - 按用户筛选
- `POST /api/ratings/` - 创建评价（需要认证）
- `GET /api/ratings/{id}/` - 获取评价详情

### 评论
- `GET /api/comments/` - 获取所有评论
  - 查询参数：
    - `rating_id` - 按评价筛选
- `POST /api/comments/` - 创建评论（需要认证）

### 评论投票（点赞/踩）
- `POST /api/votes/` - 创建投票（需要认证）
  - 支持切换：再次点击相同按钮取消，点击不同按钮切换

### 标签
- `GET /api/tags/` - 获取所有标签

### 投稿
- `GET /api/submissions/` - 获取投稿列表（用户只能看到自己的）
- `POST /api/submissions/` - 创建投稿（需要认证）
- `POST /api/submissions/{id}/approve/` - 审核通过（需要管理员权限）
- `POST /api/submissions/{id}/reject/` - 拒绝投稿（需要管理员权限）

## 数据库模型

- User - 用户
- School - 学校
- ExpenseCategory - 费用类别
- ExpenseItem - 费用项目
- Rating - 评价
- Comment - 评论
- CommentVote - 评论投票（点赞/踩）
- Tag - 标签
- Submission - 投稿

详细设计请参考 `DATABASE_DESIGN.md`。

## Django Admin

访问 `http://127.0.0.1:8000/admin/` 使用 Django 管理后台管理数据。

## CORS 配置

已配置允许来自 `http://localhost:5173` 和 `http://127.0.0.1:5173` 的请求。




