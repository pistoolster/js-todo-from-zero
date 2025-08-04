import React from 'react'
import { CheckCircle, ListTodo } from 'lucide-react'

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="flex items-center justify-center space-x-3 mb-4">
        <div className="p-3 bg-primary-600 rounded-full">
          <ListTodo className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900">Todo 应用</h1>
      </div>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
        使用 React、TypeScript 和 Tailwind CSS 构建的现代化任务管理应用
      </p>
    </header>
  )
}

export default Header 