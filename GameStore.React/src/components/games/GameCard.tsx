import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit2, Trash2, DollarSign, Calendar, ChevronRight } from 'lucide-react';
import type { GameSummary } from '../../types';
import { Badge } from '../ui/Badge';
import { gamesService } from '../../services/gamesService';
import { useToast } from '../../context/ToastContext';
import { Modal } from '../ui/Modal';

interface GameCardProps {
  game: GameSummary;
  onDeleted: (id: number) => void;
}

export function GameCard({ game, onDeleted }: GameCardProps) {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await gamesService.remove(game.id);
      onDeleted(game.id);
      toast(`"${game.name}" was deleted.`, 'success');
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Delete failed', 'error');
    } finally {
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  const formattedDate = new Date(game.releaseDate).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });

  return (
    <>
      <article
        className="card group flex flex-col h-full overflow-hidden
                   hover:border-violet-500/40 hover:shadow-lg hover:shadow-violet-900/20
                   transition-all duration-300 animate-fade-in"
      >
        {/* Color banner */}
        <div className="h-1.5 w-full bg-gradient-to-r from-violet-600 via-indigo-500 to-violet-600 opacity-70 group-hover:opacity-100 transition-opacity" />

        <div className="flex flex-col flex-1 p-5">
          {/* Genre badge + price */}
          <div className="flex items-start justify-between gap-3 mb-3">
            <Badge label={game.genre} />
            <span className="flex items-center gap-1 text-emerald-400 font-bold text-sm shrink-0">
              <DollarSign className="h-3.5 w-3.5" />
              {game.price.toFixed(2)}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-base font-semibold text-slate-100 leading-snug mb-1 line-clamp-2 group-hover:text-violet-300 transition-colors">
            {game.name}
          </h3>

          {/* Release date */}
          <p className="flex items-center gap-1.5 text-xs text-slate-500 mt-auto pt-3">
            <Calendar className="h-3.5 w-3.5" />
            {formattedDate}
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between border-t border-slate-700/50 px-5 py-3 bg-slate-900/30">
          <button
            id={`view-game-${game.id}`}
            onClick={() => navigate(`/games/${game.id}`)}
            className="flex items-center gap-1 text-xs text-slate-400 hover:text-violet-400 transition-colors"
          >
            View details <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <div className="flex items-center gap-1">
            <button
              id={`edit-game-${game.id}`}
              onClick={() => navigate(`/games/${game.id}/edit`)}
              className="btn-ghost btn-sm p-2"
              aria-label={`Edit ${game.name}`}
            >
              <Edit2 className="h-4 w-4" />
            </button>
            <button
              id={`delete-game-${game.id}`}
              onClick={() => setShowDeleteModal(true)}
              className="btn-ghost btn-sm p-2 text-slate-400 hover:text-rose-400"
              aria-label={`Delete ${game.name}`}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </article>

      {/* Delete confirmation modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Game"
        maxWidth="sm"
      >
        <p className="text-slate-300 text-sm mb-6">
          Are you sure you want to delete{' '}
          <span className="font-semibold text-slate-100">"{game.name}"</span>?
          This action cannot be undone.
        </p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={() => setShowDeleteModal(false)}
            className="btn-secondary"
            disabled={deleting}
          >
            Cancel
          </button>
          <button
            id={`confirm-delete-${game.id}`}
            onClick={handleDelete}
            className="btn-danger"
            disabled={deleting}
          >
            {deleting ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </Modal>
    </>
  );
}
