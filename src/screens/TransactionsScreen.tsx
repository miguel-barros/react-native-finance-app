import { FlatList, StyleSheet, Text, View } from "react-native";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { TransactionItem } from "../components/TransactionItem";
import { useTransactions } from "../hooks/useTransactions";

export function TransactionsScreen() {
  const local = useSelector((s: RootState) => s.transactions.items);
  const remote = useTransactions();
  const items = [...local, ...(remote.data ?? [])];
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Transactions</Text>
      {remote.isLoading ? <Text>Syncing (mock)…</Text> : null}
      <FlatList data={items} keyExtractor={(t) => t.id} renderItem={({ item }) => <TransactionItem transaction={item} />} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  title: { fontSize: 24, fontWeight: "800", marginBottom: 12 },
});
