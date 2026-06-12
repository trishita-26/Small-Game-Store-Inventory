import { Filter } from 'lucide-react';
import type { Genre } from '../../types';

interface GenreFilterProps {
  genres: Genre[];
  selected: string;
  onChange: (genre: string) => void;
}

export function GenreFilter({ genres, selected, onChange }: GenreFilterProps) {
  return (
    <div className="flex items-center gap-2 flex-wrap" role="group" aria-label="Filter by genre">
      <span className="flex items-center gap-1.5 text-xs font-medium text-slate-400 shrink-0">
        <Filter className="h-3.5 w-3.5" />
        Genre
      </span>

      {/* All pill */}
      <button
        id="genre-filter-all"
        onClick={() => onChange('')}
        className={`px-3 py-1 rounded-full text-xs font-medium border transition-all duration-150 ${
          selected === ''
            ? 'bg-violet-600 border-violet-500 text-white shadow-md shadow-violet-900/30'
            : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-violet-500/50 hover:text-slate-200'
        }`}
      >
        All
      </button>

      {genres.map((g) => (
        <button
          key={g.id}
          id={`genre-filter-${g.id}`}
          onClick={() => onChange(g.name)}
          className={`px-3 py-1 rounded-full text-xs font-medium border transition-all duration-150 ${
            selected === g.name
              ? 'bg-violet-600 border-violet-500 text-white shadow-md shadow-violet-900/30'
              : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-violet-500/50 hover:text-slate-200'
          }`}
        >
          {g.name}
        </button>
      ))}
    </div>
  );
}
