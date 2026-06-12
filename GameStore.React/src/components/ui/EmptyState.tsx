import { Gamepad2, type LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: LucideIcon;
  action?: React.ReactNode;
}

export function EmptyState({
  title = 'No games found',
  description = 'Try adjusting your search or filters, or add a new game.',
  icon: Icon = Gamepad2,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
      <div className="mb-6 rounded-full bg-slate-800 p-6 ring-1 ring-slate-700">
        <Icon className="h-10 w-10 text-violet-400" />
      </div>
      <h3 className="text-xl font-semibold text-slate-200 mb-2">{title}</h3>
      <p className="text-sm text-slate-400 max-w-xs mb-6">{description}</p>
      {action}
    </div>
  );
}
