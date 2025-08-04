import React from 'react'
import { Search, Filter, SortAsc } from 'lucide-react'
import { useTodoStore } from '@/stores/todoStore'
import { debounce } from '@/utils/helpers'

const TodoFilters: React.FC = () => {
  const { filters, sort, setFilters, setSort } = useTodoStore()

  const handleSearchChange = debounce((value: string) => {
    setFilters({ ...filters, search: value })
  }, 300)

  return (
    <div className="card">
      <div className="p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* 搜索 */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="搜索任务..."
                defaultValue={filters.search}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>

          {/* 状态过滤 */}
          <div className="flex gap-2">
            <select
              value={filters.completed === undefined ? '' : filters.completed.toString()}
              onChange={(e) => {
                const value = e.target.value
                setFilters({
                  ...filters,
                  completed: value === '' ? undefined : value === 'true'
                })
              }}
              className="input"
            >
              <option value="">所有状态</option>
              <option value="false">未完成</option>
              <option value="true">已完成</option>
            </select>

            {/* 优先级过滤 */}
            <select
              value={filters.priority || ''}
              onChange={(e) => {
                setFilters({
                  ...filters,
                  priority: e.target.value || undefined
                })
              }}
              className="input"
            >
              <option value="">所有优先级</option>
              <option value="low">低</option>
              <option value="medium">中</option>
              <option value="high">高</option>
            </select>

            {/* 排序 */}
            <select
              value={`${sort.field}-${sort.direction}`}
              onChange={(e) => {
                const [field, direction] = e.target.value.split('-')
                setSort({ field: field as any, direction: direction as any })
              }}
              className="input"
            >
              <option value="createdAt-desc">最新创建</option>
              <option value="createdAt-asc">最早创建</option>
              <option value="updatedAt-desc">最近更新</option>
              <option value="updatedAt-asc">最早更新</option>
              <option value="dueDate-asc">截止日期升序</option>
              <option value="dueDate-desc">截止日期降序</option>
              <option value="priority-desc">优先级降序</option>
              <option value="priority-asc">优先级升序</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TodoFilters 