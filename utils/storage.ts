import * as SecureStore from "expo-secure-store";

export const save = async (k: string, v: any) =>
  await SecureStore.setItemAsync(k, JSON.stringify(v));

export const load = async (k: string, fallback: any) => {
  const result = await SecureStore.getItemAsync(k);
  return result ? JSON.parse(result) : fallback;
};

export const initDailySpins = async () => {
  const today = new Date().toDateString();
  const lastDay = await load("day", null);

  if (lastDay !== today) {
    await save("day", today);
    await save("spins", 10);
  }
};
