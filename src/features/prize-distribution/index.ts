import type { PrizeTier } from "../../entities/quest";

export const mockPrizes: PrizeTier[] = [
  {
    id: "1",
    winners: 5,
    amount: 1000,
    description: "5 winners - $1.000",
  },
  {
    id: "2",
    winners: 20,
    amount: 250,
    description: "20 winners - $250",
  },
  {
    id: "3",
    winners: 75,
    amount: 100,
    description: "75 winners - $100",
  },
  {
    id: "4",
    winners: 200,
    amount: 50,
    description: "200 winners - $50",
  },
];
