import { TodoService } from '../todoService';
import { Priority } from '@/types/todo';

describe('TodoService', () => {
  let todoService: TodoService;

  beforeEach(() => {
    todoService = new TodoService();
    // 清空localStorage
    localStorage.clear();
  });

  describe('addTodo', () => {
    it('应该能添加新任务', () => {
      const todo = todoService.addTodo('测试任务', Priority.MEDIUM);
      
      expect(todo).toBeDefined();
      expect(todo.text).toBe('测试任务');
      expect(todo.priority).toBe(Priority.MEDIUM);
      expect(todo.done).toBe(false);
      expect(todo.id).toBeGreaterThan(0);
    });

    it('应该能添加带分类和截止日期的任务', () => {
      const dueDate = '2024-12-31';
      const todo = todoService.addTodo('测试任务', Priority.HIGH, '工作', dueDate);
      
      expect(todo.category).toBe('工作');
      expect(todo.dueDate).toBe(dueDate);
      expect(todo.priority).toBe(Priority.HIGH);
    });
  });

  describe('updateTodo', () => {
    it('应该能更新任务', () => {
      const todo = todoService.addTodo('原始任务');
      const updated = todoService.updateTodo(todo.id, { text: '更新后的任务' });
      
      expect(updated).toBeDefined();
      expect(updated?.text).toBe('更新后的任务');
      expect(updated?.updatedAt).toBeDefined();
    });

    it('更新不存在的任务应该返回null', () => {
      const result = todoService.updateTodo(999, { text: '不存在的任务' });
      expect(result).toBeNull();
    });
  });

  describe('deleteTodo', () => {
    it('应该能删除任务', () => {
      const todo = todoService.addTodo('要删除的任务');
      const result = todoService.deleteTodo(todo.id);
      
      expect(result).toBe(true);
      expect(todoService.getAllTodos()).toHaveLength(0);
    });

    it('删除不存在的任务应该返回false', () => {
      const result = todoService.deleteTodo(999);
      expect(result).toBe(false);
    });
  });

  describe('toggleTodo', () => {
    it('应该能切换任务状态', () => {
      const todo = todoService.addTodo('测试任务');
      expect(todo.done).toBe(false);
      
      const toggled = todoService.toggleTodo(todo.id);
      expect(toggled?.done).toBe(true);
      
      const toggledAgain = todoService.toggleTodo(todo.id);
      expect(toggledAgain?.done).toBe(false);
    });
  });

  describe('getFilteredTodos', () => {
    beforeEach(() => {
      todoService.addTodo('高优先级任务', Priority.HIGH, '工作');
      todoService.addTodo('中优先级任务', Priority.MEDIUM, '学习');
      todoService.addTodo('低优先级任务', Priority.LOW, '生活');
    });

    it('应该能按状态过滤', () => {
      const pending = todoService.getFilteredTodos(
        { status: 'pending' },
        { field: 'createdAt', direction: 'desc' }
      );
      expect(pending).toHaveLength(3);
      
      // 完成一个任务
      todoService.toggleTodo(todoService.getAllTodos()[0].id);
      
      const done = todoService.getFilteredTodos(
        { status: 'done' },
        { field: 'createdAt', direction: 'desc' }
      );
      expect(done).toHaveLength(1);
    });

    it('应该能按优先级过滤', () => {
      const highPriority = todoService.getFilteredTodos(
        { priority: Priority.HIGH },
        { field: 'createdAt', direction: 'desc' }
      );
      expect(highPriority).toHaveLength(1);
      expect(highPriority[0].priority).toBe(Priority.HIGH);
    });

    it('应该能按分类过滤', () => {
      const workTasks = todoService.getFilteredTodos(
        { category: '工作' },
        { field: 'createdAt', direction: 'desc' }
      );
      expect(workTasks).toHaveLength(1);
      expect(workTasks[0].category).toBe('工作');
    });
  });

  describe('getStats', () => {
    it('应该能计算正确的统计信息', () => {
      todoService.addTodo('任务1');
      todoService.addTodo('任务2');
      todoService.addTodo('任务3');
      
      // 完成一个任务
      todoService.toggleTodo(todoService.getAllTodos()[0].id);
      
      const stats = todoService.getStats();
      expect(stats.total).toBe(3);
      expect(stats.done).toBe(1);
      expect(stats.pending).toBe(2);
      expect(stats.completionRate).toBe(33);
    });
  });
}); 