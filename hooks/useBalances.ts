import { useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';
import { useBalanceStore } from '../stores/balanceStore';

export const useBalances = () => {
  const { user } = useAuthStore();
  const { currencies, setCurrencies } = useBalanceStore();
  const [loading, setLoading] = useState(false);

  const fetchCurrencies = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    const { data, error } = await supabase
      .from('user_currencies')
      .select('*')
      .eq('user_id', user.id)
      .order('is_primary', { ascending: false });
    
    if (data) setCurrencies(data);
    setLoading(false);
  }, [user, setCurrencies]);

  return { currencies, fetchCurrencies, loading };
};
