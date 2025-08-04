# 阶段4：后端API集成

## 🎯 学习目标
掌握前后端交互，学习HTTP协议、RESTful API设计和异步编程。

## 📚 学习要点

### 核心概念
- **HTTP协议**：GET、POST、PUT、DELETE等请求方法
- **RESTful API**：资源导向的API设计原则
- **异步编程**：Promise、async/await的使用
- **错误处理**：网络请求的错误处理机制

### 重要API
- `fetch()` - 原生HTTP请求API
- `axios` - 第三方HTTP客户端库
- `Promise` - 异步操作处理
- `async/await` - 异步代码同步写法

### 编程模式
- **请求-响应模式**：客户端发送请求，服务器返回响应
- **状态管理**：管理应用的数据状态
- **错误边界**：处理网络错误和异常情况

## 🚀 运行方式

```bash
cd stage4-api-integration

# 快速启动（推荐）
./start.sh

# 手动启动
# 1. 启动模拟API服务器
npm run mock-server

# 2. 新开终端，启动前端应用
npm run dev
```

## 💡 学习建议

1. **理解HTTP协议**：学习GET、POST等请求方法的作用
2. **掌握异步编程**：理解Promise和async/await的使用
3. **学会调试网络请求**：使用浏览器开发者工具的Network面板
4. **错误处理**：学会处理网络错误和服务器错误

## 🔧 常见问题

### Q: 什么是RESTful API？
A: RESTful API是一种API设计风格，使用HTTP方法对资源进行操作：
- GET：获取资源
- POST：创建资源
- PUT：更新资源
- DELETE：删除资源

### Q: 如何处理网络错误？
A: 使用try-catch捕获异常，或者使用Promise的catch方法处理错误。

### Q: 什么是CORS？
A: 跨域资源共享，浏览器安全机制，需要服务器设置允许跨域请求。

## 📖 扩展学习

- [HTTP协议详解](https://developer.mozilla.org/zh-CN/docs/Web/HTTP)
- [RESTful API设计指南](https://restfulapi.net/)
- [JavaScript异步编程](https://developer.mozilla.org/zh-CN/docs/Learn/JavaScript/Asynchronous) 