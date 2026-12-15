import { useState } from "react";
import { Button, View } from "react-native";
import { Provider } from "react-redux";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { store } from "./src/store/store";
import { HomeScreen } from "./src/screens/HomeScreen";
import { TransactionsScreen } from "./src/screens/TransactionsScreen";

const queryClient = new QueryClient();

export default function App() {
  const [screen, setScreen] = useState<"home" | "transactions">("home");
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <View style={{ flex: 1 }}>
          {screen === "home" ? <HomeScreen /> : <TransactionsScreen />}
          <Button title={screen === "home" ? "View transactions" : "Back"} onPress={() => setScreen(screen === "home" ? "transactions" : "home")} />
        </View>
      </QueryClientProvider>
    </Provider>
  );
}
