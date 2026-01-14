# 启动服务指南

## 快速启动

### 方式一：使用启动脚本（推荐）

在项目根目录运行：

```bash
# 启动后端（Django）
cd backend
source venv/bin/activate  # macOS/Linux
# 或 venv\Scripts\activate  # Windows
python manage.py runserver

# 在另一个终端启动前端（Vite）
cd ..
npm run dev
```

### 方式二：手动启动

#### 1. 启动后端服务器

```bash
# 进入后端目录
cd backend

# 激活虚拟环境（如果还没有创建，先运行 python3 -m venv venv）
source venv/bin/activate  # macOS/Linux
# 或
venv\Scripts\activate  # Windows

# 运行数据库迁移（首次运行或数据库结构有变化时）
python manage.py makemigrations
python manage.py migrate

# 启动开发服务器
python manage.py runserver
```

后端将在 `http://127.0.0.1:8000` 运行

#### 2. 启动前端服务器

打开**新的终端窗口**，在项目根目录运行：

```bash
# 确保在项目根目录
cd /Users/z/school-expense-rating

# 安装依赖（如果还没有安装）
npm install

# 启动开发服务器
npm run dev
```

前端将在 `http://localhost:3000` 运行

## 访问地址

- **前端应用**：http://localhost:3000
- **后端 API**：http://127.0.0.1:8000/api/
- **Django Admin**：http://127.0.0.1:8000/admin/（仅用于后台数据管理）

## 常见问题

### 后端启动失败

1. **虚拟环境未激活**
   ```bash
   cd backend
   source venv/bin/activate
   ```

2. **依赖未安装**
   ```bash
   pip install -r requirements.txt
   ```

3. **数据库迁移未执行**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

4. **端口被占用**
   - 检查是否有其他进程占用 8000 端口
   - 可以修改 `backend/config/settings.py` 中的端口配置

### 前端启动失败

1. **依赖未安装**
   ```bash
   npm install
   ```

2. **端口被占用**
   - 检查是否有其他进程占用 3000 端口
   - 可以修改 `vite.config.js` 中的端口配置

### 连接问题

- 确保后端和前端都在运行
- 检查浏览器控制台是否有错误
- 确认 API 地址配置正确（`src/services/api.js`）

## 停止服务

- **后端**：在运行后端的终端按 `Ctrl + C`
- **前端**：在运行前端的终端按 `Ctrl + C`

## 创建管理员账号

```bash
cd backend
source venv/bin/activate
python manage.py createsuperuser
```

按照提示输入用户名、邮箱和密码即可。

