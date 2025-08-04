# JavaScript 全栈工程师学习路径

## 🎯 学习目标
从零开始学习JavaScript，通过项目实践掌握全栈开发技能，最终能够独立开发完整的Web应用和小程序。

## 📚 学习阶段

> 💡 **学习建议**：按顺序学习，每个阶段完成后查看对应的详细README文档

### 阶段 1：控制台版 Todo
**目标**：掌握JavaScript基础语法和模块化
**技术栈**：Node.js + 原生JavaScript + date-fns
**学习要点**：
- 变量声明（let/const/var的区别）
- 函数定义和调用（函数声明、函数表达式、箭头函数）
- 数组操作（push、splice、forEach、map、filter、some）
- 对象操作和解构赋值
- 模块导入导出（CommonJS）
- 错误处理和调试（try-catch）
- 文件系统操作（fs模块）
- 输入验证和数据处理
- 命令行交互（readline模块）

**功能特性**：
- ✅ 添加、删除、编辑任务
- ✅ 任务完成状态切换
- ✅ 四级优先级系统（urgent/high/medium/low）
- ✅ 任务搜索和过滤功能
- ✅ 数据持久化（JSON文件存储）
- ✅ 任务统计和优先级分布
- ✅ 截止日期管理
- ✅ 交互式命令行界面（CLI）
- ✅ 输入验证和错误处理
- ✅ 唯一ID生成和数据一致性

**运行方式**：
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

**核心文件**：
- `index.js` - 演示模式入口
- `cli.js` - 交互式命令行界面
- `todo.js` - 核心功能模块
- `test.js` - 功能测试文件

📖 **[查看阶段1详细文档](./stage1-console-todo/README.md)**

### 阶段 2：DOM操作版 Todo
**目标**：掌握浏览器环境和DOM操作
**技术栈**：原生JavaScript + HTML/CSS
**学习要点**：
- DOM树结构和节点操作
- 事件处理和事件委托
- 表单处理和验证
- CSS样式操作和响应式设计
- 本地存储（localStorage）
- 异步编程基础（setTimeout、Promise）
- 面向对象编程（ES6类）
- 数组操作和排序算法
- 键盘事件处理
- 批量数据处理

**功能特性**：
- ✅ 添加、删除、编辑、切换任务状态
- ✅ 四级优先级系统（高/中/低优先级）
- ✅ 实时搜索和过滤功能（全部/待完成/已完成）
- ✅ 任务排序（按创建时间、优先级、名称）
- ✅ 批量操作（全选、批量完成、批量删除）
- ✅ 键盘快捷键（Ctrl+Enter、Ctrl+A、Delete、Esc）
- ✅ 现代化响应式UI设计
- ✅ 动画效果和消息提示系统
- ✅ 数据本地持久化（localStorage）
- ✅ 面向对象编程架构
- ✅ 完善的错误处理和用户反馈

📖 **[查看阶段2详细文档](./stage2-dom-todo/README.md)**

### 阶段 3：TypeScript重构
**目标**：掌握类型系统和现代JavaScript特性
**技术栈**：TypeScript + Vite + ESLint + Prettier
**学习要点**：
- 类型定义和接口（interface、type、enum）
- 泛型和高级类型（条件类型、映射类型、工具类型）
- ES6+特性（箭头函数、解构、模板字符串、可选链）
- 模块系统（ES Modules）
- 构建工具配置（Vite、TypeScript编译器）
- 代码规范和工程化（ESLint、Prettier）
- 错误处理和类型安全
- 面向对象编程（类、访问修饰符、继承）

**功能特性**：
- ✅ 完整的TypeScript类型系统
- ✅ 任务分类和标签管理
- ✅ 截止日期和过期提醒
- ✅ 高级过滤和排序功能
- ✅ 批量操作和数据处理
- ✅ 数据导入导出功能
- ✅ 深色主题支持
- ✅ 响应式设计
- ✅ 类型守卫和运行时验证
- ✅ 统一错误处理机制
- ✅ 代码格式化和规范检查

**运行方式**：
```bash
cd stage3-typescript-todo

# 安装依赖
npm install

# 开发模式
npm run dev

# 构建生产版本
npm run build

# 类型检查
npm run type-check

# 代码检查
npm run lint
npm run lint:fix

# 代码格式化
npm run format


```

**核心文件**：
- `src/types/todo.ts` - 完整的类型定义
- `src/services/todoService.ts` - 业务逻辑服务
- `src/components/TodoApp.ts` - 主应用组件
- `src/utils/` - 工具类（存储、类型守卫、错误处理）

📖 **[查看阶段3详细文档](./stage3-typescript-todo/README.md)**

### 阶段 4：后端API集成
**目标**：掌握前后端交互、异步编程和API设计
**技术栈**：TypeScript + Axios + RESTful API + WebSocket + 状态管理
**学习要点**：
- HTTP协议和RESTful API设计
- Axios拦截器和请求/响应处理
- 异步编程和Promise链式调用
- 错误处理和重试机制
- 数据缓存和离线支持
- WebSocket实时通信
- 状态管理和数据同步
- 性能监控和优化
- 环境配置和部署管理

**功能特性**：
- ✅ RESTful API完整集成（CRUD操作）
- ✅ 智能缓存系统（内存缓存 + TTL过期）
- ✅ 请求重试机制（指数退避算法）
- ✅ 全局错误边界和错误上报
- ✅ WebSocket实时数据同步
- ✅ 状态管理和数据订阅
- ✅ 批量操作和数据处理
- ✅ 文件上传下载功能
- ✅ 用户认证和权限管理
- ✅ 性能监控和统计
- ✅ 代码质量检查（ESLint）
- ✅ 模拟API服务器（json-server）

**核心架构**：
- `src/api/` - API客户端和拦截器
- `src/services/` - 业务逻辑和状态管理
- `src/utils/` - 工具类（缓存、错误处理、性能监控）
- `src/types/` - TypeScript类型定义
- `src/test/` - 测试配置和单元测试
- `mock/` - 模拟API服务器和数据

📖 **[查看阶段4详细文档](./stage4-api-integration/README.md)**

### 阶段 5：React现代化开发
**目标**：掌握现代前端框架和组件化开发
**技术栈**：React 18 + TypeScript + Vite + Zustand + React Query + Tailwind CSS
**学习要点**：
- React Hooks和函数式组件（useState、useEffect、useCallback、useMemo）
- 状态管理（Zustand轻量级状态管理）
- 数据获取和缓存（React Query智能缓存）
- 表单处理（React Hook Form高性能表单）
- 路由管理（React Router v6）
- 现代化UI框架（Tailwind CSS实用优先）
- 组件设计和性能优化
- 错误边界和错误处理
- 自定义Hooks开发
- 虚拟滚动和性能优化

**功能特性**：
- ✅ 完整的React 18 + TypeScript开发环境
- ✅ Zustand轻量级状态管理，支持持久化
- ✅ React Query智能数据获取和缓存
- ✅ React Hook Form高性能表单处理
- ✅ Tailwind CSS现代化UI设计
- ✅ 错误边界和全局错误处理
- ✅ 自定义Hooks（useLocalStorage、useDebounce）
- ✅ 虚拟滚动列表性能优化
- ✅ ESLint代码质量检查
- ✅ 环境变量配置管理
- ✅ 响应式设计和移动端适配
- ✅ 实时通知系统（React Hot Toast）
- ✅ 日期工具和本地化支持
- ✅ 批量操作和数据处理

### 阶段 6：微信小程序开发
**目标**：掌握跨平台移动端开发
**技术栈**：微信小程序 + TypeScript + 云开发
**学习要点**：
- 小程序生命周期和页面管理
- 页面路由和组件通信
- 微信API集成（用户授权、分享、支付）
- 云开发数据库和云函数
- 本地存储和云端同步
- 性能优化和调试
- 小程序发布和部署流程
- 自定义组件开发
- 错误处理和用户体验
- 数据导入导出功能

**功能特性**：
- ✅ 用户登录和授权管理
- ✅ 任务CRUD操作（云端+本地）
- ✅ 实时搜索和过滤功能
- ✅ 任务优先级和截止日期
- ✅ 数据统计和可视化
- ✅ 分享功能和消息推送
- ✅ 离线支持和数据同步
- ✅ 任务详情页面和编辑功能
- ✅ 设置页面和用户偏好
- ✅ 自定义任务项组件
- ✅ 数据导入导出功能
- ✅ 统一的错误处理机制
- ✅ 存储空间监控
- ✅ 用户反馈功能

📖 **[查看阶段5详细文档](./stage5-react-app/README.md)**

### 阶段 6：微信小程序开发
**目标**：掌握跨平台移动端开发
**技术栈**：微信小程序 + TypeScript + 云开发
**学习要点**：
- 小程序生命周期和页面管理
- 页面路由和组件通信
- 微信API集成（用户授权、分享、支付）
- 云开发数据库和云函数
- 本地存储和云端同步
- 性能优化和调试
- 小程序发布和部署流程
- 自定义组件开发
- 错误处理和用户体验
- 数据导入导出功能

**功能特性**：
- ✅ 用户登录和授权管理
- ✅ 任务CRUD操作（云端+本地）
- ✅ 实时搜索和过滤功能
- ✅ 任务优先级和截止日期
- ✅ 数据统计和可视化
- ✅ 分享功能和消息推送
- ✅ 离线支持和数据同步
- ✅ 任务详情页面和编辑功能
- ✅ 设置页面和用户偏好
- ✅ 自定义任务项组件
- ✅ 数据导入导出功能
- ✅ 统一的错误处理机制
- ✅ 存储空间监控
- ✅ 用户反馈功能

📖 **[查看阶段6详细文档](./stage6-miniprogram/README.md)**

## 🚀 快速开始

### 阶段1：运行控制台版Todo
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

**CLI命令示例**：
```bash
add 学习JavaScript high    # 添加高优先级任务
list pending               # 查看待完成任务
toggle 1                   # 切换第1个任务状态
edit 1 新任务内容          # 编辑第1个任务
search 学习                # 搜索包含"学习"的任务
stats                      # 查看统计信息
help                       # 显示帮助
exit                       # 退出程序
```

### 阶段2：运行DOM操作版Todo
```bash
cd stage2-dom-todo

# 方法1：使用Python内置服务器
python3 -m http.server 8000
# 然后在浏览器中访问 http://localhost:8000

# 方法2：使用Node.js服务器
npm install -g http-server
http-server
# 然后在浏览器中访问显示的地址

# 方法3：直接打开文件
# 直接双击index.html文件在浏览器中打开
```

### 阶段3：运行TypeScript重构版Todo
```bash
cd stage3-typescript-todo

# 安装依赖
npm install

# 开发模式（推荐）
npm run dev
# 然后在浏览器中访问 http://localhost:3000

# 构建生产版本
npm run build
npm run preview

# 代码质量检查
npm run type-check  # TypeScript类型检查
npm run lint        # ESLint代码检查
npm run format      # Prettier代码格式化

# 单元测试
npm run test        # 运行测试
npm run test:coverage  # 生成测试覆盖率报告
```

**功能演示**：
- 添加任务：输入内容，选择优先级，点击"添加任务"或按Ctrl+Enter
- 批量操作：使用"全选"按钮或Ctrl+A快捷键选择任务
- 排序功能：使用排序下拉菜单选择排序方式
- 搜索过滤：实时搜索和状态过滤
- 键盘快捷键：Ctrl+Enter添加、Ctrl+A全选、Delete删除、Esc取消选择

### 阶段4：运行API集成版Todo
```bash
cd stage4-api-integration

# 快速启动（推荐）
./start.sh
# 自动启动模拟API服务器和前端应用

# 手动启动
# 1. 安装依赖
npm install

# 2. 启动模拟API服务器
npm run mock-server
# API服务器运行在 http://localhost:3001

# 3. 新开终端，启动前端应用
npm run dev
# 前端应用运行在 http://localhost:3000

# 代码质量检查
npm run type-check  # TypeScript类型检查
npm run lint        # ESLint代码检查
npm run lint:fix    # 自动修复代码问题

# 单元测试
npm run test        # 运行测试
npm run test:watch  # 监听模式运行测试

# 构建生产版本
npm run build
npm run preview
```

**API测试**：
- 打开 `api-test.html` 文件测试API功能
- 访问 http://localhost:3001/api 查看API文档
- 使用浏览器开发者工具查看网络请求

**核心功能演示**：
- **API集成**：所有操作都通过RESTful API进行
- **缓存机制**：重复请求会从缓存获取，提升性能
- **错误处理**：网络错误自动重试，用户友好的错误提示
- **实时同步**：WebSocket保持数据实时更新
- **批量操作**：支持批量完成、删除、更新任务
- **性能监控**：控制台显示API请求性能统计

### 阶段5：运行React现代化Todo
```bash
cd stage5-react-app

# 快速启动（推荐）
./start.sh

# 手动启动
npm install
npm run dev
# 应用运行在 http://localhost:3000
```

### 阶段6：运行微信小程序Todo
```bash
cd stage6-miniprogram

# 1. 环境准备
# 下载并安装[微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
# 注册微信小程序账号（个人或企业）
# 开通云开发服务

# 2. 项目导入
# 打开微信开发者工具，选择"导入项目"
# 选择stage6-miniprogram目录
# 填入你的AppID（测试号或正式号）

# 3. 云开发配置
# 在微信开发者工具中开通云开发
# 创建云数据库集合todos
# 配置数据库权限
# 修改app.ts中的云开发环境ID

# 4. 运行项目
# 点击"编译"运行项目
# 或使用命令行（需要配置）
npm run dev
```

**核心功能演示**：
- **原生小程序开发**：微信小程序原生框架 + TypeScript
- **云开发集成**：云数据库存储和云函数调用
- **用户授权**：微信登录和用户信息管理
- **本地存储**：离线数据存储和云端同步
- **组件化开发**：自定义任务项组件
- **页面路由**：首页、添加页、详情页、设置页
- **数据管理**：导入导出、存储监控、数据同步
- **用户体验**：错误处理、加载状态、消息提示
- **分享功能**：分享到微信和朋友圈
- **设置功能**：用户偏好、主题设置、数据管理

## 📖 学习资源
- [MDN Web Docs](https://developer.mozilla.org/zh-CN/) - JavaScript官方文档
- [TypeScript Handbook](https://www.typescriptlang.org/docs/) - TypeScript官方文档
- [React官方文档](https://zh-hans.react.dev/) - React学习指南
- [微信小程序开发文档](https://developers.weixin.qq.com/miniprogram/dev/framework/) - 小程序开发指南

## 🎯 学习检查清单
- [x] 阶段1：控制台版Todo完成 ✅
- [x] 阶段2：DOM操作版Todo完成 ✅
- [x] 阶段3：TypeScript重构完成 ✅
- [x] 阶段4：后端API集成完成 ✅
- [x] 阶段5：React现代化开发完成 ✅
- [x] 阶段6：微信小程序开发完成 ✅

## 🌟 项目特色

### 阶段1亮点
- **生产级代码质量**：完整的输入验证、错误处理、数据一致性
- **双重运行模式**：演示模式 + 交互式CLI模式
- **四级优先级系统**：urgent/high/medium/low，带表情符号显示
- **智能数据管理**：唯一ID生成、自动保存、截止日期计算
- **丰富的过滤功能**：按状态、优先级、关键词搜索
- **详细统计信息**：完成率、优先级分布、任务数量统计


### 阶段2亮点
- **现代化UI设计**：渐变背景、阴影效果、动画过渡
- **响应式布局**：完美适配桌面端和移动端
- **批量操作功能**：全选、批量完成、批量删除
- **键盘快捷键**：提高操作效率的快捷键支持
- **任务排序系统**：多种排序方式（时间、优先级、名称）
- **实时交互**：搜索、过滤、状态切换都是实时的
- **面向对象架构**：使用ES6类进行代码组织
- **完善的用户体验**：消息提示、错误处理、加载状态

### 阶段3亮点
- **完整的类型系统**：接口、枚举、泛型、高级类型
- **工程化开发环境**：Vite构建工具、ESLint代码检查、Prettier格式化
- **类型安全保证**：编译时类型检查、运行时类型验证
- **错误处理机制**：统一的错误处理、用户友好的错误提示
- **模块化架构**：清晰的目录结构、职责分离、可维护性
- **现代JavaScript特性**：ES6+语法、可选链、空值合并
- **开发体验优化**：热重载、类型提示、自动补全

### 阶段4亮点
- **企业级API架构**：完整的RESTful API设计、拦截器、错误处理
- **智能缓存系统**：内存缓存 + TTL过期机制，提升应用性能
- **请求重试机制**：指数退避算法，自动处理网络异常
- **全局错误边界**：统一的错误处理和用户友好的错误提示
- **WebSocket实时通信**：保持数据实时同步，支持多用户协作
- **状态管理优化**：发布订阅模式，高效的数据流管理
- **性能监控工具**：内置性能统计和监控，便于优化
- **工程化开发环境**：ESLint代码检查、TypeScript类型安全
- **模拟API服务器**：json-server提供完整的后端模拟环境
- **批量操作支持**：高效的批量数据处理和操作
- **文件处理功能**：支持数据导入导出、文件上传下载

### 阶段5亮点
- **现代化React生态**：React 18 + TypeScript + 最新Hooks特性
- **轻量级状态管理**：Zustand替代Redux，更简洁的状态管理方案
- **智能数据获取**：React Query提供缓存、同步、重试等企业级功能
- **高性能表单**：React Hook Form零重渲染，优秀的表单处理性能
- **实用优先CSS**：Tailwind CSS快速构建现代化响应式界面
- **错误边界处理**：React错误边界捕获和处理组件错误
- **自定义Hooks**：useLocalStorage、useDebounce等可复用逻辑
- **虚拟滚动优化**：处理大量数据时的性能优化方案
- **工程化开发**：ESLint、TypeScript、热重载等开发体验优化
- **环境配置管理**：环境变量配置和不同环境的管理
- **实时通知系统**：React Hot Toast提供优雅的用户反馈
- **日期本地化**：date-fns中文支持和相对时间显示
- **批量操作支持**：高效的批量数据处理和操作

### 阶段6亮点
- **原生小程序开发**：微信小程序原生框架 + TypeScript类型安全
- **云开发集成**：云数据库存储、云函数调用、实时数据同步
- **用户授权管理**：微信登录、用户信息获取、权限控制
- **本地存储优化**：离线数据存储、云端同步、数据一致性
- **组件化架构**：自定义任务项组件、可复用UI组件
- **页面路由管理**：首页、添加页、详情页、设置页完整流程
- **数据管理功能**：导入导出、存储监控、数据备份恢复
- **用户体验优化**：统一错误处理、加载状态、消息提示
- **分享功能集成**：分享到微信、朋友圈、任务分享
- **设置页面功能**：用户偏好、主题设置、语言切换
- **性能优化**：页面预加载、数据缓存、渲染优化
- **错误处理机制**：全局错误处理、用户友好提示、错误上报
- **开发体验**：TypeScript类型提示、热重载、调试工具
- **发布部署**：小程序审核、版本管理、灰度发布



### 学习价值
- 从基础语法到模块化编程的完整学习路径
- 实际项目开发中的最佳实践
- 代码规范和错误处理的重要性
- 用户体验和交互设计的基础
- DOM操作和浏览器环境开发
- 面向对象编程和事件处理
- TypeScript类型系统和现代开发工具
- 工程化开发
- 移动端开发和跨平台技术
- 云服务集成和分布式系统
- 小程序生态和微信API集成
- 移动端用户体验和性能优化 