import React, { useEffect, useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { Colors, Spacing, Typography } from '../../constants/colors';
import { TopBar } from '../../components/shared/TopBar';
import { BankCard } from '../../components/home/BankCard';
import { ExpenseItem } from '../../components/home/ExpenseItem';
import { FloatingAddButton } from '../../components/shared/FloatingAddButton';
import { EmptyState } from '../../components/shared/EmptyState';
import { useAuth } from '../../hooks/useAuth';
import { useTransactions } from '../../hooks/useTransactions';
import { useThemeColors } from '../../hooks/useTheme';
import { useBalanceStore } from '../../stores/balanceStore';
import { Currencies } from '../../constants/currencies';

export default function Home() {
  const { colors } = useThemeColors();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const { profile } = useAuth();
  const { transactions, fetchTransactions, loading } = useTransactions();
  const { exchangeRates, fetchRates } = useBalanceStore();
  const [currencyIndex, setCurrencyIndex] = useState(0);

  const displayCodes = ['INR', 'USD', 'EUR', 'GBP', 'CAD'];

  useEffect(() => {
    fetchTransactions();
    fetchRates();
  }, [fetchTransactions, fetchRates]);

  const netWorth = transactions.reduce((acc, t) => 
    acc + (t.type === 'income' ? parseFloat(t.amount || '0') : -parseFloat(t.amount || '0')), 
  0);

  const activeCode = displayCodes[currencyIndex];
  const activeRate = exchangeRates[activeCode] || 1;
  const convertedWorth = netWorth * activeRate;
  const activeSymbol = Currencies.find(c => c.code === activeCode)?.symbol || '₹';

  const renderHeader = () => (
    <View style={styles.headerContent}>
      <Text style={styles.greeting}>Hey, {profile?.full_name?.split(' ')[0] || 'User'}</Text>
      <Text style={styles.subGreeting}>Here is your financial summary</Text>

      <BankCard 
        cardNumber={`${activeSymbol}${convertedWorth.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} 
        holderName={profile?.full_name?.toUpperCase() || 'PAYU USER'} 
        expiry="Total Balance" 
        bankName={`${activeCode} Equivalent`}
        onPress={() => setCurrencyIndex((currencyIndex + 1) % displayCodes.length)}
      />

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recent Transactions</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <TopBar />
      
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <ExpenseItem
            name={item.categories?.name || 'Unknown'}
            subtitle={item.note || item.date}
            amount={item.amount}
            type={item.type}
            icon={(item.categories?.icon as any) || 'cash'}
            color={item.categories?.color || colors.primary}
          />
        )}
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator style={{ marginTop: 40 }} color={colors.primary} />
          ) : (
            <EmptyState 
              icon="receipt-outline" 
              title="No transactions yet" 
              subtitle="Add your first income or expense to get started." 
            />
          )
        }
      />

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
  listContent: {
    paddingHorizontal: Spacing.md,
    paddingBottom: 100, // For FAB
  },
  headerContent: {
    marginBottom: Spacing.md,
    marginTop: Spacing.sm,
  },
  greeting: {
    ...Typography.h2,
    color: colors.textPrimary,
  },
  subGreeting: {
    ...Typography.body,
    color: colors.textSecondary,
    marginBottom: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    ...Typography.h3,
    color: colors.textPrimary,
  },
});
