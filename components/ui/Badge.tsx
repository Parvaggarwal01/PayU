import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../../constants/colors';

interface BadgeProps {
  text: string;
  variant?: 'primary' | 'success' | 'danger' | 'warning' | 'info';
}

export const Badge = ({ text, variant = 'primary' }: BadgeProps) => {
  const getBgColor = () => {
    switch (variant) {
      case 'primary': return Colors.primary + '20'; // 20% opacity
      case 'success': return Colors.success + '20';
      case 'danger': return Colors.danger + '20';
      case 'warning': return Colors.warning + '20';
      case 'info': return Colors.info + '20';
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case 'primary': return Colors.primary;
      case 'success': return Colors.success;
      case 'danger': return Colors.danger;
      case 'warning': return Colors.warning;
      case 'info': return Colors.info;
    }
  };

  return (
    <View style={[styles.badge, { backgroundColor: getBgColor() }]}>
      <Text style={[styles.text, { color: getTextColor() }]}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
  },
  text: {
    ...Typography.xs,
    fontWeight: '600',
  },
});
