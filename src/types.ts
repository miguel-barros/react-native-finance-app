export interface Transaction {
  id: string;
  title: string;
  amountCents: number; // positive = income, negative = expense
  category: string;
  date: string; // ISO
}
