import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Plus, Calendar, Tag } from 'lucide-react'
import { useTodoStore } from '@/stores/todoStore'
import type { TodoInput } from '@/types/todo'

const TodoForm: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false)
  const { createTodo } = useTodoStore()
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<TodoInput>()

  const onSubmit = async (data: TodoInput) => {
    try {
      await createTodo(data)
      reset()
      setIsExpanded(false)
    } catch (error) {
      console.error('创建任务失败:', error)
    }
  }

  return (
    <div className="card">
      <form onSubmit={handleSubmit(onSubmit)} className="p-6">
        <div className="space-y-4">
          {/* 任务内容 */}
          <div>
            <input
              {...register('text', { required: '请输入任务内容' })}
              placeholder="添加新任务..."
              className="input text-lg"
            />
            {errors.text && (
              <p className="mt-1 text-sm text-red-600">{errors.text.message}</p>
            )}
          </div>

          {/* 扩展选项 */}
          {isExpanded && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* 优先级 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  优先级
                </label>
                <select
                  {...register('priority')}
                  className="input"
                  defaultValue="medium"
                >
                  <option value="low">低</option>
                  <option value="medium">中</option>
                  <option value="high">高</option>
                </select>
              </div>

              {/* 截止日期 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  截止日期
                </label>
                <div className="relative">
                  <input
                    {...register('dueDate')}
                    type="datetime-local"
                    className="input pr-10"
                  />
                  <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
              </div>

              {/* 标签 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  标签
                </label>
                <div className="relative">
                  <input
                    {...register('tags')}
                    placeholder="用逗号分隔多个标签"
                    className="input pr-10"
                  />
                  <Tag className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
              </div>
            </div>
          )}

          {/* 操作按钮 */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-sm text-gray-600 hover:text-gray-800"
            >
              {isExpanded ? '收起选项' : '更多选项'}
            </button>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary"
            >
              <Plus className="w-4 h-4 mr-2" />
              {isSubmitting ? '添加中...' : '添加任务'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default TodoForm 