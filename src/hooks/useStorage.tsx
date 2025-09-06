import { useState, useCallback } from 'react';
import { saveTodos, loadTodos } from '../utils/storage';
import { Todo } from '../types/todo';

export function useStorage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const saveData = useCallback(async (todos: Todo[]): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    
    try {
      await saveTodos(todos);
      setIsLoading(false);
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to save data';
      setError(errorMessage);
      setIsLoading(false);
      return false;
    }
  }, []);

  const loadData = useCallback(async (): Promise<Todo[]> => {
    setIsLoading(true);
    setError(null);
    
    try {
      const todos = await loadTodos();
      setIsLoading(false);
      return todos;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load data';
      setError(errorMessage);
      setIsLoading(false);
      return [];
    }
  }, []);

  const clearData = useCallback(async (): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    
    try {
      await saveTodos([]);
      setIsLoading(false);
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to clear data';
      setError(errorMessage);
      setIsLoading(false);
      return false;
    }
  }, []);

  const exportData = useCallback(async (): Promise<string | null> => {
    setIsLoading(true);
    setError(null);
    
    try {
      const todos = await loadTodos();
      const dataString = JSON.stringify(todos, null, 2);
      setIsLoading(false);
      return dataString;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to export data';
      setError(errorMessage);
      setIsLoading(false);
      return null;
    }
  }, []);

  const importData = useCallback(async (dataString: string): Promise<boolean> => {
    setIsLoading(true);
    setError(null);
    
    try {
      const todos = JSON.parse(dataString) as Todo[];
      
      // Validate the data structure
      if (!Array.isArray(todos)) {
        throw new Error('Invalid data format');
      }
      
      // Convert date strings back to Date objects
      const todosWithDates = todos.map(todo => ({
        ...todo,
        createdAt: new Date(todo.createdAt),
        updatedAt: new Date(todo.updatedAt),
      }));
      
      await saveTodos(todosWithDates);
      setIsLoading(false);
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to import data';
      setError(errorMessage);
      setIsLoading(false);
      return false;
    }
  }, []);

  return {
    isLoading,
    error,
    saveData,
    loadData,
    clearData,
    exportData,
    importData,
  };
}
