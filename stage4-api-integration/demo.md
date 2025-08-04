# 🎯 API集成版 Todo 应用演示

## 📋 功能演示

### 1. 基础CRUD操作
- ✅ **创建任务**: 添加新任务，支持优先级和截止日期
- ✅ **读取任务**: 获取所有任务，支持分页和搜索
- ✅ **更新任务**: 修改任务内容、状态、优先级
- ✅ **删除任务**: 删除单个任务或批量删除

### 2. 高级功能
- 🔍 **搜索过滤**: 实时搜索和多种过滤条件
- 📊 **数据统计**: 任务完成率、优先级分布等
- 📅 **日期管理**: 截止日期提醒、过期任务标识
- 🎨 **响应式设计**: 适配各种屏幕尺寸

### 3. API集成特性
- 🌐 **RESTful API**: 完整的HTTP API接口
- ⚡ **异步处理**: Promise和async/await模式
- 🔄 **错误处理**: 完善的错误处理和重试机制
- 💾 **数据缓存**: 智能缓存策略
- 🔌 **WebSocket**: 实时数据同步（可选）

## 🚀 快速体验

### 启动应用
```bash
# 进入项目目录
cd stage4-api-integration

# 快速启动（推荐）
./start.sh  # macOS/Linux
# 或
start.bat   # Windows
```

### 访问地址
- 📱 **前端应用**: http://localhost:3000
- 🌐 **API服务器**: http://localhost:3001
- 📚 **API文档**: http://localhost:3001/api
- 🔧 **API测试**: 打开 `api-test.html`

## 📖 学习要点

### 1. HTTP协议和RESTful API
```typescript
// GET 获取所有任务
GET /api/todos

// POST 创建新任务
POST /api/todos
{
  "text": "学习API集成",
  "priority": "high",
  "dueDate": "2024-01-15T10:00:00Z"
}

// PUT 更新任务
PUT /api/todos/1
{
  "completed": true
}

// DELETE 删除任务
DELETE /api/todos/1
```

### 2. 异步编程模式
```typescript
// Promise链式调用
fetch('/api/todos')
  .then(response => response.json())
  .then(todos => console.log(todos))
  .catch(error => console.error(error))

// async/await模式
async function loadTodos() {
  try {
    const response = await fetch('/api/todos')
    const todos = await response.json()
    return todos
  } catch (error) {
    console.error('加载失败:', error)
    throw error
  }
}
```

### 3. 错误处理
```typescript
// 统一错误处理
function handleApiError(error: any) {
  if (error.status === 401) {
    showMessage('请先登录', 'error')
  } else if (error.status === 404) {
    showMessage('资源不存在', 'error')
  } else {
    showMessage('服务器错误，请稍后重试', 'error')
  }
}
```

### 4. 数据缓存
```typescript
// 缓存管理器
const cache = new CacheManager()

// 设置缓存
cache.set('todos', todos, 5 * 60 * 1000) // 5分钟

// 获取缓存
const cachedTodos = cache.get('todos')
```

## 🎯 练习任务

### 基础练习
1. **实现完整的CRUD操作**
   - 创建、读取、更新、删除任务
   - 添加适当的错误处理

2. **添加搜索和过滤功能**
   - 按文本搜索任务
   - 按状态、优先级过滤
   - 按日期排序

3. **实现数据统计**
   - 任务完成率
   - 优先级分布
   - 最近活动

### 进阶练习
1. **添加重试机制**
   - 网络错误自动重试
   - 指数退避策略
   - 最大重试次数限制

2. **实现乐观更新**
   - 立即更新UI
   - 后台同步到服务器
   - 失败时回滚

3. **添加离线支持**
   - Service Worker缓存
   - 离线数据存储
   - 网络恢复时同步

### 挑战练习
1. **实现用户认证**
   - JWT token管理
   - 登录/注册功能
   - 权限控制

2. **添加实时同步**
   - WebSocket连接
   - 实时数据更新
   - 多用户协作

3. **性能优化**
   - 虚拟滚动
   - 图片懒加载
   - 代码分割

## 🔧 开发工具

### API测试
- 使用 `api-test.html` 测试API接口
- 使用浏览器开发者工具查看网络请求
- 使用Postman或curl测试API

### 调试技巧
```javascript
// 查看API请求
console.log('API请求:', request)

// 查看响应数据
console.log('响应数据:', response)

// 查看错误信息
console.error('错误详情:', error)
```

### 性能监控
```javascript
// 测量API响应时间
const start = performance.now()
const response = await fetch('/api/todos')
const end = performance.now()
console.log(`API响应时间: ${end - start}ms`)
```

## 📚 学习资源

- [Fetch API文档](https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API)
- [Promise文档](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise)
- [async/await教程](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function)
- [HTTP状态码](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Status)
- [RESTful API设计](https://restfulapi.net/)

## 🎉 下一步

完成本阶段学习后，你将掌握：
- ✅ HTTP协议和RESTful API设计
- ✅ 异步编程和Promise处理
- ✅ 错误处理和重试机制
- ✅ 数据缓存和状态管理
- ✅ 前后端交互最佳实践

准备好进入阶段5：React现代化开发！ 