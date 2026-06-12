import { PlusCircle } from 'lucide-react';
import { useGenres } from '../hooks/useGenres';
import { GameForm } from '../components/games/GameForm';
import { Spinner } from '../components/ui/Spinner';

export function AddGamePage() {
  const { genres, loading } = useGenres();

  return (
    <>
      <div className="mb-8 text-center">
        <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-violet-600/20 ring-1 ring-violet-500/30 mb-4">
          <PlusCircle className="h-7 w-7 text-violet-400" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Add New <span className="text-gradient">Game</span>
        </h1>
        <p className="text-slate-400 text-sm mt-1">Fill in the details below to add a game to the catalog.</p>
      </div>

      {loading ? (
        <Spinner label="Loading genres…" />
      ) : (
        <GameForm genres={genres} mode="create" />
      )}
    </>
  );
}
