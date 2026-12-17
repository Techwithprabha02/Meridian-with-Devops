import { MapPin, Search, X } from 'lucide-react';

export default function SearchBar({
  query,
  location,
  onQueryChange,
  onLocationChange,
  onSubmit,
  queryPlaceholder = 'Job title, skills, or company',
  locationPlaceholder = 'City, state, or Remote',
  submitLabel = 'Search'
}) {
  const handleFormSubmit = (e) => {
    e.preventDefault();
    onSubmit?.({ query, location });
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      className="bg-white border border-slate-200 rounded-xl p-2 shadow-sm flex flex-col md:flex-row items-stretch md:items-center gap-2"
    >
      <div className="flex-1 flex items-center gap-2.5 px-3 py-2 rounded-lg focus-within:bg-slate-50 transition-colors">
        <Search className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={queryPlaceholder}
          aria-label="Search by title, skills, or company"
          className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => onQueryChange('')}
            aria-label="Clear search text"
            className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="hidden md:block w-px h-7 bg-slate-200 shrink-0" aria-hidden="true" />
      <div className="md:hidden h-px bg-slate-200" aria-hidden="true" />

      <div className="flex-1 md:max-w-xs flex items-center gap-2.5 px-3 py-2 rounded-lg focus-within:bg-slate-50 transition-colors">
        <MapPin className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
        <input
          type="text"
          value={location}
          onChange={(e) => onLocationChange(e.target.value)}
          placeholder={locationPlaceholder}
          aria-label="Filter by location"
          className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
        />
        {location && (
          <button
            type="button"
            onClick={() => onLocationChange('')}
            aria-label="Clear location text"
            className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <button
        type="submit"
        className="px-6 py-2.5 bg-slate-900 hover:bg-violet-700 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        {submitLabel}
      </button>
    </form>
  );
}
