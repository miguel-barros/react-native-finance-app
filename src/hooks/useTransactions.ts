import { useQuery } from "@tanstack/react-query";
import type { Transaction } from "../types";

// mock fetcher on purpose, so the loading state is wired up like it would be against a real API
async function fetchTransactionsMock(): Promise<Transaction[]> {
  return [
    { id: "remote-1", title: "Freelance gig (mock)", amountCents: 120000, category: "Income", date: "2026-12-10" },
  ];
}

export function useTransactions() {
  return useQuery({ queryKey: ["transactions"], queryFn: fetchTransactionsMock });
}
