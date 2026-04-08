import { create } from 'zustand';
import { fetchExchangeRates } from '../lib/exchangeApi';

interface BalanceState {
  currencies: any[];
  setCurrencies: (currencies: any[]) => void;
  exchangeRates: Record<string, number>;
  fetchRates: () => Promise<void>;
}

export const useBalanceStore = create<BalanceState>((set) => ({
  currencies: [],
  setCurrencies: (currencies) => set({ currencies }),
  exchangeRates: {},
  fetchRates: async () => {
    const rates = await fetchExchangeRates();
    set({ exchangeRates: rates });
  }
}));
