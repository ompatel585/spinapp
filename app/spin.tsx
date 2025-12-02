import { useEffect, useState } from "react";
import { View, Text, Button, Alert } from "react-native";
import { getReward } from "../utils/rewards";
import { load, save } from "../utils/storage";
import { router } from "expo-router";

export default function SpinScreen() {
  const [spins, setSpins] = useState(0);
  const [lastReward, setLastReward] = useState<number | null>(null);

  useEffect(() => {
    load("spins", 10).then(setSpins);
  }, []);

  const handleSpin = async () => {
    if (spins <= 0) {
      Alert.alert("No spins left", "Come back tomorrow!");
      return;
    }

    const reward = getReward();
    const coins = await load("coins", 0);
    await save("coins", coins + reward);

    const updated = spins - 1;
    await save("spins", updated);
    setSpins(updated);
    setLastReward(reward);
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 22 }}>Spins left: {spins}</Text>
      {lastReward !== null && (
        <Text style={{ marginVertical: 15, fontSize: 26 }}>
          🥳 You won {lastReward} coins!
        </Text>
      )}
      <Button title="Spin Now" onPress={handleSpin} />
      <View style={{ marginTop: 20 }} />
      <Button title="Back" onPress={() => router.back()} />
    </View>
  );
}
