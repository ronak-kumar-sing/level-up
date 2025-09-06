import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';
import { colors, commonStyles } from '../../styles';

export interface CardProps extends ViewProps {
  children: React.ReactNode;
  style?: any;
}

export function Card({ children, style, ...props }: CardProps) {
  return (
    <View
      style={[commonStyles.card, style]}
      {...props}
    >
      {children}
    </View>
  );
}

export function CardHeader({ children, style, ...props }: CardProps) {
  return (
    <View style={[styles.header, style]} {...props}>
      {children}
    </View>
  );
}

export function CardContent({ children, style, ...props }: CardProps) {
  return (
    <View style={[styles.content, style]} {...props}>
      {children}
    </View>
  );
}

export function CardFooter({ children, style, ...props }: CardProps) {
  return (
    <View style={[styles.footer, style]} {...props}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingBottom: 8,
  },
  content: {
    paddingTop: 0,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 8,
  },
});
