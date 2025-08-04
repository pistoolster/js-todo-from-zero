# 阶段2：DOM操作版Todo

## 🎯 学习目标
掌握浏览器环境下的JavaScript开发，学习DOM操作和事件处理。

## 📚 学习要点

### 核心概念
- **DOM树结构**：理解HTML元素如何组织成树形结构
- **节点操作**：创建、修改、删除DOM元素
- **事件处理**：点击、输入、键盘等事件的处理
- **数据绑定**：将JavaScript数据与DOM元素关联

### 重要API
- `document.getElementById()` - 通过ID获取元素
- `element.addEventListener()` - 添加事件监听器
- `element.innerHTML` / `element.textContent` - 修改元素内容
- `element.classList` - 操作CSS类
- `localStorage` - 浏览器本地存储

### 编程模式
- **事件驱动编程**：用户操作触发JavaScript执行
- **数据与视图分离**：数据存储在变量中，DOM只负责显示
- **状态管理**：维护应用当前状态（过滤、排序等）

## 🚀 运行方式

```bash
# 方法1：使用Python内置服务器
python3 -m http.server 8000
# 然后在浏览器中访问 http://localhost:8000

# 方法2：使用Node.js服务器
npx http-server
# 然后在浏览器中访问显示的地址

# 方法3：直接打开文件
# 直接双击index.html文件在浏览器中打开
```

## 💡 学习建议

1. **先理解DOM结构**：打开浏览器开发者工具，观察HTML结构
2. **逐步添加功能**：先实现添加任务，再添加删除、编辑等功能
3. **调试技巧**：使用`console.log()`输出调试信息
4. **事件处理**：理解事件冒泡和事件委托的概念

## 🔧 常见问题

### Q: 为什么我的JavaScript代码不执行？
A: 检查HTML文件是否正确引入了JavaScript文件，确保script标签在body结束前。

### Q: 如何调试DOM操作？
A: 使用浏览器开发者工具的Console面板，输入`console.log()`查看变量值。

### Q: localStorage数据在哪里？
A: 在浏览器开发者工具的Application > Storage > Local Storage中查看。

## 📖 扩展学习

- [MDN DOM操作指南](https://developer.mozilla.org/zh-CN/docs/Web/API/Document_Object_Model)
- [JavaScript事件处理](https://developer.mozilla.org/zh-CN/docs/Web/Events)
- [localStorage API](https://developer.mozilla.org/zh-CN/docs/Web/API/Window/localStorage) 