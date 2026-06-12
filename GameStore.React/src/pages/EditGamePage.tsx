import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Edit2, AlertCircle } from 'lucide-react';
import { gamesService } from '../services/gamesService';
import { useGenres } from '../hooks/useGenres';
import type { GameDetails } from '../types';
import { GameForm } from '../components/games/GameForm';
import { Spinner } from '../components/ui/Spinner';

export function EditGamePage() {
  const { id } = useParams<{ id: string }>();
  const { genres, loading: genresLoading } = useGenres();
  const [game, setGame] = useState<GameDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    gamesService
      .getById(Number(id))
      .then(setGame)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load game'))
      .finally(() => setLoading(false));
  }, [id]);

  const isLoading = loading || genresLoading;

  return (
    <>
      <div className="mb-8 text-center">
        <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-indigo-600/20 ring-1 ring-indigo-500/30 mb-4">
          <Edit2 className="h-7 w-7 text-indigo-400" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Edit <span className="text-gradient">Game</span>
        </h1>
        {game && (
          <p className="text-slate-400 text-sm mt-1">
            Editing:{' '}
            <span className="text-slate-200 font-medium">{game.name}</span>
          </p>
        )}
      </div>

      {isLoading && <Spinner label="Loading…" />}

      {!isLoading && error && (
        <div className="flex items-center gap-3 rounded-xl border border-rose-500/30 bg-rose-950/30 px-5 py-4 text-rose-300 max-w-lg mx-auto">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <div>
            <p className="font-medium text-sm">Could not load game</p>
            <p className="text-xs text-rose-400">{error}</p>
          </div>
          <Link to="/" className="ml-auto btn-secondary btn-sm">← Back</Link>
        </div>
      )}

      {!isLoading && !error && game && (
        <GameForm genres={genres} initialData={game} mode="edit" />
      )}
    </>
  );
}
