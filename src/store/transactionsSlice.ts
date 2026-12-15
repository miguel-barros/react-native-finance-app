import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Transaction } from "../types";

export interface TransactionsState { items: Transaction[]; }

const initialState: TransactionsState = {
  items: [
    { id: "1", title: "Salary (mock)", amountCents: 500000, category: "Income", date: "2026-12-01" },
    { id: "2", title: "Groceries (mock)", amountCents: -45000, category: "Food", date: "2026-12-03" },
  ],
};

export function balanceCents(items: Transaction[]): number {
  return items.reduce((sum, t) => sum + t.amountCents, 0);
}

const transactionsSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    addTransaction(state, action: PayloadAction<Transaction>) { state.items.push(action.payload); },
    removeTransaction(state, action: PayloadAction<string>) {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
  },
});

export const { addTransaction, removeTransaction } = transactionsSlice.actions;
export default transactionsSlice.reducer;
