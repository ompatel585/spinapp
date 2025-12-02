import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { View, Text, Button } from "react-native";
import { initDailySpins, load } from "../utils/storage";

export default function HomeScreen() {
  const [spins, setSpins] = useState(10);

  useEffect(() => {
    initDailySpins().then(async () => {
      const s = await load("spins", 10);
      setSpins(s);
    });
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>
        Spins left today: {spins}
      </Text>

      <Link href="/spin" asChild>
        <Button title="Spin & Win" />
      </Link>

      <View style={{ marginTop: 10 }} />
      <Link href="/wallet" asChild>
        <Button title="Wallet" />
      </Link>
    </View>
  );
}
