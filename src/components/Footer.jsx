import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800/80">
          <div className="md:col-span-2 space-y-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <rect width="24" height="24" rx="6" fill="#1E293B" />
                <path d="M12 4.5L15.2 12L12 19.5L8.8 12L12 4.5Z" fill="#8B5CF6" />
                <circle cx="12" cy="12" r="2" fill="#FFFFFF" />
              </svg>
              <span>Meridian</span>
            </Link>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Your Career Journey Starts Here. Meridian helps students, freshers, and
              professionals explore full-time roles and internships in one focused workspace.
            </p>
            <p className="text-xs text-slate-500">
              Demo notice: All jobs, internships, and companies shown on Meridian are sample
              listings created for portfolio and search exploration.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Explore</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/jobs" className="text-slate-400 hover:text-white transition-colors">
                  Find Jobs
                </Link>
              </li>
              <li>
                <Link
                  to="/internships"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Internships
                </Link>
              </li>
              <li>
                <Link to="/saved" className="text-slate-400 hover:text-white transition-colors">
                  Saved Listings
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Account</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/login" className="text-slate-400 hover:text-white transition-colors">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="text-slate-400 hover:text-white transition-colors">
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-white transition-colors">
                  Contact Meridian
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Meridian Career Platform. Sample Demo Application.</p>
          <p>Bookmarks and preferences are saved locally in your browser.</p>
        </div>
      </div>
    </footer>
  );
}
