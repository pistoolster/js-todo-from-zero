export interface Todo {
  id: number
  text: string
  completed: boolean
  priority: 'low' | 'medium' | 'high'
  createdAt: string
  updatedAt: string
  dueDate?: string
  tags?: string[]
  notes?: string
}

export interface TodoInput {
  text: string
  priority?: 'low' | 'medium' | 'high'
  dueDate?: string
  tags?: string[]
  notes?: string
}

export interface TodoUpdate {
  text?: string
  completed?: boolean
  priority?: 'low' | 'medium' | 'high'
  dueDate?: string
  tags?: string[]
  notes?: string
}

export interface TodoFilters {
  search?: string
  completed?: boolean
  priority?: 'low' | 'medium' | 'high'
  tags?: string[]
  dueDate?: {
    from?: string
    to?: string
  }
}

export interface TodoSort {
  field: 'createdAt' | 'updatedAt' | 'dueDate' | 'priority' | 'text'
  direction: 'asc' | 'desc'
}

export interface TodoStats {
  total: number
  completed: number
  pending: number
  overdue: number
  dueToday: number
  priorityDistribution: {
    low: number
    medium: number
    high: number
  }
  completionRate: number
} 