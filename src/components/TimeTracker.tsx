import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Alert, StyleSheet } from 'react-native';
import { Todo } from '../types/todo';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { colors, commonStyles } from '../styles';

interface TimeTrackerProps {
  todo: Todo;
  onUpdateTime: (timeSpent: number) => void;
  onUpdateAllocated: (timeAllocated: number) => void;
}

export default function TimeTracker({ todo, onUpdateTime, onUpdateAllocated }: TimeTrackerProps) {
  const [isTracking, setIsTracking] = useState(false);
  const [currentSession, setCurrentSession] = useState(0); // seconds
  const [allocatedInput, setAllocatedInput] = useState(
    todo.timeAllocated ? todo.timeAllocated.toString() : ''
  );
  const intervalRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  const formatTime = (totalSeconds: number): string => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (hours > 0) {
      return `${hours}h ${minutes}m ${seconds}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${seconds}s`;
    } else {
      return `${seconds}s`;
    }
  };

  const formatMinutes = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    
    if (hours > 0) {
      return `${hours}h ${remainingMinutes}m`;
    } else {
      return `${remainingMinutes}m`;
    }
  };

  const startTracking = () => {
    setIsTracking(true);
    startTimeRef.current = Date.now();
    
    intervalRef.current = window.setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
      setCurrentSession(elapsed);
    }, 1000);
  };

  const stopTracking = () => {
    setIsTracking(false);
    
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (currentSession > 0) {
      const minutesToAdd = Math.ceil(currentSession / 60);
      const newTimeSpent = (todo.timeSpent || 0) + minutesToAdd;
      onUpdateTime(newTimeSpent);
      setCurrentSession(0);
    }
  };

  const resetSession = () => {
    setCurrentSession(0);
    if (isTracking) {
      startTimeRef.current = Date.now();
    }
  };

  const handleSaveAllocated = () => {
    const minutes = parseInt(allocatedInput, 10);
    if (!isNaN(minutes) && minutes > 0) {
      onUpdateAllocated(minutes);
      Alert.alert('Success', `Time allocation set to ${formatMinutes(minutes)}`);
    } else {
      Alert.alert('Invalid Input', 'Please enter a valid number of minutes');
    }
  };

  const clearTimeSpent = () => {
    Alert.alert(
      'Clear Time Spent',
      'Are you sure you want to reset the time spent on this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: () => onUpdateTime(0) },
      ]
    );
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const totalTimeSpent = (todo.timeSpent || 0) * 60 + currentSession;
  const allocatedSeconds = (todo.timeAllocated || 0) * 60;
  const isOverTime = allocatedSeconds > 0 && totalTimeSpent > allocatedSeconds;

  return (
    <View style={styles.container}>
      <Text style={[commonStyles.textSecondary, commonStyles.mb8]}>Time Tracking</Text>
      
      {/* Time Display */}
      <View style={[commonStyles.row, commonStyles.spaceBetween, commonStyles.mb8]}>
        <View>
          <Text style={commonStyles.text}>Time Spent</Text>
          <Text style={[
            styles.timeText,
            isOverTime && styles.overTimeText
          ]}>
            {formatTime(totalTimeSpent)}
          </Text>
        </View>
        
        {todo.timeAllocated && (
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={commonStyles.textSecondary}>Allocated</Text>
            <Text style={styles.timeText}>
              {formatMinutes(todo.timeAllocated)}
            </Text>
          </View>
        )}
      </View>

      {/* Progress Bar */}
      {todo.timeAllocated && (
        <View style={styles.progressContainer}>
          <View style={[
            styles.progressBar,
            { 
              width: `${Math.min((totalTimeSpent / allocatedSeconds) * 100, 100)}%`,
              backgroundColor: isOverTime ? colors.danger : colors.success
            }
          ]} />
        </View>
      )}

      {/* Current Session */}
      {currentSession > 0 && (
        <Text style={[commonStyles.textSecondary, commonStyles.mb8]}>
          Current session: {formatTime(currentSession)}
        </Text>
      )}

      {/* Tracking Controls */}
      <View style={[commonStyles.row, { gap: 8 }, commonStyles.mb16]}>
        {!isTracking ? (
          <Button variant="primary" onPress={startTracking}>
            ▶ Start Timer
          </Button>
        ) : (
          <Button variant="warning" onPress={stopTracking}>
            ⏸ Stop Timer
          </Button>
        )}
        
        {currentSession > 0 && (
          <Button variant="secondary" onPress={resetSession}>
            ↻ Reset
          </Button>
        )}
        
        {todo.timeSpent && todo.timeSpent > 0 && (
          <Button variant="outline" onPress={clearTimeSpent}>
            Clear
          </Button>
        )}
      </View>

      {/* Time Allocation */}
      <View style={commonStyles.mb8}>
        <Text style={[commonStyles.textSecondary, commonStyles.mb8]}>
          Set Time Allocation (minutes)
        </Text>
        <View style={[commonStyles.row, { gap: 8 }]}>
          <Input
            value={allocatedInput}
            onChangeText={setAllocatedInput}
            placeholder="60"
            keyboardType="numeric"
            style={commonStyles.flex1}
          />
          <Button variant="outline" onPress={handleSaveAllocated}>
            Save
          </Button>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 12,
    padding: 12,
    backgroundColor: colors.surface,
    borderRadius: 8,
  },
  timeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  overTimeText: {
    color: colors.danger,
  },
  progressContainer: {
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    marginBottom: 8,
  },
  progressBar: {
    height: '100%',
    borderRadius: 2,
  },
});
