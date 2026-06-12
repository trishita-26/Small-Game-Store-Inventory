import { Link } from 'react-router-dom';
import { Home, Gamepad2 } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in">
      <div className="relative mb-8">
        <div className="text-[120px] font-extrabold text-slate-800 select-none leading-none">
          404
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="rounded-full bg-slate-800 p-5 ring-1 ring-slate-700">
            <Gamepad2 className="h-10 w-10 text-violet-400" />
          </div>
        </div>
      </div>
      <h1 className="text-2xl font-bold text-slate-100 mb-2">Page not found</h1>
      <p className="text-slate-400 text-sm mb-8 max-w-xs">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="btn-primary btn-lg">
        <Home className="h-5 w-5" />
        Back to Catalog
      </Link>
    </div>
  );
}
