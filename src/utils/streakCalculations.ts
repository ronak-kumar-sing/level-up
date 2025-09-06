import { Todo } from '../types/todo';
import { DayCompletion } from '../types/streak';
import { isSameDay, startOfDay } from './dateHelpers';

export const calculateDayCompletion = (todos: Todo[], date: Date): DayCompletion => {
  const dayStart = startOfDay(date);
  
  // Get todos created before or on this date
  const todosForDate = todos.filter(todo => 
    new Date(todo.createdAt) <= dayStart || isSameDay(new Date(todo.createdAt), date)
  );
  
  if (todosForDate.length === 0) {
    return {
      date,
      completionRate: 0,
      totalTodos: 0,
      completedTodos: 0,
    };
  }
  
  const completedTodos = todosForDate.filter(todo => todo.completed).length;
  const completionRate = completedTodos / todosForDate.length;
  
  return {
    date,
    completionRate,
    totalTodos: todosForDate.length,
    completedTodos,
  };
};

export const calculateStreak = (completionData: DayCompletion[]): number => {
  if (completionData.length === 0) return 0;
  
  // Sort by date (most recent first)
  const sortedData = [...completionData].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  
  let currentStreak = 0;
  
  for (const day of sortedData) {
    // Consider a day "complete" if completion rate is 100%
    if (day.completionRate === 1.0 && day.totalTodos > 0) {
      currentStreak++;
    } else {
      break; // Streak is broken
    }
  }
  
  return currentStreak;
};

export const calculateLongestStreak = (completionData: DayCompletion[]): number => {
  if (completionData.length === 0) return 0;
  
  // Sort by date (oldest first)
  const sortedData = [...completionData].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  
  let longestStreak = 0;
  let currentStreak = 0;
  
  for (const day of sortedData) {
    if (day.completionRate === 1.0 && day.totalTodos > 0) {
      currentStreak++;
      longestStreak = Math.max(longestStreak, currentStreak);
    } else {
      currentStreak = 0;
    }
  }
  
  return longestStreak;
};

export const getCompletedDates = (completionData: DayCompletion[]): Date[] => {
  return completionData
    .filter(day => day.completionRate === 1.0 && day.totalTodos > 0)
    .map(day => new Date(day.date));
};

export const getPartialDates = (completionData: DayCompletion[]): Date[] => {
  return completionData
    .filter(day => day.completionRate > 0 && day.completionRate < 1.0 && day.totalTodos > 0)
    .map(day => new Date(day.date));
};

export const getTodosForDate = (todos: Todo[], date: Date): Todo[] => {
  return todos.filter(todo => 
    isSameDay(new Date(todo.createdAt), date)
  );
};

export const getWeeklyProgress = (completionData: DayCompletion[]): number => {
  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
  
  const weekData = completionData.filter(day => 
    new Date(day.date) >= oneWeekAgo
  );
  
  if (weekData.length === 0) return 0;
  
  const totalCompletion = weekData.reduce((sum, day) => sum + day.completionRate, 0);
  return totalCompletion / weekData.length;
};

export const getMonthlyProgress = (completionData: DayCompletion[]): number => {
  const oneMonthAgo = new Date();
  oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
  
  const monthData = completionData.filter(day => 
    new Date(day.date) >= oneMonthAgo
  );
  
  if (monthData.length === 0) return 0;
  
  const totalCompletion = monthData.reduce((sum, day) => sum + day.completionRate, 0);
  return totalCompletion / monthData.length;
};
