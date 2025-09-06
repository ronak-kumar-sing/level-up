import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Todo, Subtask } from '../types/todo';
import { saveTodos, loadTodos } from '../utils/storage';

// Action types
type TodoAction =
  | { type: 'SET_TODOS'; payload: Todo[] }
  | { type: 'ADD_TODO'; payload: Todo }
  | { type: 'UPDATE_TODO'; payload: { id: string; updates: Partial<Todo> } }
  | { type: 'DELETE_TODO'; payload: string }
  | { type: 'TOGGLE_TODO'; payload: string }
  | { type: 'REORDER_TODOS'; payload: Todo[] }
  | { type: 'ADD_SUBTASK'; payload: { todoId: string; subtask: Subtask } }
  | { type: 'UPDATE_SUBTASK'; payload: { todoId: string; subtaskId: string; updates: Partial<Subtask> } }
  | { type: 'DELETE_SUBTASK'; payload: { todoId: string; subtaskId: string } }
  | { type: 'TOGGLE_SUBTASK'; payload: { todoId: string; subtaskId: string } };

// State interface
interface TodoState {
  todos: Todo[];
  loading: boolean;
  error: string | null;
}

// Context interface
interface TodoContextType extends TodoState {
  addTodo: (todo: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTodo: (id: string, updates: Partial<Todo>) => void;
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
  reorderTodos: (todos: Todo[]) => void;
  addSubtask: (todoId: string, subtask: Omit<Subtask, 'id'>) => void;
  updateSubtask: (todoId: string, subtaskId: string, updates: Partial<Subtask>) => void;
  deleteSubtask: (todoId: string, subtaskId: string) => void;
  toggleSubtask: (todoId: string, subtaskId: string) => void;
}

// Initial state
const initialState: TodoState = {
  todos: [],
  loading: true,
  error: null,
};

// Reducer
function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case 'SET_TODOS':
      return {
        ...state,
        todos: action.payload,
        loading: false,
        error: null,
      };

    case 'ADD_TODO':
      return {
        ...state,
        todos: [...state.todos, action.payload],
      };

    case 'UPDATE_TODO':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload.id
            ? { ...todo, ...action.payload.updates, updatedAt: new Date() }
            : todo
        ),
      };

    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload),
      };

    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed, updatedAt: new Date() }
            : todo
        ),
      };

    case 'REORDER_TODOS':
      return {
        ...state,
        todos: action.payload,
      };

    case 'ADD_SUBTASK':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload.todoId
            ? {
                ...todo,
                subtasks: [...todo.subtasks, action.payload.subtask],
                updatedAt: new Date(),
              }
            : todo
        ),
      };

    case 'UPDATE_SUBTASK':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload.todoId
            ? {
                ...todo,
                subtasks: todo.subtasks.map(subtask =>
                  subtask.id === action.payload.subtaskId
                    ? { ...subtask, ...action.payload.updates }
                    : subtask
                ),
                updatedAt: new Date(),
              }
            : todo
        ),
      };

    case 'DELETE_SUBTASK':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload.todoId
            ? {
                ...todo,
                subtasks: todo.subtasks.filter(
                  subtask => subtask.id !== action.payload.subtaskId
                ),
                updatedAt: new Date(),
              }
            : todo
        ),
      };

    case 'TOGGLE_SUBTASK':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload.todoId
            ? {
                ...todo,
                subtasks: todo.subtasks.map(subtask =>
                  subtask.id === action.payload.subtaskId
                    ? { ...subtask, completed: !subtask.completed }
                    : subtask
                ),
                updatedAt: new Date(),
              }
            : todo
        ),
      };

    default:
      return state;
  }
}

// Generate unique ID
const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);

// Create context
const TodoContext = createContext<TodoContextType | null>(null);

// Provider component
interface TodoProviderProps {
  children: ReactNode;
}

export function TodoProvider({ children }: TodoProviderProps) {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  // Load todos on mount
  useEffect(() => {
    const loadInitialTodos = async () => {
      try {
        const todos = await loadTodos();
        // Convert date strings back to Date objects
        const todosWithDates = todos.map(todo => ({
          ...todo,
          createdAt: new Date(todo.createdAt),
          updatedAt: new Date(todo.updatedAt),
        }));
        dispatch({ type: 'SET_TODOS', payload: todosWithDates });
      } catch (error) {
        console.error('Failed to load todos:', error);
        dispatch({ type: 'SET_TODOS', payload: [] });
      }
    };

    loadInitialTodos();
  }, []);

  // Save todos whenever they change
  useEffect(() => {
    if (!state.loading) {
      saveTodos(state.todos);
    }
  }, [state.todos, state.loading]);

  // Action creators
  const addTodo = (todoData: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date();
    const newTodo: Todo = {
      ...todoData,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    };
    dispatch({ type: 'ADD_TODO', payload: newTodo });
  };

  const updateTodo = (id: string, updates: Partial<Todo>) => {
    dispatch({ type: 'UPDATE_TODO', payload: { id, updates } });
  };

  const deleteTodo = (id: string) => {
    dispatch({ type: 'DELETE_TODO', payload: id });
  };

  const toggleTodo = (id: string) => {
    dispatch({ type: 'TOGGLE_TODO', payload: id });
  };

  const reorderTodos = (todos: Todo[]) => {
    dispatch({ type: 'REORDER_TODOS', payload: todos });
  };

  const addSubtask = (todoId: string, subtaskData: Omit<Subtask, 'id'>) => {
    const subtask: Subtask = {
      ...subtaskData,
      id: generateId(),
    };
    dispatch({ type: 'ADD_SUBTASK', payload: { todoId, subtask } });
  };

  const updateSubtask = (todoId: string, subtaskId: string, updates: Partial<Subtask>) => {
    dispatch({ type: 'UPDATE_SUBTASK', payload: { todoId, subtaskId, updates } });
  };

  const deleteSubtask = (todoId: string, subtaskId: string) => {
    dispatch({ type: 'DELETE_SUBTASK', payload: { todoId, subtaskId } });
  };

  const toggleSubtask = (todoId: string, subtaskId: string) => {
    dispatch({ type: 'TOGGLE_SUBTASK', payload: { todoId, subtaskId } });
  };

  const value: TodoContextType = {
    ...state,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    reorderTodos,
    addSubtask,
    updateSubtask,
    deleteSubtask,
    toggleSubtask,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}

// Hook to use the context
export function useTodos() {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodos must be used within a TodoProvider');
  }
  return context;
}
