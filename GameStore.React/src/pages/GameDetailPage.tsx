import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft, Edit2, Trash2, DollarSign, Calendar, Tag, AlertCircle,
} from 'lucide-react';
import { gamesService } from '../services/gamesService';
import { genresService } from '../services/genresService';
import type { GameDetails, Genre } from '../types';
import { Spinner } from '../components/ui/Spinner';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { useToast } from '../context/ToastContext';

export function GameDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [game, setGame] = useState<GameDetails | null>(null);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showDelete, setShowDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!id) return;
    Promise.all([
      gamesService.getById(Number(id)),
      genresService.getAll(),
    ])
      .then(([gameData, genreData]) => {
        setGame(gameData);
        setGenres(genreData);
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load game'))
      .finally(() => setLoading(false));
  }, [id]);

  const genreName = genres.find((g) => g.id === game?.genreId)?.name ?? '—';

  const handleDelete = async () => {
    if (!game) return;
    try {
      setDeleting(true);
      await gamesService.remove(game.id);
      toast(`"${game.name}" was deleted.`, 'success');
      navigate('/');
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Delete failed', 'error');
      setDeleting(false);
      setShowDelete(false);
    }
  };

  const formattedDate = game
    ? new Date(game.releaseDate).toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric',
      })
    : '';

  if (loading) return <Spinner label="Loading game…" />;

  if (error) {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-rose-500/30 bg-rose-950/30 px-5 py-4 text-rose-300 max-w-lg mx-auto mt-8">
        <AlertCircle className="h-5 w-5 shrink-0" />
        <div>
          <p className="font-medium text-sm">Could not load game</p>
          <p className="text-xs text-rose-400 mt-0.5">{error}</p>
        </div>
        <Link to="/" className="ml-auto btn-secondary btn-sm">← Back</Link>
      </div>
    );
  }

  if (!game) return null;

  return (
    <>
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-400 mb-6">
        <Link to="/" className="hover:text-violet-400 transition-colors">Catalog</Link>
        <span>/</span>
        <span className="text-slate-200 truncate">{game.name}</span>
      </nav>

      <div className="max-w-2xl mx-auto">
        {/* Header card */}
        <div className="card p-6 md:p-8 mb-4 animate-fade-in">
          {/* Top gradient bar */}
          <div className="h-1 w-full bg-gradient-to-r from-violet-600 to-indigo-500 rounded-full mb-6 -mt-8 md:-mt-8 mx-0" />

          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <Badge label={genreName} />
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 mt-3 leading-tight">
                {game.name}
              </h1>
            </div>
            <span className="text-2xl font-bold text-emerald-400 shrink-0">
              ${game.price.toFixed(2)}
            </span>
          </div>

          {/* Detail rows */}
          <div className="space-y-3 border-t border-slate-700/50 pt-5">
            <div className="flex items-center gap-3 text-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-700/50">
                <Tag className="h-4 w-4 text-violet-400" />
              </div>
              <span className="text-slate-400 w-28">Genre</span>
              <span className="text-slate-200 font-medium">{genreName}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-700/50">
                <DollarSign className="h-4 w-4 text-emerald-400" />
              </div>
              <span className="text-slate-400 w-28">Price</span>
              <span className="text-slate-200 font-medium">${game.price.toFixed(2)}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-700/50">
                <Calendar className="h-4 w-4 text-blue-400" />
              </div>
              <span className="text-slate-400 w-28">Released</span>
              <span className="text-slate-200 font-medium">{formattedDate}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            id="detail-back"
            onClick={() => navigate(-1)}
            className="btn-ghost"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
          <div className="flex gap-3 ml-auto">
            <button
              id="detail-edit"
              onClick={() => navigate(`/games/${game.id}/edit`)}
              className="btn-secondary"
            >
              <Edit2 className="h-4 w-4" />
              Edit Game
            </button>
            <button
              id="detail-delete"
              onClick={() => setShowDelete(true)}
              className="btn-danger"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* Delete modal */}
      <Modal isOpen={showDelete} onClose={() => setShowDelete(false)} title="Delete Game" maxWidth="sm">
        <p className="text-slate-300 text-sm mb-6">
          Are you sure you want to delete{' '}
          <span className="font-semibold text-slate-100">"{game.name}"</span>? This cannot be undone.
        </p>
        <div className="flex gap-3 justify-end">
          <button onClick={() => setShowDelete(false)} className="btn-secondary" disabled={deleting}>Cancel</button>
          <button id="confirm-detail-delete" onClick={handleDelete} className="btn-danger" disabled={deleting}>
            {deleting ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </Modal>
    </>
  );
}
