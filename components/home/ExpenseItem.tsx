import React, { useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Radius, Spacing, Typography } from '../../constants/colors';
import { formatCurrency } from '../../lib/formatters';
import { useThemeColors } from '../../hooks/useTheme';
import Swipeable from 'react-native-gesture-handler/Swipeable';

interface ExpenseItemProps {
  id?: string;
  name: string;
  subtitle: string;
  amount: number;
  type: 'expense' | 'income';
  icon: string;
  color: string;
  onDelete?: (id: string) => void;
}

export const ExpenseItem = ({ id, name, subtitle, amount, type, icon, color, onDelete }: ExpenseItemProps) => {
  const { colors } = useThemeColors();
  const styles = useMemo(() => getStyles(colors), [colors]);

  const renderRightActions = () => {
    if (!onDelete || !id) return null;
    return (
      <TouchableOpacity 
        style={[styles.deleteButton, { backgroundColor: colors.danger }]}
        onPress={() => onDelete(id)}
      >
        <Ionicons name="trash" size={24} color={colors.background} />
      </TouchableOpacity>
    );
  };

  return (
    <Swipeable renderRightActions={renderRightActions} overshootRight={false}>
      <View style={styles.container}>
        <View style={styles.left}>
          <View style={[styles.iconBg, { backgroundColor: color + '20' }]}>
            <Ionicons name={icon as any} size={24} color={color} />
          </View>
          <View>
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
          </View>
        </View>
        <View style={styles.right}>
          <Text style={[styles.amount, { color: type === 'income' ? colors.success : colors.textPrimary }]}>
            {type === 'income' ? '+' : '-'} {formatCurrency(amount, 'INR')}
          </Text>
        </View>
      </View>
    </Swipeable>
  );
};

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceElevated,
    padding: Spacing.md,
    borderRadius: Radius.lg,
    marginBottom: Spacing.sm,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconBg: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  name: {
    ...Typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
    marginBottom: 4,
  },
  subtitle: {
    ...Typography.sm,
    color: colors.textSecondary,
  },
  right: {
    alignItems: 'flex-end',
  },
  amount: {
    ...Typography.body,
    fontWeight: 'bold',
  },
  deleteButton: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    height: '100%',
    marginRight: 0,
    borderRadius: Radius.lg,
    marginBottom: Spacing.sm,
  },
});
