import { Todo, Priority, TodoStatus } from '@/types/todo';

/**
 * 类型守卫：检查对象是否为有效的Todo
 */
export function isTodo(obj: any): obj is Todo {
  return (
    obj &&
    typeof obj === 'object' &&
    typeof obj.id === 'number' &&
    typeof obj.text === 'string' &&
    typeof obj.done === 'boolean' &&
    Object.values(Priority).includes(obj.priority) &&
    typeof obj.createdAt === 'string'
  );
}

/**
 * 类型守卫：检查对象是否为有效的Todo数组
 */
export function isTodoArray(arr: any): arr is Todo[] {
  return Array.isArray(arr) && arr.every(isTodo);
}

/**
 * 类型守卫：检查值是否为有效的优先级
 */
export function isPriority(value: any): value is Priority {
  return Object.values(Priority).includes(value);
}

/**
 * 类型守卫：检查值是否为有效的任务状态
 */
export function isTodoStatus(value: any): value is TodoStatus {
  return Object.values(TodoStatus).includes(value);
}

/**
 * 类型守卫：检查对象是否为有效的过滤选项
 */
export function isFilterOptions(obj: any): obj is Partial<{
  status: TodoStatus | 'all';
  priority: Priority | 'all';
  category: string | 'all';
  search: string;
}> {
  if (!obj || typeof obj !== 'object') return false;
  
  if (obj.status !== undefined && !isTodoStatus(obj.status) && obj.status !== 'all') {
    return false;
  }
  
  if (obj.priority !== undefined && !isPriority(obj.priority) && obj.priority !== 'all') {
    return false;
  }
  
  if (obj.category !== undefined && typeof obj.category !== 'string') {
    return false;
  }
  
  if (obj.search !== undefined && typeof obj.search !== 'string') {
    return false;
  }
  
  return true;
}

/**
 * 类型守卫：检查对象是否为有效的排序选项
 */
export function isSortOptions(obj: any): obj is {
  field: 'createdAt' | 'updatedAt' | 'dueDate' | 'priority' | 'text';
  direction: 'asc' | 'desc';
} {
  if (!obj || typeof obj !== 'object') return false;
  
  const validFields = ['createdAt', 'updatedAt', 'dueDate', 'priority', 'text'];
  const validDirections = ['asc', 'desc'];
  
  return (
    validFields.includes(obj.field) &&
    validDirections.includes(obj.direction)
  );
}

/**
 * 验证和清理Todo数据
 */
export function validateAndCleanTodo(data: any): Todo | null {
  if (!isTodo(data)) return null;
  
  // 清理和验证数据
  const cleaned: Todo = {
    id: Number(data.id),
    text: String(data.text).trim(),
    done: Boolean(data.done),
    priority: isPriority(data.priority) ? data.priority : Priority.MEDIUM,
    createdAt: String(data.createdAt),
    updatedAt: data.updatedAt ? String(data.updatedAt) : undefined,
    dueDate: data.dueDate ? String(data.dueDate) : undefined,
    tags: Array.isArray(data.tags) ? data.tags.filter((tag: any) => typeof tag === 'string') : undefined,
    category: data.category ? String(data.category).trim() : undefined
  };
  
  // 验证必填字段
  if (!cleaned.text) return null;
  if (!cleaned.createdAt || isNaN(Date.parse(cleaned.createdAt))) return null;
  
  return cleaned;
} 