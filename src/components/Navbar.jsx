import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LogOut, Menu, User, X } from 'lucide-react';
import { useMeridian } from '../context/MeridianContext.jsx';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalSavedCount, currentUser, logoutUser } = useMeridian();
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }) =>
    `whitespace-nowrap shrink-0 text-sm font-medium transition-colors py-1 border-b-2 ${
      isActive
        ? 'text-slate-950 border-violet-700'
        : 'text-slate-600 border-transparent hover:text-slate-950 hover:border-slate-300'
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
      isActive
        ? 'bg-slate-100 text-slate-950'
        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
    }`;

  const handleLogout = () => {
    logoutUser();
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0"
          onClick={() => setMobileOpen(false)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="24" height="24" rx="6" fill="#0F172A" />
            <path
              d="M12 4.5L15.2 12L12 19.5L8.8 12L12 4.5Z"
              fill="#7C3AED"
            />
            <circle cx="12" cy="12" r="2" fill="#FFFFFF" />
          </svg>
          <span>Meridian</span>
        </Link>

        {/* Zone 2: Primary navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/jobs" className={navLinkClass}>
            Find Jobs
          </NavLink>
          <NavLink to="/internships" className={navLinkClass}>
            Internships
          </NavLink>
          <NavLink to="/saved" className={navLinkClass}>
            Saved Jobs{totalSavedCount > 0 ? ` (${totalSavedCount})` : ''}
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>
        </nav>

        {/* Zone 3: Auth action */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          {currentUser ? (
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 whitespace-nowrap max-w-[160px] truncate">
                <User className="w-4 h-4 text-violet-700 shrink-0" />
                <span className="truncate">{currentUser.name}</span>
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-slate-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Log out</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-slate-950 transition-colors whitespace-nowrap shrink-0"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-violet-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          <NavLink to="/" end className={mobileLinkClass} onClick={() => setMobileOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/jobs" className={mobileLinkClass} onClick={() => setMobileOpen(false)}>
            Find Jobs
          </NavLink>
          <NavLink
            to="/internships"
            className={mobileLinkClass}
            onClick={() => setMobileOpen(false)}
          >
            Internships
          </NavLink>
          <NavLink to="/saved" className={mobileLinkClass} onClick={() => setMobileOpen(false)}>
            Saved Jobs{totalSavedCount > 0 ? ` (${totalSavedCount})` : ''}
          </NavLink>
          <NavLink to="/about" className={mobileLinkClass} onClick={() => setMobileOpen(false)}>
            About Us
          </NavLink>

          <div className="pt-3 mt-3 border-t border-slate-200 flex flex-col gap-2">
            {currentUser ? (
              <>
                <div className="px-3 py-2 text-sm font-medium text-slate-700 flex items-center gap-2">
                  <User className="w-4 h-4 text-violet-700" />
                  <span>Signed in as {currentUser.name}</span>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log out</span>
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="text-center px-4 py-2.5 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="text-center px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-violet-700 rounded-lg"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
