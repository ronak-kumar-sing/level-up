import { useCallback } from 'react';
import { Todo, Subtask } from '../types/todo';
import { useTodos } from '../contexts/TodoContext';

export function useTodoOperations() {
  const {
    todos,
    loading,
    error,
    addTodo: contextAddTodo,
    updateTodo: contextUpdateTodo,
    deleteTodo: contextDeleteTodo,
    toggleTodo: contextToggleTodo,
    reorderTodos: contextReorderTodos,
    addSubtask: contextAddSubtask,
    updateSubtask: contextUpdateSubtask,
    deleteSubtask: contextDeleteSubtask,
    toggleSubtask: contextToggleSubtask,
  } = useTodos();

  // Todo operations
  const createTodo = useCallback(
    (title: string, description?: string, priority: 'low' | 'medium' | 'high' = 'medium') => {
      contextAddTodo({
        title,
        description,
        completed: false,
        priority,
        subtasks: [],
        timeAllocated: undefined,
        timeSpent: undefined,
      });
    },
    [contextAddTodo]
  );

  const editTodo = useCallback(
    (id: string, updates: Partial<Pick<Todo, 'title' | 'description' | 'priority' | 'timeAllocated'>>) => {
      contextUpdateTodo(id, updates);
    },
    [contextUpdateTodo]
  );

  const completeTodo = useCallback(
    (id: string) => {
      contextToggleTodo(id);
    },
    [contextToggleTodo]
  );

  const removeTodo = useCallback(
    (id: string) => {
      contextDeleteTodo(id);
    },
    [contextDeleteTodo]
  );

  const reorderTodoList = useCallback(
    (newOrder: Todo[]) => {
      contextReorderTodos(newOrder);
    },
    [contextReorderTodos]
  );

  // Time tracking operations
  const updateTimeSpent = useCallback(
    (id: string, timeSpent: number) => {
      contextUpdateTodo(id, { timeSpent });
    },
    [contextUpdateTodo]
  );

  const updateTimeAllocated = useCallback(
    (id: string, timeAllocated: number) => {
      contextUpdateTodo(id, { timeAllocated });
    },
    [contextUpdateTodo]
  );

  // Subtask operations
  const createSubtask = useCallback(
    (todoId: string, title: string) => {
      contextAddSubtask(todoId, {
        title,
        completed: false,
        parentId: todoId,
      });
    },
    [contextAddSubtask]
  );

  const editSubtask = useCallback(
    (todoId: string, subtaskId: string, title: string) => {
      contextUpdateSubtask(todoId, subtaskId, { title });
    },
    [contextUpdateSubtask]
  );

  const completeSubtask = useCallback(
    (todoId: string, subtaskId: string) => {
      contextToggleSubtask(todoId, subtaskId);
    },
    [contextToggleSubtask]
  );

  const removeSubtask = useCallback(
    (todoId: string, subtaskId: string) => {
      contextDeleteSubtask(todoId, subtaskId);
    },
    [contextDeleteSubtask]
  );

  // Utility functions
  const getTodoById = useCallback(
    (id: string): Todo | undefined => {
      return todos.find(todo => todo.id === id);
    },
    [todos]
  );

  const getTodosByPriority = useCallback(
    (priority: 'low' | 'medium' | 'high'): Todo[] => {
      return todos.filter(todo => todo.priority === priority);
    },
    [todos]
  );

  const getCompletedTodos = useCallback((): Todo[] => {
    return todos.filter(todo => todo.completed);
  }, [todos]);

  const getPendingTodos = useCallback((): Todo[] => {
    return todos.filter(todo => !todo.completed);
  }, [todos]);

  const getTodoProgress = useCallback(
    (id: string): number => {
      const todo = getTodoById(id);
      if (!todo || todo.subtasks.length === 0) {
        return todo?.completed ? 100 : 0;
      }

      const completedSubtasks = todo.subtasks.filter(subtask => subtask.completed).length;
      const totalSubtasks = todo.subtasks.length;
      const subtaskProgress = (completedSubtasks / totalSubtasks) * 100;

      // If main todo is completed, it's 100%
      if (todo.completed) return 100;
      
      // Otherwise, return subtask progress
      return subtaskProgress;
    },
    [getTodoById]
  );

  const getTotalProgress = useCallback((): number => {
    if (todos.length === 0) return 0;
    
    const completedTodos = todos.filter(todo => todo.completed).length;
    return (completedTodos / todos.length) * 100;
  }, [todos]);

  return {
    // State
    todos,
    loading,
    error,
    
    // Todo operations
    createTodo,
    editTodo,
    completeTodo,
    removeTodo,
    reorderTodoList,
    
    // Time tracking
    updateTimeSpent,
    updateTimeAllocated,
    
    // Subtask operations
    createSubtask,
    editSubtask,
    completeSubtask,
    removeSubtask,
    
    // Utility functions
    getTodoById,
    getTodosByPriority,
    getCompletedTodos,
    getPendingTodos,
    getTodoProgress,
    getTotalProgress,
  };
}
