import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, AlertCircle } from 'lucide-react';
import { useGames } from '../hooks/useGames';
import { useGenres } from '../hooks/useGenres';
import { GameGrid } from '../components/games/GameGrid';
import { SearchBar } from '../components/filters/SearchBar';
import { GenreFilter } from '../components/filters/GenreFilter';
import { Spinner } from '../components/ui/Spinner';
import { EmptyState } from '../components/ui/EmptyState';

export function HomePage() {
  const navigate = useNavigate();
  const { games, loading, error, removeGame, refetch } = useGames();
  const { genres } = useGenres();
  const [search, setSearch] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');

  const filtered = useMemo(() => {
    let result = games;
    if (selectedGenre) {
      result = result.filter((g) => g.genre === selectedGenre);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter((g) => g.name.toLowerCase().includes(q));
    }
    return result;
  }, [games, search, selectedGenre]);

  return (
    <>
      {/* Hero header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-1">
          Game <span className="text-gradient">Catalog</span>
        </h1>
        <p className="text-slate-400 text-sm">
          {loading ? 'Loading…' : `${games.length} game${games.length !== 1 ? 's' : ''} in the store`}
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
        <div className="w-full sm:w-72">
          <SearchBar value={search} onChange={setSearch} />
        </div>
        <div className="flex-1">
          <GenreFilter genres={genres} selected={selectedGenre} onChange={setSelectedGenre} />
        </div>
        <button
          id="add-game-btn"
          onClick={() => navigate('/games/new')}
          className="btn-primary shrink-0 hidden sm:inline-flex"
        >
          <PlusCircle className="h-4 w-4" />
          Add Game
        </button>
      </div>

      {/* States */}
      {loading && <Spinner label="Loading games…" />}

      {!loading && error && (
        <div className="flex items-center gap-3 rounded-xl border border-rose-500/30 bg-rose-950/30 px-5 py-4 text-rose-300 animate-fade-in">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <div>
            <p className="font-medium text-sm">Failed to load games</p>
            <p className="text-xs text-rose-400 mt-0.5">{error}</p>
          </div>
          <button onClick={refetch} className="ml-auto btn-secondary btn-sm">
            Retry
          </button>
        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <EmptyState
          title={search || selectedGenre ? 'No matches found' : 'No games yet'}
          description={
            search || selectedGenre
              ? 'Try a different search term or genre filter.'
              : 'Get started by adding your first game.'
          }
          action={
            !search && !selectedGenre ? (
              <button
                id="empty-add-game"
                onClick={() => navigate('/games/new')}
                className="btn-primary"
              >
                <PlusCircle className="h-4 w-4" />
                Add Your First Game
              </button>
            ) : undefined
          }
        />
      )}

      {!loading && !error && filtered.length > 0 && (
        <GameGrid games={filtered} onDeleted={removeGame} />
      )}
    </>
  );
}
