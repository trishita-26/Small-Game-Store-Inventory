import { useEffect, useState, useCallback } from 'react';
import { gamesService } from '../services/gamesService';
import type { GameSummary } from '../types';

export function useGames() {
  const [games, setGames] = useState<GameSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchGames = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await gamesService.getAll();
      setGames(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load games');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGames();
  }, [fetchGames]);

  const removeGame = useCallback((id: number) => {
    setGames((prev) => prev.filter((g) => g.id !== id));
  }, []);

  return { games, loading, error, refetch: fetchGames, removeGame };
}
