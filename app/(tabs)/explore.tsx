import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { TodoProvider } from '../../src/contexts/TodoContext';
import { useTodoOperations } from '../../src/hooks/useTodos';
import { Card, CardContent, CardHeader } from '../../src/components/ui/Card';

function StatsContent() {
  const {
    todos,
    loading,
    getTotalProgress,
    getCompletedTodos,
    getPendingTodos,
    getTodosByPriority,
  } = useTodoOperations();

  const stats = {
    total: todos.length,
    completed: getCompletedTodos().length,
    pending: getPendingTodos().length,
    totalProgress: getTotalProgress(),
    highPriority: getTodosByPriority('high').length,
    mediumPriority: getTodosByPriority('medium').length,
    lowPriority: getTodosByPriority('low').length,
  };

  const totalTimeSpent = todos.reduce((total, todo) => total + (todo.timeSpent || 0), 0);
  const totalTimeAllocated = todos.reduce((total, todo) => total + (todo.timeAllocated || 0), 0);

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text className="text-gray-500">Loading stats...</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={false}>
      <Card className="mb-4">
        <CardHeader>
          <Text className="text-xl font-bold text-primary">Todo Statistics 📊</Text>
        </CardHeader>
        <CardContent>
          <View className="space-y-3">
            <View className="flex-row justify-between">
              <Text className="text-gray-600">Total Todos:</Text>
              <Text className="font-semibold">{stats.total}</Text>
            </View>
            
            <View className="flex-row justify-between">
              <Text className="text-gray-600">Completed:</Text>
              <Text className="font-semibold text-success">{stats.completed}</Text>
            </View>
            
            <View className="flex-row justify-between">
              <Text className="text-gray-600">Pending:</Text>
              <Text className="font-semibold text-warning">{stats.pending}</Text>
            </View>
            
            <View className="flex-row justify-between">
              <Text className="text-gray-600">Overall Progress:</Text>
              <Text className="font-semibold">{stats.totalProgress.toFixed(1)}%</Text>
            </View>
          </View>

          <View className="mt-3 h-3 bg-gray-200 rounded-full overflow-hidden">
            <View 
              className="h-full bg-success rounded-full"
              style={{ width: `${stats.totalProgress}%` }}
            />
          </View>
        </CardContent>
      </Card>

      <Card className="mb-4">
        <CardHeader>
          <Text className="text-lg font-semibold">Priority Breakdown</Text>
        </CardHeader>
        <CardContent>
          <View className="space-y-2">
            <View className="flex-row justify-between items-center">
              <View className="flex-row items-center">
                <View className="w-3 h-3 bg-danger rounded-full mr-2" />
                <Text className="text-gray-600">High Priority:</Text>
              </View>
              <Text className="font-semibold">{stats.highPriority}</Text>
            </View>
            
            <View className="flex-row justify-between items-center">
              <View className="flex-row items-center">
                <View className="w-3 h-3 bg-warning rounded-full mr-2" />
                <Text className="text-gray-600">Medium Priority:</Text>
              </View>
              <Text className="font-semibold">{stats.mediumPriority}</Text>
            </View>
            
            <View className="flex-row justify-between items-center">
              <View className="flex-row items-center">
                <View className="w-3 h-3 bg-success rounded-full mr-2" />
                <Text className="text-gray-600">Low Priority:</Text>
              </View>
              <Text className="font-semibold">{stats.lowPriority}</Text>
            </View>
          </View>
        </CardContent>
      </Card>

      <Card className="mb-4">
        <CardHeader>
          <Text className="text-lg font-semibold">Time Tracking</Text>
        </CardHeader>
        <CardContent>
          <View className="space-y-2">
            <View className="flex-row justify-between">
              <Text className="text-gray-600">Total Time Spent:</Text>
              <Text className="font-semibold">{totalTimeSpent} minutes</Text>
            </View>
            
            <View className="flex-row justify-between">
              <Text className="text-gray-600">Total Time Allocated:</Text>
              <Text className="font-semibold">{totalTimeAllocated} minutes</Text>
            </View>
            
            {totalTimeAllocated > 0 && (
              <View className="flex-row justify-between">
                <Text className="text-gray-600">Time Efficiency:</Text>
                <Text className="font-semibold">
                  {((totalTimeSpent / totalTimeAllocated) * 100).toFixed(1)}%
                </Text>
              </View>
            )}
          </View>
        </CardContent>
      </Card>

      <Card className="mb-4">
        <CardHeader>
          <Text className="text-lg font-semibold">App Information</Text>
        </CardHeader>
        <CardContent>
          <Text className="text-gray-600 mb-2">
            Level Up Todo App - Phase 2 Complete! 🎉
          </Text>
          <Text className="text-sm text-gray-500 mb-4">
            You now have a fully functional todo management system with:
          </Text>
          
          <View className="space-y-1 mb-4">
            <Text className="text-sm">✅ Create, edit, delete todos</Text>
            <Text className="text-sm">✅ Subtask management</Text>
            <Text className="text-sm">✅ Time tracking</Text>
            <Text className="text-sm">✅ Drag & drop reordering</Text>
            <Text className="text-sm">✅ Priority levels</Text>
            <Text className="text-sm">✅ Progress tracking</Text>
            <Text className="text-sm">✅ Local data persistence</Text>
          </View>
          
          <Text className="text-sm text-gray-500">
            Next: Phase 3 will add the streak calendar! 📅
          </Text>
        </CardContent>
      </Card>
    </ScrollView>
  );
}

export default function ExploreScreen() {
  return (
    <TodoProvider>
      <StatsContent />
    </TodoProvider>
  );
}
