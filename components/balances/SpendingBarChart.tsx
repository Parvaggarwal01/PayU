import React, { useMemo } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';
import { Spacing, Radius } from '../../constants/colors';
import { useTransactionStore } from '../../stores/transactionStore';
import { useThemeColors } from '../../hooks/useTheme';

export const SpendingBarChart = () => {
  const { transactions } = useTransactionStore();
  const { colors } = useThemeColors();

  const barData = useMemo(() => {
    const months: any[] = [];
    const now = new Date();
    
    for (let i = 4; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const label = d.toLocaleString('default', { month: 'short' }).toUpperCase();
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      months.push({ label, key, value: 0 });
    }

    let lastMonthSpending = 0;
    let currentMonthSpending = 0;

    transactions.forEach(t => {
      if (t.type === 'expense') {
        const tDate = new Date(t.date);
        const key = `${tDate.getFullYear()}-${String(tDate.getMonth() + 1).padStart(2, '0')}`;
        const targetMonth = months.find(m => m.key === key);
        if (targetMonth) {
          targetMonth.value += parseFloat(t.amount || '0');
        }

        // Just roughly calculating metrics
        if (key === months[3].key) lastMonthSpending += parseFloat(t.amount || '0');
        if (key === months[4].key) currentMonthSpending += parseFloat(t.amount || '0');
      }
    });

    const output = months.map((m, index) => {
      const isCurrent = index === months.length - 1;
      return {
        value: m.value,
        label: m.label,
        frontColor: isCurrent ? colors.primary : colors.surfaceElevated,
        gradientColor: isCurrent ? colors.primaryDark : undefined,
      };
    });

    // Provide a default empty state visual safely if no transactions
    if (output.every(m => m.value === 0)) {
      output.forEach((m, i) => m.value = [10, 30, 20, 50, 20][i]); 
    }

    return { 
      data: output, 
      trend: lastMonthSpending > 0 
        ? Math.round(((currentMonthSpending - lastMonthSpending) / lastMonthSpending) * 100)
        : 0 
    };
  }, [transactions, colors]);

  return (
    <View style={styles.container}>
      <BarChart
        data={barData.data}
        barWidth={22}
        spacing={30}
        roundedTop
        roundedBottom
        hideRules
        xAxisThickness={0}
        yAxisThickness={0}
        yAxisTextStyle={{ color: colors.textSecondary, fontSize: 10 }}
        xAxisLabelTextStyle={{ color: colors.textSecondary, fontSize: 10 }}
        yAxisLabelWidth={60}
        noOfSections={4}
        frontColor={colors.surfaceElevated}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 220,
    width: '100%',
    paddingVertical: 20,
  },
});
