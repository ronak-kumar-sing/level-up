import { StyleSheet } from 'react-native';

// Color palette
export const colors = {
  primary: '#007AFF',
  secondary: '#5856D6', 
  success: '#34C759',
  warning: '#FF9500',
  danger: '#FF3B30',
  
  white: '#FFFFFF',
  black: '#000000',
  gray: '#8E8E93',
  lightGray: '#F2F2F7',
  darkGray: '#3A3A3C',
  
  background: '#FFFFFF',
  surface: '#F2F2F7',
  border: '#E5E5EA',
  text: '#000000',
  textSecondary: '#8E8E93',
};

// Common styles
export const commonStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  
  card: {
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 16,
    marginBottom: 8,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  
  button: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: colors.white,
  },
  
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
  },
  
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  
  text: {
    fontSize: 16,
    color: colors.text,
  },
  
  textSecondary: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  spaceBetween: {
    justifyContent: 'space-between',
  },
  
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  flex1: {
    flex: 1,
  },
  
  mb8: {
    marginBottom: 8,
  },
  
  mb16: {
    marginBottom: 16,
  },
  
  mt8: {
    marginTop: 8,
  },
  
  mt16: {
    marginTop: 16,
  },
  
  p16: {
    padding: 16,
  },
  
  px16: {
    paddingHorizontal: 16,
  },
  
  py8: {
    paddingVertical: 8,
  },
});

export const buttonVariants = StyleSheet.create({
  primary: {
    backgroundColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.gray,
  },
  success: {
    backgroundColor: colors.success,
  },
  warning: {
    backgroundColor: colors.warning,
  },
  danger: {
    backgroundColor: colors.danger,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.primary,
  },
});

export const textVariants = StyleSheet.create({
  primary: {
    color: colors.white,
  },
  secondary: {
    color: colors.white,
  },
  success: {
    color: colors.white,
  },
  warning: {
    color: colors.white,
  },
  danger: {
    color: colors.white,
  },
  outline: {
    color: colors.primary,
  },
});
