# 管理员账号设置指南

## 方法一：使用命令行创建管理员（推荐）

这是最简单的方法，适用于首次创建管理员账号。

### 步骤：

1. **进入后端目录并激活虚拟环境**：
```bash
cd backend
source venv/bin/activate  # macOS/Linux
# 或 venv\Scripts\activate  # Windows
```

2. **运行创建超级用户命令**：
```bash
python manage.py createsuperuser
```

3. **按照提示输入信息**：
   - 用户名（Username）
   - 邮箱（Email address）
   - 密码（Password）- 输入两次确认

完成后，这个账号将自动拥有：
- `is_staff=True` - 可以登录管理员界面
- `is_superuser=True` - 拥有所有权限
- `is_approved=True` - 已审核状态（管理员自动通过审核）

## 方法二：将现有用户提升为管理员

如果已经有一个普通用户账号，可以通过以下方式将其提升为管理员：

### 使用 Django Shell：

1. **进入 Django Shell**：
```bash
cd backend
source venv/bin/activate
python manage.py shell
```

2. **在 Shell 中执行以下代码**：
```python
from api.models import User

# 通过用户名查找用户
user = User.objects.get(username='你的用户名')
# 或通过邮箱查找
# user = User.objects.get(email='你的邮箱')

# 设置为管理员
user.is_staff = True
user.is_superuser = True
user.is_approved = True  # 管理员自动通过审核
user.save()

print(f"用户 {user.username} 已设置为管理员")
```

3. **退出 Shell**：
```python
exit()
```

### 使用 Django Admin 界面：

1. **访问 Django Admin**：
   - 打开浏览器访问：`http://127.0.0.1:8000/admin/`
   - 使用已有的超级用户账号登录

2. **找到用户并编辑**：
   - 点击 "Users" → 找到要提升的用户
   - 勾选 "Staff status" 和 "Superuser status"
   - 保存

## 方法三：通过代码直接创建管理员

如果需要批量创建或自动化创建，可以使用以下代码：

```python
from api.models import User

# 创建管理员账号
admin_user = User.objects.create_user(
    username='admin',
    email='admin@example.com',
    password='your_password_here',
    is_staff=True,
    is_superuser=True,
    is_approved=True
)

print(f"管理员账号创建成功：{admin_user.username}")
```

## 验证管理员账号

创建完成后，可以通过以下方式验证：

1. **使用管理员登录界面**：
   - 访问前端：`http://localhost:3000/admin-login`
   - 或访问后端 Admin：`http://127.0.0.1:8000/admin/`
   - 使用创建的管理员账号登录

2. **检查权限**：
   - 登录后应该能看到管理员控制面板
   - 可以访问 `/admin` 路由查看用户管理、投稿审核等功能

## 注意事项

- ⚠️ **管理员账号自动通过审核**：创建管理员时，系统会自动设置 `is_approved=True`，无需额外审核
- ⚠️ **密码安全**：请使用强密码，不要使用默认密码
- ⚠️ **首次使用**：如果是首次创建管理员，确保已经运行了数据库迁移：
  ```bash
  python manage.py makemigrations
  python manage.py migrate
  ```

## 常见问题

### Q: 创建管理员时提示"用户已存在"？
A: 该用户名或邮箱已被使用，请使用其他用户名或邮箱，或者先删除/修改现有用户。

### Q: 管理员登录后看不到管理界面？
A: 确保用户的 `is_staff=True` 和 `is_approved=True`。可以通过 Django Shell 检查：
```python
from api.models import User
user = User.objects.get(username='你的用户名')
print(f"is_staff: {user.is_staff}, is_approved: {user.is_approved}")
```

### Q: 如何重置管理员密码？
A: 使用 Django 命令：
```bash
python manage.py changepassword 用户名
```

