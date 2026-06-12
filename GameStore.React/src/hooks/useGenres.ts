import { useEffect, useState } from 'react';
import { genresService } from '../services/genresService';
import type { Genre } from '../types';

export function useGenres() {
  const [genres, setGenres] = useState<Genre[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    genresService
      .getAll()
      .then(setGenres)
      .catch((err) =>
        setError(err instanceof Error ? err.message : 'Failed to load genres')
      )
      .finally(() => setLoading(false));
  }, []);

  return { genres, loading, error };
}
