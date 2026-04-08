import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors, Spacing, Typography, Radius } from '../../constants/colors';
import { TopBar } from '../../components/shared/TopBar';
import { AvatarCircle } from '../../components/profile/AvatarCircle';
import { ProfileStatRow } from '../../components/profile/ProfileStatRow';
import { useAuthStore } from '../../stores/authStore';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../../components/ui/Button';
import { formatCurrency } from '../../lib/formatters';
import { Badge } from '../../components/ui/Badge';
import { useTransactionStore } from '../../stores/transactionStore';
import { useThemeColors } from '../../hooks/useTheme';
import { Input } from '../../components/ui/Input';
import { supabase } from '../../lib/supabase';
import { Ionicons } from '@expo/vector-icons';

export default function Profile() {
  const { colors } = useThemeColors();
  const styles = useMemo(() => getStyles(colors), [colors]);

  const { profile } = useAuth();
  const { signOut } = useAuthStore();
  const { transactions } = useTransactionStore();
  const [activeTab, setActiveTab] = useState<'preview' | 'settings'>('preview');

  const [password, setPassword] = useState('');
  const [updateLoading, setUpdateLoading] = useState(false);

  const fullName = profile?.full_name || 'PayU User';
  const email = profile?.email || 'user@example.com';
  
  const netWorth = transactions.reduce((acc, t) => 
    acc + (t.type === 'income' ? parseFloat(t.amount || '0') : -parseFloat(t.amount || '0')), 
  0);

  const expenses = transactions.filter(t => t.type === 'expense');
  const income = transactions.filter(t => t.type === 'income');
  let totalExpense = 0;
  let totalIncome = 0;
  expenses.forEach(t => {
    totalExpense += parseFloat(t.amount || '0');
  })
  income.forEach(t => {
    totalIncome += parseFloat(t.amount ||'0');
  })

  const handleLogout = async () => {
    signOut();
  };

  const handleUpdatePassword = async () => {
    if (!password) return;
    setUpdateLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setUpdateLoading(false);
    if (!error) {
      alert('Password updated successfully!');
      setPassword('');
    } else {
      alert(error.message);
    }
  };

  return (
    <View style={styles.container}>
      <TopBar title="Profile" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.header}>
          <AvatarCircle name={fullName} onEdit={() => setActiveTab('settings')} />
          <Text style={styles.name}>{fullName}</Text>
        </View>

        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[styles.tabButton, activeTab === 'preview' && styles.activeTabButton]}
            onPress={() => setActiveTab('preview')}
          >
            <Text style={[styles.tabText, activeTab === 'preview' && styles.activeTabText]}>Preview</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tabButton, activeTab === 'settings' && styles.activeTabButton]}
            onPress={() => setActiveTab('settings')}
          >
            <Text style={[styles.tabText, activeTab === 'settings' && styles.activeTabText]}>Settings</Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'preview' ? (
          <View style={styles.tabContent}>
            <View style={styles.card}>
              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>BALANCE</Text>
                <Text style={styles.balanceValue}>₹{netWorth.toLocaleString('en-IN')}</Text>
              </View>
              <View style={styles.cardIconBox}>
                <Ionicons name="library" size={28} color={colors.primary} />
              </View>
            </View>

            <View style={styles.cardContainer}>
              <View style={styles.card2}>
                <Text style={styles.cardTitle}>Total Income</Text>
                <Text style={styles.cardValue}>₹{totalIncome.toLocaleString('en-IN')}</Text>
              </View>
              <View style={styles.card2}>
                <Text style={styles.cardTitle}>Total Expense</Text>
                <Text style={styles.cardValue}>₹{totalExpense.toLocaleString('en-IN')}</Text>
              </View>
            </View>

            <View style={styles.statsContainer}>
              <ProfileStatRow icon="wallet-outline" label="Base Currency" value="INR (₹)" />
            </View>

            <View style={{ marginTop: Spacing.xl }}>
              <Button title="Sign Out" onPress={handleLogout} variant="outline" />
            </View>
          </View>
        ) : (
          <View style={styles.tabContent}>
             <View style={styles.settingsSection}>
               <Text style={styles.sectionHeader}>Security</Text>
               <Input 
                 placeholder="New Password"
                 value={password}
                 onChangeText={setPassword}
                 secureTextEntry
               />
               <View style={{ marginTop: Spacing.md }}>
                 <Button 
                   title="Update Password" 
                   onPress={handleUpdatePassword} 
                   loading={updateLoading} 
                   variant="primary" 
                 />
               </View>
             </View>

             <View style={{ marginTop: Spacing.xl }}>
              <Button title="Sign Out" onPress={handleLogout} variant="outline" />
            </View>
          </View>
        )}

      </ScrollView>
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
    padding: Spacing.md,
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  name: {
    ...Typography.h2,
    color: colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceElevated,
    borderRadius: Radius.lg,
    padding: 4,
    marginBottom: Spacing.xl,
  },
  tabButton: {
    flex: 1,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    borderRadius: Radius.md,
  },
  activeTabButton: {
    backgroundColor: colors.surfaceBorder,
  },
  tabText: {
    ...Typography.body,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  activeTabText: {
    color: colors.textPrimary,
  },
  tabContent: {
    flex: 1,
  },
  cardText:{
    flex: 1,
    alignItems: "flex-start",
    justifyContent: "flex-start"
  },
  card: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  cardIconBox: {
    backgroundColor: colors.primary + '20',
    padding: Spacing.md,
    borderRadius: Radius.lg,
  },
  balanceValue: {
    ...Typography.h1,
    color: colors.textPrimary,
    fontWeight: 'bold',
  },
  cardContainer:{
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  card2: {
    backgroundColor: colors.surfaceElevated,
    width: "48%",
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  cardTitle: {
    ...Typography.sm,
    color: colors.textSecondary,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: Spacing.xs,
  },
  cardValue: {
    ...Typography.h3,
    color: colors.textPrimary,
  },
  statsContainer: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: Radius.lg,
    paddingHorizontal: Spacing.md,
  },
  settingsSection: {
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    ...Typography.h3,
    color: colors.textPrimary,
    marginBottom: Spacing.md,
  },
});
