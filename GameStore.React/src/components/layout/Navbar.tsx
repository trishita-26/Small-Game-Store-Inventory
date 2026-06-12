import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Gamepad2, PlusCircle, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-slate-100 hover:text-violet-400 transition-colors"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 shadow-lg shadow-violet-900/50">
              <Gamepad2 className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight">
              Game<span className="text-gradient">Store</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden sm:flex items-center gap-1">
            <NavLink
              to="/"
              end
              className={({ isActive }: { isActive: boolean }) =>
                `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-violet-400 bg-violet-500/10'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                }`
              }
            >
              Catalog
            </NavLink>
            <button
              id="nav-add-game"
              onClick={() => navigate('/games/new')}
              className="btn-primary btn-sm ml-2"
            >
              <PlusCircle className="h-4 w-4" />
              Add Game
            </button>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="sm:hidden btn-ghost p-2"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="sm:hidden border-t border-slate-800 bg-slate-950/95 px-4 py-3 space-y-2 animate-slide-down">
          <NavLink
            to="/"
            end
            onClick={() => setMobileOpen(false)}
            className={({ isActive }: { isActive: boolean }) =>
              `block px-3 py-2 rounded-lg text-sm font-medium ${
                isActive ? 'text-violet-400 bg-violet-500/10' : 'text-slate-300 hover:bg-slate-800'
              }`
            }
          >
            Catalog
          </NavLink>
          <button
            onClick={() => { navigate('/games/new'); setMobileOpen(false); }}
            className="btn-primary btn-sm w-full justify-center"
          >
            <PlusCircle className="h-4 w-4" />
            Add Game
          </button>
        </div>
      )}
    </header>
  );
}
