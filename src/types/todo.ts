export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  timeAllocated?: number; // minutes
  timeSpent?: number; // minutes
  subtasks: Subtask[];
  createdAt: Date;
  updatedAt: Date;
  priority: 'low' | 'medium' | 'high';
}

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
  parentId: string;
}
