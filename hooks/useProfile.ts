import { useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../stores/authStore';

export const useProfile = () => {
  const { user, profile, setProfile } = useAuthStore();
  const [loading, setLoading] = useState(false);

  const updateProfile = async (updates: any) => {
    if (!user) return { error: new Error('Not logged in') };
    setLoading(true);
    const { error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', user.id);
    
    if (!error) {
      setProfile({ ...profile, ...updates });
    }
    setLoading(false);
    return { error };
  };

  const updatePassword = async (password: string) => {
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    return { error };
  };

  return { profile, updateProfile, updatePassword, loading };
};
