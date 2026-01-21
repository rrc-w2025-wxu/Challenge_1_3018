
export interface Player {
  id: number;
  name: string;
  wins: number;
  losses: number;
  totalScore: number;
}

import playersData from "../../data.json";

export function PlayersCount(): Player[] {
  return playersData.filter((p) => p.wins + p.losses > 0);
}
