import AsyncStorage from '@react-native-async-storage/async-storage';
import { StreakData } from '../types/streak';
import { Todo } from '../types/todo';

const TODOS_KEY = '@level_up_todos';
const STREAK_KEY = '@level_up_streak';

export const saveTodos = async (todos: Todo[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(TODOS_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('Error saving todos:', error);
  }
};

export const loadTodos = async (): Promise<Todo[]> => {
  try {
    const todosJson = await AsyncStorage.getItem(TODOS_KEY);
    if (todosJson) {
      return JSON.parse(todosJson);
    }
    return [];
  } catch (error) {
    console.error('Error loading todos:', error);
    return [];
  }
};

export const saveStreakData = async (streakData: StreakData): Promise<void> => {
  try {
    await AsyncStorage.setItem(STREAK_KEY, JSON.stringify(streakData));
  } catch (error) {
    console.error('Error saving streak data:', error);
  }
};

export const loadStreakData = async (): Promise<StreakData | null> => {
  try {
    const streakJson = await AsyncStorage.getItem(STREAK_KEY);
    if (streakJson) {
      return JSON.parse(streakJson);
    }
    return null;
  } catch (error) {
    console.error('Error loading streak data:', error);
    return null;
  }
};
