import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Spacing, Typography } from '../../constants/colors';
import { useThemeColors } from '../../hooks/useTheme';

interface ProfileStatRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  showIcon?: boolean;
  valueColor?: string;
}

export const ProfileStatRow = ({ icon, label, value, showIcon, valueColor }: ProfileStatRowProps) => {
  const { colors } = useThemeColors();
  const styles = useMemo(() => getStyles(colors), [colors]);

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <Ionicons name={icon} size={24} color={colors.textSecondary} />
        <Text style={styles.label}>{label}</Text>
      </View>
      <View style={styles.right}>
        <Text style={[styles.value, valueColor ? { color: valueColor } : null]}>{value}</Text>
        {showIcon && <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />}
      </View>
    </View>
  );
};

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.surfaceBorder,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  label: {
    ...Typography.body,
    color: colors.textSecondary,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  value: {
    ...Typography.body,
    color: colors.textPrimary,
    fontWeight: '500',
  },
});
