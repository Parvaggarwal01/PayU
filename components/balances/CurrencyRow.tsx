import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors as StaticColors, Spacing, Typography, Radius } from '../../constants/colors';
import { formatCurrency } from '../../lib/formatters';
import { useThemeColors } from '../../hooks/useTheme';

interface CurrencyRowProps {
  code: string;
  name: string;
  balance: number;
  status: 'primary' | 'connected';
}

const getCurrencyColor = (code: string, colors: any) => {
  switch (code) {
    case 'CAD': return colors.danger;
    case 'USD': return '#0A3D91'; // Deep Blue
    case 'EUR': return '#0E52B5'; // Blue
    case 'GBP': return colors.danger;
    case 'INR': return colors.success;
    default: return colors.primary;
  }
};

export const CurrencyRow = ({ code, name, balance, status }: CurrencyRowProps) => {
  const { colors } = useThemeColors();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const iconColor = getCurrencyColor(code, colors);

  return (
    <View style={styles.cardContainer}>
      <View style={styles.left}>
        <View style={[styles.iconContainer, { backgroundColor: iconColor }]}>
          <Text style={styles.codeText}>{code}</Text>
        </View>
        <View>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.subtitle}>
            {status === 'primary' ? 'Base Currency' : 'Live Equivalent'}
          </Text>
        </View>
      </View>
      <View style={styles.right}>
        <Text style={styles.balance}>{formatCurrency(balance, code)}</Text>
        {status === 'primary' && (
          <Text style={styles.primaryText}>BASE</Text>
        )}
      </View>
    </View>
  );
};

const getStyles = (colors: any) => StyleSheet.create({
  cardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceElevated,
    padding: Spacing.md,
    borderRadius: Radius.lg,
    marginBottom: Spacing.md,
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  codeText: {
    ...Typography.body,
    fontWeight: 'bold',
    color: '#FFF',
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
  balance: {
    ...Typography.body,
    color: colors.textPrimary,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  primaryText: {
    ...Typography.xs,
    color: colors.primary,
    fontWeight: 'bold',
  },
});

