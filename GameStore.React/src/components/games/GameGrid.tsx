import type { GameSummary } from '../../types';
import { GameCard } from './GameCard';

interface GameGridProps {
  games: GameSummary[];
  onDeleted: (id: number) => void;
}

export function GameGrid({ games, onDeleted }: GameGridProps) {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
      role="list"
      aria-label="Game catalog"
    >
      {games.map((game) => (
        <div key={game.id} role="listitem">
          <GameCard game={game} onDeleted={onDeleted} />
        </div>
      ))}
    </div>
  );
}
