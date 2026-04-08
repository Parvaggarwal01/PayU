import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Radius } from '../../constants/colors';
import { supabase } from '../../lib/supabase';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useTransactions } from '../../hooks/useTransactions';
import { useBalances } from '../../hooks/useBalances';
import { Currencies } from '../../constants/currencies';
import { useThemeColors } from '../../hooks/useTheme';
import * as Haptics from 'expo-haptics';

export default function AddTransaction() {
  const { colors } = useThemeColors();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const router = useRouter();
  const { addTransaction, loading } = useTransactions();
  const { currencies, fetchCurrencies } = useBalances();
  
  const [type, setType] = useState<'expense' | 'income'>('expense');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [dbCategories, setDbCategories] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  React.useEffect(() => {
    supabase.from('categories').select('*').then(({ data }) => {
      if (data) {
        setDbCategories(data);
        if (data.length > 0) setSelectedCategory(data[0].id);
      }
    });
  }, []);

  const symbol = '₹';

  const handleSave = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (!amount || isNaN(Number(amount))) return;

    await addTransaction({
      amount: Number(amount),
      type,
      category_id: selectedCategory,
      note: note || undefined,
      date: new Date().toISOString().split('T')[0],
      currency: 'INR'
    });

    router.back();
  };

  const isIncomeCat = (name: string) => ['Salary', 'Investment'].includes(name);

  const displayCategories = dbCategories.filter(cat => 
    type === 'income' ? isIncomeCat(cat.name) : !isIncomeCat(cat.name)
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
          <Ionicons name="close" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>Add Transaction</Text>
        <View style={styles.closeBtn} /> 
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.typeToggle}>
          <TouchableOpacity 
            style={[styles.toggleBtn, type === 'expense' && styles.activeExpense]}
            onPress={() => setType('expense')}
          >
            <Text style={[styles.toggleText, type === 'expense' && styles.activeText]}>Expense</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.toggleBtn, type === 'income' && styles.activeIncome]}
            onPress={() => setType('income')}
          >
            <Text style={[styles.toggleText, type === 'income' && styles.activeText]}>Income</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.amountContainer}>
          <Text style={styles.currencySymbol}>{symbol}</Text>
          <Input 
            value={amount}
            onChangeText={setAmount}
            placeholder=""
            keyboardType="decimal-pad"
            style={styles.amountInput}
            autoFocus
          />
        </View>

        <Text style={styles.label}>Category</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories}>
          {displayCategories.map(cat => (
            <TouchableOpacity 
              key={cat.id} 
              style={[
                styles.categoryCard, 
                selectedCategory === cat.id && styles.activeCategoryCard,
                selectedCategory === cat.id && { borderColor: cat.color }
              ]}
              onPress={() => setSelectedCategory(cat.id)}
            >
              <View style={[styles.iconBg, { backgroundColor: cat.color + '20' }]}>
                 <Ionicons name={cat.icon as any} size={24} color={cat.color} />
              </View>
              <Text style={styles.catName}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={styles.label}>Note</Text>
        <Input 
          value={note}
          onChangeText={setNote}
          placeholder="What was this for?"
        />

      </ScrollView>

      <View style={styles.footer}>
        <Button title="Save Transaction" onPress={handleSave} loading={loading} />
      </View>
    </View>
  );
}

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: Platform.OS === 'ios' ? 40 : 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.xl,
  },
  closeBtn: {
    padding: Spacing.sm,
    width: 40,
  },
  title: {
    ...Typography.h3,
    color: colors.textPrimary,
  },
  content: {
    paddingHorizontal: Spacing.md,
  },
  typeToggle: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceElevated,
    borderRadius: Radius.lg,
    padding: 4,
    marginBottom: Spacing.xl,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    borderRadius: Radius.md,
  },
  activeExpense: {
    backgroundColor: colors.danger,
  },
  activeIncome: {
    backgroundColor: colors.success,
  },
  toggleText: {
    ...Typography.body,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  activeText: {
    color: colors.background,
  },
  amountContainer: {
    
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xl,
  },
  currencySymbol: {
    ...Typography.h1,
    color: colors.textPrimary,
    marginRight: Spacing.sm,
    marginTop: -10,
  },
  amountInput: {
    // backgroundColor: colors.background,
    fontSize: 24,
    fontWeight: 'bold',
    color: "white",
    minWidth: 150,
    borderWidth: 0,
    backgroundColor: 'transparent',
  },
  label: {
    ...Typography.h3,
    color: colors.textPrimary,
    marginBottom: Spacing.md,
  },
  categories: {
    marginBottom: Spacing.xl,
    flexDirection: 'row',
  },
  categoryCard: {
    backgroundColor: colors.surfaceElevated,
    padding: Spacing.md,
    borderRadius: Radius.lg,
    marginRight: Spacing.md,
    alignItems: 'center',
    width: 100,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  activeCategoryCard: {
    backgroundColor: colors.surfaceBorder,
  },
  iconBg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  catName: {
    ...Typography.sm,
    color: colors.textPrimary,
  },
  footer: {
    padding: Spacing.md,
    paddingBottom: Platform.OS === 'ios' ? 40 : Spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceBorder,
  },
});
