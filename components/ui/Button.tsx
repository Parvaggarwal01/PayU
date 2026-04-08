import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Radius, Spacing, Typography } from '../../constants/colors';
import { useThemeColors } from '../../hooks/useTheme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'outline';
  disabled?: boolean;
}

export const Button = ({ title, onPress, loading, variant = 'primary', disabled }: ButtonProps) => {
  const { colors } = useThemeColors();

  const getBgColor = () => {
    if (variant === 'primary') return colors.primary;
    if (variant === 'secondary') return colors.surfaceElevated;
    return 'transparent';
  };

  const getTextColor = () => {
    if (variant === 'primary') return colors.background;
    return colors.textPrimary;
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: getBgColor() },
        variant === 'outline' && { borderWidth: 1, borderColor: colors.surfaceBorder },
        disabled && { opacity: 0.5 }
      ]}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} />
      ) : (
        <Text style={[styles.text, { color: getTextColor() }]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 50,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
  },
  text: {
    ...Typography.body,
    fontWeight: '600',
  },
});
