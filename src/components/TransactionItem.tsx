import { StyleSheet, Text, View } from "react-native";
import type { Transaction } from "../types";

export function formatBRL(cents: number): string {
  return (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function TransactionItem({ transaction }: { transaction: Transaction }) {
  const positive = transaction.amountCents >= 0;
  return (
    <View style={styles.row}>
      <View>
        <Text style={styles.title}>{transaction.title}</Text>
        <Text style={styles.meta}>{transaction.category} · {transaction.date}</Text>
      </View>
      <Text style={positive ? styles.positive : styles.negative}>{formatBRL(transaction.amountCents)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 12 },
  title: { fontSize: 16, fontWeight: "600" },
  meta: { color: "#64748b" },
  positive: { color: "#16a34a", fontWeight: "700" },
  negative: { color: "#dc2626", fontWeight: "700" },
});
