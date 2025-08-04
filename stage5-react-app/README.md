# 阶段5：React现代化开发

## 🎯 学习目标
掌握现代前端框架React，学习组件化开发、状态管理和现代前端工具链。

## 📚 学习要点

### 核心概念
- **组件化开发**：将UI拆分为可复用的组件
- **虚拟DOM**：React的渲染机制
- **状态管理**：组件状态和全局状态管理
- **Hooks**：函数式组件的状态和副作用管理

### 重要概念
- `useState` - 组件状态管理
- `useEffect` - 副作用处理
- `useContext` - 上下文共享
- `useCallback` / `useMemo` - 性能优化
- `JSX` - JavaScript XML语法

### 编程模式
- **函数式组件**：使用Hooks的现代React开发方式
- **单向数据流**：数据从父组件流向子组件
- **状态提升**：将状态提升到共同的父组件

## 🚀 运行方式

```bash
cd stage5-react-app

# 快速启动
./start.sh

# 手动启动
npm install
npm run dev
```

## 💡 学习建议

1. **理解组件概念**：学习如何将UI拆分为组件
2. **掌握Hooks**：理解useState和useEffect的使用
3. **学会状态管理**：理解组件状态和全局状态的区别
4. **性能优化**：学习React的性能优化技巧

## 🔧 常见问题

### Q: 什么是JSX？
A: JSX是JavaScript的语法扩展，允许在JavaScript中写HTML样式的代码。

### Q: 什么时候使用useEffect？
A: 当需要在组件渲染后执行副作用（如API调用、订阅事件）时使用useEffect。

### Q: 什么是状态提升？
A: 将多个组件需要共享的状态提升到它们最近的共同父组件中。

## 📖 扩展学习

- [React官方文档](https://zh-hans.react.dev/)
- [React Hooks详解](https://zh-hans.react.dev/learn/hooks-overview)
- [现代JavaScript教程](https://zh.javascript.info/) 