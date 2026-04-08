import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Colors, Spacing, Typography } from '../../constants/colors';
import { TopBar } from '../../components/shared/TopBar';
import { useThemeColors } from '../../hooks/useTheme';
import { ExpenseCategoryGauge } from '../../components/balances/ExpenseCategoryGauge';
import { CurrencyRow } from '../../components/balances/CurrencyRow';
import { SpendingBarChart } from '../../components/balances/SpendingBarChart';
import { FloatingAddButton } from '../../components/shared/FloatingAddButton';
import { Currencies as GlobalCurrencies } from '../../constants/currencies';
import { useBalanceStore } from '../../stores/balanceStore';
import { useTransactionStore } from '../../stores/transactionStore';

export default function Balances() {
  const { colors } = useThemeColors();
  const styles = useMemo(() => getStyles(colors), [colors]);

  const { exchangeRates, fetchRates } = useBalanceStore();
  const { transactions } = useTransactionStore();
  const [showAllCurrencies, setShowAllCurrencies] = useState(false);

  useEffect(() => {
    fetchRates();
  }, []);

  const netWorthINR = useMemo(() => {
    return transactions.reduce((acc, t) => 
      acc + (t.type === 'income' ? parseFloat(t.amount || '0') : -parseFloat(t.amount || '0')), 
    0);
  }, [transactions]);

  const convertedCurrencies = useMemo(() => {
    return GlobalCurrencies.map(gc => {
      const rate = exchangeRates[gc.code] || 0;
      const convertedBalance = netWorthINR * rate;
      
      return {
        id: gc.code,
        code: gc.code,
        name: gc.name,
        balance: convertedBalance,
        status: gc.code === 'INR' ? 'primary' : 'connected'
      };
    }).sort((a, b) => {
      if (a.code === 'INR') return -1;
      if (b.code === 'INR') return 1;
      return b.balance - a.balance;
    });
  }, [exchangeRates, netWorthINR]);

  const displayCurrencies = showAllCurrencies ? convertedCurrencies : convertedCurrencies.slice(0, 4);

  return (
    <View style={styles.container}>
      <TopBar title="Balance" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.gaugeContainer}>
          <ExpenseCategoryGauge />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Global Net Worth Views</Text>
          {convertedCurrencies.length > 4 && (
            <TouchableOpacity onPress={() => setShowAllCurrencies(!showAllCurrencies)}>
              <Text style={styles.viewAll}>{showAllCurrencies ? 'Show Less' : 'View All'}</Text>
            </TouchableOpacity>
          )}
        </View>
        
        <View style={styles.currenciesContainer}>
          {Object.keys(exchangeRates).length === 0 ? (
            <ActivityIndicator color={colors.primary} style={{ margin: 20 }} />
          ) : (
            displayCurrencies.map((currency: any) => (
              <CurrencyRow 
                key={currency.id}
                code={currency.code}
                name={currency.name}
                balance={currency.balance}
                status={currency.status as any}
              />
            ))
          )}
        </View>

        <View style={[styles.sectionHeader, { marginTop: Spacing.xl }]}>
          <Text style={styles.sectionTitle}>Monthly Spending</Text>
        </View>

        <SpendingBarChart />

      </ScrollView>
      <FloatingAddButton />
    </View>
  );
}

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    paddingTop: 50,
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingHorizontal: Spacing.md,
    paddingBottom: 100, // For FAB
  },
  gaugeContainer: {
    marginBottom: Spacing.xl,
    paddingVertical: Spacing.md,
    backgroundColor: colors.background,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
    marginTop: Spacing.sm,
  },
  sectionTitle: {
    ...Typography.h3,
    color: colors.textPrimary,
  },
  viewAll: {
    ...Typography.sm,
    color: colors.primary,
    fontWeight: 'bold',
  },
  currenciesContainer: {
    marginBottom: Spacing.lg,
  },
});
