import React from 'react';
import { View } from 'react-native';
import TodoApp from '@/src/components/TodoApp';
import { TodoProvider } from '@/src/contexts/TodoContext';

export default function HomeScreen() {
  return (
    <TodoProvider>
      <View style={{ flex: 1 }}>
        <TodoApp />
      </View>
    </TodoProvider>
  );
}
