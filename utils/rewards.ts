export const getReward = (): number => {
  const table = [
    { points: 10, weight: 25 },
    { points: 20, weight: 25 },
    { points: 30, weight: 12.5 },
    { points: 40, weight: 12.5 },
    { points: 50, weight: 10 },
    { points: 60, weight: 10 },
    { points: 100, weight: 5 },
  ];

  const total = table.reduce((a, b) => a + b.weight, 0);
  let random = Math.random() * total;

  for (const item of table) {
    if (random < item.weight) return item.points;
    random -= item.weight;
  }
  return 10;
};
