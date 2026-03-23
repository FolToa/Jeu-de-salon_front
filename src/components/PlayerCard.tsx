import type { Player } from "../types/player";
import "../styles/PlayerCard.css";

type PlayerCardProps = {
  player: Player;
};

export function PlayerCard({ player }: PlayerCardProps) {
  const getRankColor = (rank: number) => {
    if (rank === 1) return 'bg-yellow-400 text-yellow-900';
    if (rank === 2) return 'bg-gray-300 text-gray-900';
    if (rank === 3) return 'bg-orange-400 text-orange-900';
    return 'bg-white/90 text-gray-900';
  };

  return (
    <div className={`${getRankColor(player.rank)} rounded-2xl p-6 shadow-lg backdrop-blur-sm transition-transform hover:scale-105`}>
      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold">#{player.rank}</span>
        </div>
        <h3 className="text-xl font-bold text-center">{player.name}</h3>
        <div className="text-center">
          <p className="text-sm opacity-70 mb-1">Score</p>
          <p className="text-3xl font-bold">{player.score}</p>
        </div>
      </div>
    </div>
  );
}


export default PlayerCard;