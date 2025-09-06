export interface DayCompletion {
  date: Date;
  completionRate: number; // 0 to 1
  totalTodos: number;
  completedTodos: number;
}

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  completedDates: Date[];
  partialDates: Date[];
}
