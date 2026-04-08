import { create } from 'zustand';

interface TransactionState {
  transactions: any[];
  setTransactions: (transactions: any[]) => void;
  addTransaction: (transaction: any) => void;
}

export const useTransactionStore = create<TransactionState>((set) => ({
  transactions: [],
  setTransactions: (transactions) => set({ transactions }),
  addTransaction: (transaction) => set((state) => ({ transactions: [transaction, ...state.transactions] })),
}));
