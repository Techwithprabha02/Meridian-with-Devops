import { useState } from 'react';
import { RotateCcw, SlidersHorizontal } from 'lucide-react';

export default function FilterSidebar({
  groups,
  values,
  onChange,
  onReset,
  activeCount = 0
}) {
  const [mobileExpanded, setMobileExpanded] = useState(false);

  return (
    <aside className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setMobileExpanded((prev) => !prev)}
          className="lg:pointer-events-none flex items-center gap-2 text-sm font-semibold text-slate-950 cursor-pointer lg:cursor-default"
          aria-expanded={mobileExpanded}
        >
          <SlidersHorizontal className="w-4 h-4 text-violet-700" aria-hidden="true" />
          <span>Filters{activeCount > 0 ? ` (${activeCount})` : ''}</span>
        </button>

        <div className="flex items-center gap-3">
          {activeCount > 0 && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 text-xs font-medium text-violet-700 hover:text-violet-900 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileExpanded((prev) => !prev)}
            className="lg:hidden text-xs font-medium text-slate-600 underline cursor-pointer"
          >
            {mobileExpanded ? 'Hide' : 'Show'}
          </button>
        </div>
      </div>

      <div
        className={`${
          mobileExpanded ? 'block' : 'hidden'
        } lg:block mt-5 pt-5 border-t border-slate-100 space-y-6`}
      >
        {groups.map((group) => (
          <div key={group.key} className="space-y-2.5">
            <label
              htmlFor={group.type === 'select' ? `filter-${group.key}` : undefined}
              className="block text-xs font-semibold text-slate-900"
            >
              {group.label}
            </label>

            {group.type === 'select' ? (
              <select
                id={`filter-${group.key}`}
                value={values[group.key] || ''}
                onChange={(e) => onChange(group.key, e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-violet-600"
              >
                {group.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : (
              <div className="space-y-1.5">
                {group.options.map((option) => {
                  const selected = (values[group.key] || '') === option.value;
                  return (
                    <button
                      key={option.value || 'all'}
                      type="button"
                      onClick={() => onChange(group.key, option.value)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                        selected
                          ? 'bg-slate-900 text-white font-medium'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}
