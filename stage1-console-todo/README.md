# 阶段1：控制台版Todo

## 🎯 学习目标
掌握JavaScript基础语法和模块化编程，学习命令行应用开发。

## 📚 学习要点

### 核心概念
- **变量声明**：let、const、var的区别
- **函数定义**：函数声明、函数表达式、箭头函数
- **数组操作**：push、splice、forEach、map、filter
- **对象操作**：对象字面量、解构赋值、展开运算符
- **模块系统**：CommonJS的导入导出
- **错误处理**：try-catch语句的使用

### 重要API
- `fs` - 文件系统操作
- `readline` - 命令行交互
- `JSON.parse()` / `JSON.stringify()` - JSON数据处理
- `Date` - 日期处理

### 编程模式
- **模块化编程**：将功能拆分为独立模块
- **函数式编程**：使用纯函数处理数据
- **命令模式**：解析和执行用户命令

## 🚀 运行方式

```bash
cd stage1-console-todo

# 安装依赖
npm install

# 演示模式（自动运行示例）
npm start

# 交互式CLI模式（推荐）
npm run cli

# 功能测试
node test.js
```

## 💡 学习建议

1. **先理解基础语法**：掌握变量、函数、数组的基本用法
2. **逐步添加功能**：先实现添加任务，再添加删除、编辑等功能
3. **学会调试**：使用`console.log()`输出调试信息
4. **理解模块化**：学会将代码拆分为不同的文件

## 🔧 常见问题

### Q: 什么是模块化？
A: 模块化是将代码拆分为独立文件的方式，每个文件负责特定功能，通过导入导出共享代码。

### Q: 如何调试JavaScript代码？
A: 使用`console.log()`输出变量值，或者使用Node.js的调试器。

### Q: 什么是CommonJS？
A: CommonJS是Node.js使用的模块系统，使用`require()`导入和`module.exports`导出。

## 📖 扩展学习

- [JavaScript基础教程](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide)
- [Node.js文件系统](https://nodejs.org/api/fs.html)
- [ES6+新特性](https://es6.ruanyifeng.com/)
