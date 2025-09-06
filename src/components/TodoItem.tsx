import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Todo } from '../types/todo';
import { Button } from './ui/Button';
import { Card, CardContent } from './ui/Card';
import SubtaskList from './SubtaskList';
import TimeTracker from './TimeTracker';
import { colors, commonStyles } from '../styles';

interface TodoItemProps {
  todo: Todo;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Todo>) => void;
  onAddSubtask: (todoId: string, title: string) => void;
  onUpdateSubtask: (todoId: string, subtaskId: string, title: string) => void;
  onDeleteSubtask: (todoId: string, subtaskId: string) => void;
  onToggleSubtask: (todoId: string, subtaskId: string) => void;
  onUpdateTime: (id: string, timeSpent: number) => void;
}

const getPriorityColor = (priority: 'low' | 'medium' | 'high') => {
  switch (priority) {
    case 'high':
      return colors.danger;
    case 'medium':
      return colors.warning;
    case 'low':
      return colors.success;
    default:
      return colors.gray;
  }
};

function TodoItem({
  todo,
  onToggleComplete,
  onDelete,
  onUpdate,
  onAddSubtask,
  onUpdateSubtask,
  onDeleteSubtask,
  onToggleSubtask,
  onUpdateTime,
}: TodoItemProps) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <Card style={[commonStyles.mb8, { borderLeftWidth: 4, borderLeftColor: getPriorityColor(todo.priority) }]}>
      <CardContent>
        <View style={[commonStyles.row, commonStyles.spaceBetween]}>
          <View style={commonStyles.flex1}>
            <TouchableOpacity onPress={() => onToggleComplete(todo.id)}>
              <Text 
                style={[
                  commonStyles.text,
                  { fontWeight: '500' },
                  todo.completed ? styles.completedText : styles.activeText,
                  todo.completed && styles.strikethrough
                ]}
              >
                {todo.title}
              </Text>
              {todo.description && (
                <Text style={[commonStyles.textSecondary, commonStyles.mt8]}>
                  {todo.description}
                </Text>
              )}
            </TouchableOpacity>
          </View>
          
          <View style={[commonStyles.row, { gap: 8, marginLeft: 8 }]}>
            <Button
              size="sm"
              variant="outline"
              onPress={() => setShowDetails(!showDetails)}
            >
              {showDetails ? '−' : '+'}
            </Button>
            
            <Button
              size="sm"
              variant={todo.completed ? 'secondary' : 'primary'}
              onPress={() => onToggleComplete(todo.id)}
            >
              {todo.completed ? '↶' : '✓'}
            </Button>
            
            <Button
              size="sm"
              variant="danger"
              onPress={() => onDelete(todo.id)}
            >
              ✕
            </Button>
          </View>
        </View>

        <View style={[commonStyles.row, commonStyles.mt8]}>
          <Text style={commonStyles.textSecondary}>
            Priority: {todo.priority}
          </Text>
          {todo.completed && (
            <Text style={[styles.completedBadge, { marginLeft: 16 }]}>
              ✓ Completed
            </Text>
          )}
          {todo.subtasks.length > 0 && (
            <Text style={[commonStyles.textSecondary, { marginLeft: 16 }]}>
              Subtasks: {todo.subtasks.filter(s => s.completed).length}/{todo.subtasks.length}
            </Text>
          )}
        </View>

        {/* Expanded Details */}
        {showDetails && (
          <View style={commonStyles.mt16}>
            <SubtaskList
              subtasks={todo.subtasks}
              onAddSubtask={(title) => onAddSubtask(todo.id, title)}
              onUpdateSubtask={(subtaskId, title) => onUpdateSubtask(todo.id, subtaskId, title)}
              onDeleteSubtask={(subtaskId) => onDeleteSubtask(todo.id, subtaskId)}
              onToggleSubtask={(subtaskId) => onToggleSubtask(todo.id, subtaskId)}
            />
            
            <TimeTracker
              todo={todo}
              onUpdateTime={(timeSpent) => onUpdateTime(todo.id, timeSpent)}
              onUpdateAllocated={(timeAllocated) => onUpdate(todo.id, { timeAllocated })}
            />
          </View>
        )}
      </CardContent>
    </Card>
  );
}

const styles = StyleSheet.create({
  completedText: {
    color: colors.textSecondary,
  },
  activeText: {
    color: colors.text,
  },
  strikethrough: {
    textDecorationLine: 'line-through',
  },
  completedBadge: {
    fontSize: 12,
    color: colors.success,
  },
});

export default TodoItem;
