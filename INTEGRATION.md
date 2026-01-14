# 前后端集成说明

## 已完成的工作

### 1. Django 后端
- ✅ 创建了完整的 Django REST API 后端
- ✅ 实现了所有数据模型（User, School, ExpenseCategory, ExpenseItem, Rating, Comment, CommentVote, Tag, Submission）
- ✅ 实现了 REST API 端点
- ✅ 配置了 CORS 支持
- ✅ 实现了用户认证（Session 认证）

### 2. 前端 API 集成
- ✅ 创建了 `src/services/api.js` API 服务层
- ✅ 修改了 `src/stores/auth.js` 使用 API
- ✅ 修改了 `src/stores/data.js` 使用 API
- ✅ 实现了字段名自动转换（Django 下划线 ↔ 前端驼峰）
- ✅ 更新了 `src/main.js` 初始化数据

### 3. 数据清理
- ✅ 删除了 `src/data/mockData.js` 中的所有示例数据

## API 端点

### 用户相关
- `POST /api/users/register/` - 用户注册
- `POST /api/users/login/` - 用户登录
- `POST /api/users/admin_login/` - 管理员登录
- `POST /api/users/logout/` - 用户登出
- `GET /api/users/me/` - 获取当前用户（需要认证）

### 其他端点
参考 `backend/README.md`

## 字段映射

Django 后端使用下划线命名（如 `user_id`），前端使用驼峰命名（如 `userId`）。API 服务层会自动转换：

- `user_id` ↔ `userId`
- `school_id` ↔ `schoolId`
- `category_id` ↔ `categoryId`
- `expense_id` ↔ `expenseId`
- `rating_id` ↔ `ratingId`
- `comment_id` ↔ `commentId`
- `tag_id` ↔ `tagId`
- `submission_id` ↔ `submissionId`

为了兼容性，转换后的对象会同时包含两种格式的字段。

## 使用说明

### 启动后端

```bash
cd backend
python manage.py runserver
```

### 启动前端

```bash
npm run dev
```

### 初始化数据

前端会在应用启动时自动调用 `dataStore.init()` 加载初始数据（学校、类别、标签、费用等）。

## 注意事项

1. **认证方式**：使用 Django Session 认证，需要设置 `credentials: 'include'` 来发送 cookies

2. **异步操作**：所有数据操作都是异步的，组件需要正确处理 Promise

3. **字段兼容性**：为了兼容现有代码，API 返回的数据会同时包含下划线和驼峰格式的字段

4. **错误处理**：API 调用失败时会抛出错误，需要在组件中捕获处理

5. **数据缓存**：前端会在本地缓存数据以提高性能，但某些操作（如添加评价）会立即更新

## 待完善的功能

1. **用户信息获取**：某些组件可能需要同步获取用户信息，目前是异步的

2. **实时更新**：某些操作（如点赞）可能需要刷新相关数据

3. **错误提示**：需要在前端添加更好的错误提示UI

4. **加载状态**：需要添加加载状态的UI反馈

5. **分页**：如果数据量大，需要实现分页功能

## 测试建议

1. 先启动后端，确保 API 正常工作
2. 创建一些测试数据（通过 Django Admin 或 API）
3. 启动前端，测试各个功能
4. 检查浏览器控制台是否有错误
5. 检查网络请求是否正常




