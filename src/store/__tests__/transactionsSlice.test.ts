import reducer, { addTransaction, balanceCents } from "../transactionsSlice";

describe("transactionsSlice", () => {
  it("calculates the balance by adding income and expenses", () => {
    expect(balanceCents([
      { id: "1", title: "A", amountCents: 10000, category: "Income", date: "2026-12-01" },
      { id: "2", title: "B", amountCents: -2500, category: "Expense", date: "2026-12-02" },
    ])).toBe(7500);
  });

  it("adds a transaction to the state", () => {
    const state = reducer({ items: [] }, addTransaction({ id: "9", title: "Test", amountCents: 100, category: "Income", date: "2026-12-05" }));
    expect(state.items).toHaveLength(1);
  });
});
