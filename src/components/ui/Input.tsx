import React from 'react';
import { TextInput, TextInputProps, StyleSheet } from 'react-native';
import { colors, commonStyles } from '../../styles';

export interface InputProps extends TextInputProps {
  style?: any;
}

export function Input({ style, ...props }: InputProps) {
  return (
    <TextInput
      style={[commonStyles.input, style]}
      placeholderTextColor={colors.textSecondary}
      {...props}
    />
  );
}
