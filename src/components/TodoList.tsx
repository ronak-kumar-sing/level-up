import React, { useState } from 'react';
import { View, Text, FlatList, RefreshControl, StyleSheet, TouchableOpacity } from 'react-native';
import { Todo } from '../types/todo';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Card, CardContent, CardHeader } from './ui/Card';
import TodoItem from './TodoItem';
import { colors, commonStyles } from '../styles';

interface TodoListProps {
  todos: Todo[];
  onReorder: (data: Todo[]) => void;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Todo>) => void;
  onAddTodo: (title: string, description?: string, priority?: 'low' | 'medium' | 'high') => void;
  onAddSubtask: (todoId: string, title: string) => void;
  onUpdateSubtask: (todoId: string, subtaskId: string, title: string) => void;
  onDeleteSubtask: (todoId: string, subtaskId: string) => void;
  onToggleSubtask: (todoId: string, subtaskId: string) => void;
  onUpdateTime: (id: string, timeSpent: number) => void;
  loading?: boolean;
  onRefresh?: () => void;
}

export default function TodoList({
  todos,
  onToggleComplete,
  onDelete,
  onUpdate,
  onAddTodo,
  onAddSubtask,
  onUpdateSubtask,
  onDeleteSubtask,
  onToggleSubtask,
  onUpdateTime,
  loading = false,
  onRefresh,
}: TodoListProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newPriority, setNewPriority] = useState<'low' | 'medium' | 'high'>('medium');

  const handleAddTodo = () => {
    if (newTitle.trim()) {
      onAddTodo(newTitle.trim(), newDescription.trim() || undefined, newPriority);
      setNewTitle('');
      setNewDescription('');
      setNewPriority('medium');
      setShowAddForm(false);
    }
  };

  const renderTodo = ({ item }: { item: Todo }) => (
    <TodoItem
      todo={item}
      onToggleComplete={onToggleComplete}
      onDelete={onDelete}
      onUpdate={onUpdate}
      onAddSubtask={onAddSubtask}
      onUpdateSubtask={onUpdateSubtask}
      onDeleteSubtask={onDeleteSubtask}
      onToggleSubtask={onToggleSubtask}
      onUpdateTime={onUpdateTime}
    />
  );

  const renderAddForm = () => (
    <Card style={commonStyles.mb16}>
      <CardHeader>
        <Text style={[commonStyles.subtitle]}>Add New Todo</Text>
      </CardHeader>
      <CardContent>
        <Input
          placeholder="Todo title"
          value={newTitle}
          onChangeText={setNewTitle}
          style={commonStyles.mb16}
        />
        
        <Input
          placeholder="Description (optional)"
          value={newDescription}
          onChangeText={setNewDescription}
          multiline
          numberOfLines={3}
          style={commonStyles.mb16}
        />

        <View style={commonStyles.mb16}>
          <Text style={[commonStyles.textSecondary, commonStyles.mb8]}>Priority:</Text>
          <View style={styles.priorityContainer}>
            {['low', 'medium', 'high'].map((priority) => (
              <TouchableOpacity
                key={priority}
                style={[
                  styles.priorityButton,
                  newPriority === priority && styles.priorityButtonActive
                ]}
                onPress={() => setNewPriority(priority as 'low' | 'medium' | 'high')}
              >
                <Text style={[
                  styles.priorityText,
                  newPriority === priority && styles.priorityTextActive
                ]}>
                  {priority}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.buttonRow}>
          <Button variant="outline" onPress={() => setShowAddForm(false)}>
            Cancel
          </Button>
          <Button onPress={handleAddTodo}>
            Add Todo
          </Button>
        </View>
      </CardContent>
    </Card>
  );

  return (
    <View style={commonStyles.flex1}>
      {/* Header with Add Button */}
      <Card style={commonStyles.mb16}>
        <CardContent>
          <View style={[commonStyles.row, commonStyles.spaceBetween]}>
            <Text style={commonStyles.title}>Todo List ({todos.length})</Text>
            {!showAddForm && (
              <Button size="sm" onPress={() => setShowAddForm(true)}>
                + Add
              </Button>
            )}
          </View>
        </CardContent>
      </Card>

      {/* Add Form */}
      {showAddForm && renderAddForm()}

      {/* Todo List */}
      <FlatList
        data={todos}
        renderItem={renderTodo}
        keyExtractor={(item) => item.id}
        refreshControl={
          onRefresh ? (
            <RefreshControl refreshing={loading} onRefresh={onRefresh} />
          ) : undefined
        }
        contentContainerStyle={styles.listContainer}
      />

      {todos.length === 0 && (
        <View style={[commonStyles.center, commonStyles.flex1]}>
          <Text style={commonStyles.textSecondary}>No todos yet. Add one to get started!</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  priorityContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  priorityButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  priorityButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  priorityText: {
    color: colors.text,
    textTransform: 'capitalize',
  },
  priorityTextActive: {
    color: colors.white,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  listContainer: {
    paddingBottom: 20,
  },
});
