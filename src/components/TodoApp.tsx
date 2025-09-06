import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTodoOperations } from '../hooks/useTodos';
import TodoList from './TodoList';
import { colors, commonStyles } from '../styles';

export default function TodoApp() {
  const {
    todos,
    loading,
    error,
    createTodo,
    editTodo,
    completeTodo,
    removeTodo,
    reorderTodoList,
    createSubtask,
    editSubtask,
    completeSubtask,
    removeSubtask,
    updateTimeSpent,
    getTotalProgress,
  } = useTodoOperations();

  const handleRefresh = () => {
    // Refresh logic could be implemented here if needed
    console.log('Refreshing todos...');
  };

  if (error) {
    return (
      <View style={[commonStyles.flex1, commonStyles.center, commonStyles.p16]}>
        <Text style={[styles.errorText, { textAlign: 'center' }, commonStyles.mb16]}>
          Error: {error}
        </Text>
        <Text style={[commonStyles.textSecondary, { textAlign: 'center' }]}>
          Please try refreshing the app.
        </Text>
      </View>
    );
  }

  return (
    <View style={[commonStyles.flex1, { backgroundColor: colors.background }]}>
      <View style={commonStyles.p16}>
        <TodoList
          todos={todos}
          onReorder={reorderTodoList}
          onToggleComplete={completeTodo}
          onDelete={removeTodo}
          onUpdate={editTodo}
          onAddTodo={createTodo}
          onAddSubtask={createSubtask}
          onUpdateSubtask={editSubtask}
          onDeleteSubtask={removeSubtask}
          onToggleSubtask={completeSubtask}
          onUpdateTime={updateTimeSpent}
          loading={loading}
          onRefresh={handleRefresh}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  errorText: {
    color: colors.danger,
  },
});
