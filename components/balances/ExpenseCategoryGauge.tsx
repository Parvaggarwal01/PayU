import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PieChart } from 'react-native-gifted-charts';
import { useTransactionStore } from '../../stores/transactionStore';
import { Typography } from '../../constants/colors';
import { useThemeColors } from '../../hooks/useTheme';

export const ExpenseCategoryGauge = () => {
  const { transactions } = useTransactionStore();
  const { colors } = useThemeColors();
  const styles = useMemo(() => getStyles(colors), [colors]);

  const pieData = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    
    if (expenses.length === 0) {
      return { data: [{ value: 1, color: colors.surfaceBorder }], totalExpense: 0 };
    }

    const categoryMap: Record<string, { total: number; color: string }> = {};
    let totalExpense = 0;

    expenses.forEach(t => {
      const catName = t.categories?.name || 'Other';
      const catColor = t.categories?.color || colors.textSecondary;

      if (!categoryMap[catName]) {
        categoryMap[catName] = { total: 0, color: catColor };
      }
      const amount = parseFloat(t.amount || '0');
      categoryMap[catName].total += amount;
      totalExpense += amount;
    });

    const data = Object.keys(categoryMap).map(key => ({
      value: categoryMap[key].total,
      color: categoryMap[key].color,
    })).sort((a, b) => b.value - a.value);

    return { data, totalExpense };
  }, [transactions, colors]);

  const isEmpty = pieData.totalExpense === 0;

  return (
    <View style={styles.container}>
      <PieChart
        donut
        semiCircle
        radius={110}
        innerRadius={90}
        data={pieData.data}
        backgroundColor="transparent"
        innerCircleColor={colors.background}
      />
      <View style={styles.centerTextContainer}>
        <Text style={styles.centerLabel}>Total Expenses</Text>
        <Text style={styles.centerValue}>₹{pieData.totalExpense}</Text>
      </View>
    </View>
  );
};

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    position: 'relative',
    height: 120, // To clip the bottom part just underneath the center of a 110 radius circle
    marginTop: 10,
  },
  centerTextContainer: {
    position: 'absolute',
    bottom: 5,
    alignItems: 'center',
  },
  centerLabel: {
    ...Typography.sm,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  centerValue: {
    ...Typography.h2,
    color: colors.textPrimary,
  },
});
