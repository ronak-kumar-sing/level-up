import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { Subtask } from '../types/todo';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { colors, commonStyles } from '../styles';

interface SubtaskListProps {
  subtasks: Subtask[];
  onAddSubtask: (title: string) => void;
  onUpdateSubtask: (subtaskId: string, title: string) => void;
  onDeleteSubtask: (subtaskId: string) => void;
  onToggleSubtask: (subtaskId: string) => void;
}

interface SubtaskItemProps {
  subtask: Subtask;
  onUpdate: (title: string) => void;
  onDelete: () => void;
  onToggle: () => void;
}

function SubtaskItem({ subtask, onUpdate, onDelete, onToggle }: SubtaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(subtask.title);

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(editTitle.trim());
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(subtask.title);
    setIsEditing(false);
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Subtask',
      'Are you sure you want to delete this subtask?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: onDelete },
      ]
    );
  };

  if (isEditing) {
    return (
      <View style={[commonStyles.row, commonStyles.mb8, styles.subtaskItem]}>
        <Input
          value={editTitle}
          onChangeText={setEditTitle}
          placeholder="Subtask title"
          style={commonStyles.flex1}
          autoFocus
        />
        <View style={[commonStyles.row, { gap: 8, marginLeft: 8 }]}>
          <Button size="sm" variant="primary" onPress={handleSave}>
            ✓
          </Button>
          <Button size="sm" variant="secondary" onPress={handleCancel}>
            ✕
          </Button>
        </View>
      </View>
    );
  }

  return (
    <View style={[commonStyles.row, commonStyles.mb8, styles.subtaskItem]}>
      <TouchableOpacity onPress={onToggle} style={[commonStyles.row, commonStyles.flex1]}>
        <View style={[styles.checkbox, subtask.completed && styles.checkboxCompleted]}>
          {subtask.completed && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <Text 
          style={[
            commonStyles.text,
            { marginLeft: 8 },
            subtask.completed && styles.completedText
          ]}
        >
          {subtask.title}
        </Text>
      </TouchableOpacity>
      
      <View style={[commonStyles.row, { gap: 8, marginLeft: 8 }]}>
        <Button size="sm" variant="outline" onPress={() => setIsEditing(true)}>
          ✎
        </Button>
        <Button size="sm" variant="danger" onPress={handleDelete}>
          ✕
        </Button>
      </View>
    </View>
  );
}

export default function SubtaskList({
  subtasks,
  onAddSubtask,
  onUpdateSubtask,
  onDeleteSubtask,
  onToggleSubtask,
}: SubtaskListProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  const handleAddSubtask = () => {
    if (newTitle.trim()) {
      onAddSubtask(newTitle.trim());
      setNewTitle('');
      setShowAddForm(false);
    }
  };

  return (
    <View style={styles.container}>
      {subtasks.length > 0 && (
        <View>
          <Text style={[commonStyles.textSecondary, commonStyles.mb8]}>
            Subtasks ({subtasks.filter(s => s.completed).length}/{subtasks.length})
          </Text>
          {subtasks.map((subtask) => (
            <SubtaskItem
              key={subtask.id}
              subtask={subtask}
              onUpdate={(title) => onUpdateSubtask(subtask.id, title)}
              onDelete={() => onDeleteSubtask(subtask.id)}
              onToggle={() => onToggleSubtask(subtask.id)}
            />
          ))}
        </View>
      )}

      {showAddForm ? (
        <View style={[commonStyles.row, commonStyles.mb8]}>
          <Input
            value={newTitle}
            onChangeText={setNewTitle}
            placeholder="Add a subtask..."
            style={commonStyles.flex1}
            autoFocus
          />
          <View style={[commonStyles.row, { gap: 8, marginLeft: 8 }]}>
            <Button size="sm" variant="primary" onPress={handleAddSubtask}>
              Add
            </Button>
            <Button size="sm" variant="secondary" onPress={() => setShowAddForm(false)}>
              Cancel
            </Button>
          </View>
        </View>
      ) : (
        <Button 
          size="sm" 
          variant="outline" 
          onPress={() => setShowAddForm(true)}
        >
          + Add Subtask
        </Button>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 12,
  },
  subtaskItem: {
    padding: 8,
    backgroundColor: colors.surface,
    borderRadius: 6,
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxCompleted: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },
  checkmark: {
    color: colors.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: colors.textSecondary,
  },
});
