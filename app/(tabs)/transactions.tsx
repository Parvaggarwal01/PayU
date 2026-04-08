import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, LayoutAnimation, Platform, UIManager, Alert } from 'react-native';
import { Colors, Spacing, Typography, Radius } from '../../constants/colors';
import { TopBar } from '../../components/shared/TopBar';
import { ExpenseItem } from '../../components/home/ExpenseItem';
import { EmptyState } from '../../components/shared/EmptyState';
import { FloatingAddButton } from '../../components/shared/FloatingAddButton';
import { useTransactions } from '../../hooks/useTransactions';
import { useThemeColors } from '../../hooks/useTheme';
import * as Haptics from 'expo-haptics';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';

// Explicitly enable LayoutAnimation securely on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type SortType = 'date_d' | 'date_a' | 'amt_h' | 'amt_l';
type FilterType = 'all' | 'income' | 'expense';

export default function TransactionsScreen() {
  const { colors } = useThemeColors();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const { transactions, deleteTransaction, loading } = useTransactions();

  const [sortParam, setSortParam] = useState<SortType>('date_d');
  const [filterType, setFilterType] = useState<FilterType>('all');

  const processedData = useMemo(() => {
    let result = [...transactions];

    // Evaluate Fitlers mathematically
    if (filterType !== 'all') {
      result = result.filter(t => t.type === filterType);
    }

    // Evaluate Sorting matrix mathematically
    result.sort((a, b) => {
      const amtA = parseFloat(a.amount || '0');
      const amtB = parseFloat(b.amount || '0');
      const timeA = new Date(a.date).getTime();
      const timeB = new Date(b.date).getTime();

      switch (sortParam) {
        case 'date_d': return timeB - timeA;
        case 'date_a': return timeA - timeB;
        case 'amt_h': return amtB - amtA;
        case 'amt_l': return amtA - amtB;
        default: return 0;
      }
    });

    return result;
  }, [transactions, sortParam, filterType]);

  const toggleSort = (param: SortType) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setSortParam(param);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const toggleFilter = (param: FilterType) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setFilterType(param);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const exportToCSV = async () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      
      const header = 'Date,Type,Category,Amount,Currency,Note\n';
      const rows = processedData.map(tx => {
        const date = new Date(tx.date).toLocaleDateString().replace(/,/g, '');
        const type = tx.type;
        const category = tx.categories?.name || 'Unknown';
        const amount = tx.amount;
        const currency = tx.currency || 'INR';
        const note = (tx.note || '').replace(/,/g, ' '); // Strip internal commas
        
        return `${date},${type},${category},${amount},${currency},${note}`;
      }).join('\n');

      const csvString = header + rows;
      const fileSystem = FileSystem as any;
      const fileUri = `${fileSystem.documentDirectory}transactions_export.csv`;
      
      await fileSystem.writeAsStringAsync(fileUri, csvString, { encoding: 'utf8' });
      
      if (!(await Sharing.isAvailableAsync())) {
        Alert.alert('Sharing Unavailable', 'Native sharing is not supported on this device ecosystem.');
        return;
      }

      await Sharing.shareAsync(fileUri, {
        mimeType: 'text/csv',
        dialogTitle: 'Export Transactions',
        UTI: 'public.comma-separated-values-text'
      });
      
    } catch (e) {
      console.error(e);
      Alert.alert('Export Failed', 'There was a mathematical error serializing your dataset.');
    }
  };

  return (
    <View style={styles.container}>
      <TopBar 
        title="All Transactions" 
        rightIcon="download-outline" 
        onRightPress={exportToCSV}
      />
      
      <View style={styles.controlsBlock}>
        {/* Type Toggle matrix */}
        <View style={styles.filterRow}>
          <Text style={styles.label}>Type:</Text>
          <View style={styles.pillContainer}>
            {['all', 'income', 'expense'].map((t) => (
              <TouchableOpacity 
                key={t} 
                style={[styles.pill, filterType === t && { backgroundColor: colors.primary }]}
                onPress={() => toggleFilter(t as FilterType)}
              >
                <Text style={[styles.pillText, filterType === t && { color: colors.background }]}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Sort Layout matrix */}
        <View style={styles.filterRow}>
          <Text style={styles.label}>Sort:</Text>
          <View style={styles.pillContainer}>
            <TouchableOpacity 
              style={[styles.pill, (sortParam === 'date_d' || sortParam === 'date_a') && { backgroundColor: colors.primary }]}
              onPress={() => toggleSort(sortParam === 'date_d' ? 'date_a' : 'date_d')}
            >
              <Text style={[styles.pillText, (sortParam === 'date_d' || sortParam === 'date_a') && { color: colors.background }]}>
                {sortParam === 'date_a' ? 'Oldest First' : 'Newest First'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.pill, (sortParam === 'amt_h' || sortParam === 'amt_l') && { backgroundColor: colors.primary }]}
              onPress={() => toggleSort(sortParam === 'amt_h' ? 'amt_l' : 'amt_h')}
            >
              <Text style={[styles.pillText, (sortParam === 'amt_h' || sortParam === 'amt_l') && { color: colors.background }]}>
                {sortParam === 'amt_l' ? 'Lowest Amt' : 'Highest Amt'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <FlatList
        data={processedData}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        initialNumToRender={10}
        renderItem={({ item, index }) => (
          <View style={{ marginBottom: Spacing.sm }}>
             <ExpenseItem
              id={item.id}
              name={item.categories?.name || 'Unknown'}
              subtitle={new Date(item.date).toLocaleDateString()}
              amount={item.amount as any}
              type={item.type as any}
              icon={(item.categories?.icon as any) || 'cash'}
              color={item.categories?.color || colors.primary}
              onDelete={deleteTransaction}
            />
          </View>
        )}
        ListEmptyComponent={
          !loading ? (
            <View style={{ marginTop: 60 }}>
              <EmptyState 
                icon="receipt-outline" 
                title="No transactions matches" 
                subtitle="Try tweaking your filters or adding a new transaction visually." 
              />
            </View>
          ) : null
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
  controlsBlock: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.surfaceBorder,
    marginBottom: Spacing.md,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
    justifyContent: 'space-between',
  },
  label: {
    ...Typography.sm,
    color: colors.textSecondary,
    fontWeight: 'bold',
    marginRight: Spacing.md,
    width: 50,
  },
  pillContainer: {
    flexDirection: 'row',
    flex: 1,
    gap: Spacing.sm,
  },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.full,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
  },
  pillText: {
    ...Typography.xs,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: Spacing.md,
    paddingBottom: 100, 
  },
});
