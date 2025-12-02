import { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { load } from "../utils/storage";

export default function WalletScreen() {
  const [coins, setCoins] = useState(0);

  useEffect(() => {
    load("coins", 0).then(setCoins);
  }, []);

  const rupees = coins / 1000;
  const canWithdraw = rupees >= 10;

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 26 }}>💰 Wallet</Text>
      <Text style={{ marginTop: 20, fontSize: 22 }}>Coins: {coins}</Text>
      <Text style={{ marginTop: 5, fontSize: 20 }}>
        Value: ₹{rupees.toFixed(2)}
      </Text>
      <Text style={{ marginTop: 20, fontSize: 18 }}>
        Min Withdrawal: ₹10
      </Text>
      {!canWithdraw && (
        <Text style={{ marginTop: 10, color: "red" }}>
          Earn more to withdraw!
        </Text>
      )}
    </View>
  );
}
