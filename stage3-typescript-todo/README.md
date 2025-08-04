# 阶段 3：TypeScript重构版 Todo 应用

## 🎯 学习目标
通过TypeScript重构Todo应用，掌握类型系统、现代JavaScript特性、模块化开发和工程化工具，为后续的React开发打下坚实基础。

## ✅ 功能列表
- 完整的TypeScript类型系统
- 任务分类和标签管理
- 截止日期和过期提醒
- 高级过滤和排序功能
- 批量操作和数据处理
- 数据导入导出功能
- 深色主题支持
- 响应式设计

## 🚀 使用方法

### 安装依赖
```bash
cd stage3-typescript-todo
npm install
```

### 开发模式
```bash
npm run dev
# 然后在浏览器中访问 http://localhost:3000
```

### 构建生产版本
```bash
npm run build
npm run preview
```

### 类型检查
```bash
npm run type-check
```

### 代码检查
```bash
npm run lint
npm run lint:fix
```

### 代码格式化
```bash
npm run format
npm run format:check
```

### 单元测试
```bash
npm run test
npm run test:watch
npm run test:coverage
```

## 📚 核心知识点

### 1. TypeScript类型系统
```typescript
// 基本类型
const name: string = '张三'
const age: number = 25
const isActive: boolean = true
const hobbies: string[] = ['阅读', '编程']
const user: { name: string; age: number } = { name: '张三', age: 25 }

// 联合类型
type Status = 'pending' | 'done' | 'cancelled'
const status: Status = 'pending'

// 可选属性
interface User {
  name: string
  age?: number
  email?: string
}
```

### 2. 接口和类型定义
```typescript
// 接口定义
interface Todo {
  id: number
  text: string
  done: boolean
  priority: Priority
  createdAt: string
  updatedAt?: string
  dueDate?: string
  tags?: string[]
  category?: string
}

// 枚举类型
enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high'
}

// 泛型接口
interface ApiResponse<T> {
  data: T
  status: number
  message: string
}
```

### 3. 类和面向对象编程
```typescript
class TodoService {
  private todos: Todo[] = []

  constructor() {
    this.loadTodos()
  }

  public addTodo(text: string, priority: Priority = Priority.MEDIUM): Todo {
    const todo: Todo = {
      id: Date.now(),
      text: text.trim(),
      done: false,
      priority,
      createdAt: new Date().toISOString()
    }
    
    this.todos.unshift(todo)
    this.saveTodos()
    return todo
  }

  private loadTodos(): void {
    // 私有方法实现
  }
}
```

### 4. 泛型和高级类型
```typescript
// 泛型函数
function identity<T>(arg: T): T {
  return arg
}

// 泛型接口
interface Repository<T> {
  find(id: number): T | null
  save(item: T): void
  delete(id: number): boolean
}

// 条件类型
type NonNullable<T> = T extends null | undefined ? never : T

// 映射类型
type Partial<T> = {
  [P in keyof T]?: T[P]
}

type Required<T> = {
  [P in keyof T]-?: T[P]
}
```

### 5. 模块系统（ES Modules）
```typescript
// 导出
export interface Todo { /* ... */ }
export class TodoService { /* ... */ }
export { TodoApp } from './components/TodoApp'

// 导入
import { Todo, Priority } from '@/types/todo'
import { TodoService } from '@/services/todoService'
import type { TodoStats } from '@/types/todo'
```

### 6. 现代JavaScript特性
```typescript
// 解构赋值
const { text, done, priority } = todo
const [first, second, ...rest] = todos

// 展开运算符
const newTodo = { ...todo, done: true }
const allTodos = [...todos, newTodo]

// 模板字符串
const message = `任务 "${todo.text}" 已${todo.done ? '完成' : '未完成'}`

// 箭头函数
const addTodo = (text: string): Todo => {
  return { id: Date.now(), text, done: false }
}

// 可选链和空值合并
const category = todo.category?.toUpperCase() ?? '默认分类'
```

### 7. 工具类型和类型操作
```typescript
// 工具类型
type TodoInput = Omit<Todo, 'id' | 'createdAt'>
type TodoUpdate = Partial<Todo>
type TodoKeys = keyof Todo

// 类型断言
const element = document.getElementById('todoInput') as HTMLInputElement
const value = (event.target as HTMLInputElement).value

// 类型守卫
function isTodo(obj: any): obj is Todo {
  return obj && typeof obj.text === 'string' && typeof obj.done === 'boolean'
}
```

## 🔍 代码解析

### 1. 类型定义系统
```typescript
// 完整的类型定义
export interface Todo {
  id: number
  text: string
  done: boolean
  priority: Priority
  createdAt: string
  updatedAt?: string
  dueDate?: string
  tags?: string[]
  category?: string
}

export interface FilterOptions {
  status?: TodoStatus | 'all'
  priority?: Priority | 'all'
  category?: string | 'all'
  search?: string
}
```
**学习要点**：
- 接口定义和可选属性
- 联合类型和字面量类型
- 类型组合和扩展

### 2. 服务层架构
```typescript
export class TodoService {
  private todos: Todo[] = []

  public addTodo(text: string, priority: Priority = Priority.MEDIUM): Todo {
    // 实现逻辑
  }

  public getFilteredTodos(filter: FilterOptions, sort: SortOptions): Todo[] {
    // 过滤和排序逻辑
  }
}
```
**学习要点**：
- 类的封装和访问修饰符
- 方法重载和泛型
- 依赖注入和单例模式

### 3. 组件化设计
```typescript
export class TodoApp {
  private todoService: TodoService
  private settings: StorageSettings

  constructor() {
    this.todoService = new TodoService()
    this.settings = LocalStorage.loadSettings()
    this.init()
  }
}
```
**学习要点**：
- 组件生命周期
- 事件处理和状态管理
- 模块化和可维护性

### 4. 工具类和泛型
```typescript
export class LocalStorage {
  static saveTodos<T>(todos: T[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.TODOS, JSON.stringify(todos))
    } catch (error) {
      throw new Error('存储失败')
    }
  }
}
```
**学习要点**：
- 静态方法和工具类
- 错误处理和类型安全
- 泛型约束和默认类型

## 🎯 练习任务

### 基础练习
1. **添加更多类型定义**：为任务添加更多属性（如标签、备注等）
2. **实现类型守卫**：创建函数来验证数据是否为有效的Todo对象
3. **使用泛型**：创建通用的数据存储和验证工具
4. **添加枚举类型**：为任务状态、优先级等创建枚举

### 进阶练习
1. **实现高级过滤**：使用泛型和条件类型实现复杂的过滤逻辑
2. **添加数据验证**：使用TypeScript的类型系统进行运行时数据验证
3. **实现状态管理**：创建类型安全的状态管理模式
4. **添加单元测试**：使用Jest和TypeScript编写测试用例

### 挑战练习
1. **实现装饰器**：使用TypeScript装饰器实现日志、缓存等功能
2. **创建类型工具**：开发自定义的TypeScript工具类型
3. **实现插件系统**：创建可扩展的插件架构
4. **性能优化**：使用TypeScript的类型信息进行性能优化

## 📁 文件结构
```
stage3-typescript-todo/
├── src/
│   ├── types/
│   │   └── todo.ts          # 类型定义
│   ├── services/
│   │   ├── todoService.ts   # 业务逻辑服务
│   │   └── __tests__/
│   │       └── todoService.test.ts  # 单元测试
│   ├── utils/
│   │   ├── storage.ts       # 存储工具类
│   │   ├── typeGuards.ts    # 类型守卫
│   │   └── errorHandler.ts  # 错误处理
│   ├── components/
│   │   └── TodoApp.ts       # 主应用组件
│   ├── test/
│   │   └── setup.ts         # 测试环境设置
│   ├── style.css            # 样式文件
│   └── main.ts              # 入口文件
├── package.json             # 项目配置
├── tsconfig.json            # TypeScript配置
├── tsconfig.node.json       # Node.js TypeScript配置
├── vite.config.ts           # Vite配置
├── jest.config.js           # Jest测试配置
├── .eslintrc.js             # ESLint配置
├── .prettierrc              # Prettier配置
├── .gitignore               # Git忽略文件
└── README.md                # 本文件
```

## 🔧 技术特点
- **完整的类型安全**：使用TypeScript提供编译时类型检查
- **现代开发工具**：集成Vite、ESLint、Prettier等现代开发工具
- **模块化架构**：清晰的文件结构和模块划分
- **工程化配置**：完整的构建、测试、部署配置
- **代码规范**：使用ESLint和Prettier保持代码质量
- **单元测试**：完整的Jest测试框架和测试用例
- **错误处理**：统一的错误处理机制和类型守卫
- **类型守卫**：运行时类型验证和数据清理

## 🛠️ 开发工具

### TypeScript编译器
```bash
# 类型检查
npx tsc --noEmit

# 编译为JavaScript
npx tsc

# 监听模式
npx tsc --watch
```

### Vite开发服务器
```bash
# 开发模式
npm run dev

# 构建
npm run build

# 预览构建结果
npm run preview
```

### ESLint代码检查
```bash
# 检查代码
npm run lint

# 自动修复
npm run lint:fix
```

## 🚀 下一步
完成本阶段学习后，你将掌握：
- TypeScript类型系统和高级特性
- 现代JavaScript开发模式
- 模块化和工程化开发
- 代码质量和规范
- 构建工具和开发环境

准备好进入阶段4：后端API集成！

## 📖 推荐学习资源
- [TypeScript官方文档](https://www.typescriptlang.org/docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [现代JavaScript教程](https://zh.javascript.info/)
- [Vite官方文档](https://vitejs.dev/)
- [ESLint配置指南](https://eslint.org/docs/user-guide/) 