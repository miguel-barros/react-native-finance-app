import { StyleSheet, Text, View } from "react-native";
import { useSelector } from "react-redux";
import { balanceCents } from "../store/transactionsSlice";
import type { RootState } from "../store/store";
import { formatBRL } from "../components/TransactionItem";

export function HomeScreen() {
  const items = useSelector((s: RootState) => s.transactions.items);
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Balance (mock)</Text>
      <Text style={styles.balance}>{formatBRL(balanceCents(items))}</Text>
      <Text style={styles.meta}>{items.length} local transactions</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: "center" },
  label: { color: "#64748b" },
  balance: { fontSize: 36, fontWeight: "800", marginVertical: 8 },
  meta: { color: "#64748b" },
});
