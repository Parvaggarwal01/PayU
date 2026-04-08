import { useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';
import { useTransactionStore } from '../stores/transactionStore';

export const useTransactions = () => {
  const { user } = useAuthStore();
  const { transactions, setTransactions } = useTransactionStore();
  const [loading, setLoading] = useState(false);

  const fetchTransactions = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    const { data, error } = await supabase
      .from('transactions')
      .select('*, categories(name, icon, color)')
      .eq('user_id', user.id)
      .order('date', { ascending: false })
      .limit(20);
      
    if (data) setTransactions(data);
    setLoading(false);
  }, [user]);

  const addTransaction = async (txData: any) => {
    if (!user) return { error: new Error('Action not allowed') };
    const { data, error } = await supabase
      .from('transactions')
      .insert({ ...txData, user_id: user.id });
    if (!error) {
       await fetchTransactions();
    }
    return { data, error };
  };

  const deleteTransaction = async (id: string) => {
    if (!user) return { error: new Error('Action not allowed') };
    const { data, error } = await supabase
      .from('transactions')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id);
    if (!error) {
       await fetchTransactions();
    }
    return { data, error };
  };

  return { transactions, fetchTransactions, addTransaction, deleteTransaction, loading };
};
