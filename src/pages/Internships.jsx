import { useMemo, useState } from 'react';
import { GraduationCap } from 'lucide-react';
import SearchBar from '../components/SearchBar.jsx';
import FilterSidebar from '../components/FilterSidebar.jsx';
import InternshipCard from '../components/InternshipCard.jsx';
import { internshipsData } from '../data/internships.js';

const INITIAL_FILTERS = {
  compensation: '',
  workMode: '',
  duration: '',
  domain: ''
};

export default function Internships() {
  const [query, setQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  const uniqueDomains = useMemo(
    () => Array.from(new Set(internshipsData.map((item) => item.domain))).sort(),
    []
  );

  const filterGroups = useMemo(
    () => [
      {
        key: 'compensation',
        label: 'Stipend Type',
        type: 'buttons',
        options: [
          { label: 'All Internships', value: '' },
          { label: 'Paid', value: 'paid' },
          { label: 'Unpaid', value: 'unpaid' }
        ]
      },
      {
        key: 'workMode',
        label: 'Work Mode',
        type: 'buttons',
        options: [
          { label: 'All Modes', value: '' },
          { label: 'Remote', value: 'Remote' },
          { label: 'Hybrid', value: 'Hybrid' },
          { label: 'On-site', value: 'On-site' }
        ]
      },
      {
        key: 'duration',
        label: 'Duration',
        type: 'buttons',
        options: [
          { label: 'Any Duration', value: '' },
          { label: '2 Months', value: '2 Months' },
          { label: '3 Months', value: '3 Months' },
          { label: '6 Months', value: '6 Months' }
        ]
      },
      {
        key: 'domain',
        label: 'Domain',
        type: 'select',
        options: [
          { label: 'All Domains', value: '' },
          ...uniqueDomains.map((d) => ({ label: d, value: d }))
        ]
      }
    ],
    [uniqueDomains]
  );

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setQuery('');
    setLocationQuery('');
    setFilters(INITIAL_FILTERS);
  };

  const filteredInternships = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    const locLower = locationQuery.trim().toLowerCase();

    return internshipsData.filter((item) => {
      if (qLower) {
        const matchesKeyword =
          item.title.toLowerCase().includes(qLower) ||
          item.company.toLowerCase().includes(qLower) ||
          item.domain.toLowerCase().includes(qLower) ||
          item.skills.some((skill) => skill.toLowerCase().includes(qLower));
        if (!matchesKeyword) return false;
      }

      if (locLower) {
        const matchesLocation =
          item.location.toLowerCase().includes(locLower) ||
          item.workMode.toLowerCase().includes(locLower);
        if (!matchesLocation) return false;
      }

      if (filters.compensation === 'paid' && !item.isPaid) return false;
      if (filters.compensation === 'unpaid' && item.isPaid) return false;
      if (filters.workMode && item.workMode !== filters.workMode) return false;
      if (filters.duration && item.duration !== filters.duration) return false;
      if (filters.domain && item.domain !== filters.domain) return false;

      return true;
    });
  }, [query, locationQuery, filters]);

  const activeFilterCount =
    Object.values(filters).filter(Boolean).length +
    (query.trim() ? 1 : 0) +
    (locationQuery.trim() ? 1 : 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="space-y-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">Internships</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Explore {internshipsData.length} sample internships for students and early-career
            talent.
          </p>
        </div>

        <SearchBar
          query={query}
          location={locationQuery}
          onQueryChange={setQuery}
          onLocationChange={setLocationQuery}
          onSubmit={() => {}}
          queryPlaceholder="Internship title, domain, skills, or company"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-3">
          <FilterSidebar
            groups={filterGroups}
            values={filters}
            onChange={handleFilterChange}
            onReset={handleReset}
            activeCount={activeFilterCount}
          />
        </div>

        <div className="lg:col-span-9 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-200">
            <p className="text-sm text-slate-600">
              Showing{' '}
              <span className="font-semibold text-slate-950 font-mono tabular-nums">
                {filteredInternships.length}
              </span>{' '}
              of{' '}
              <span className="font-mono tabular-nums">{internshipsData.length}</span>{' '}
              sample internships
            </p>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-semibold text-violet-700 hover:text-violet-900 cursor-pointer"
              >
                Clear all filters
              </button>
            )}
          </div>

          {filteredInternships.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredInternships.map((internship) => (
                <InternshipCard key={internship.id} internship={internship} />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
                <GraduationCap className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h2 className="text-lg font-semibold text-slate-950">
                  No matching internships found
                </h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Broaden your domain, duration, or stipend filter to view more student
                  opportunities.
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 bg-slate-900 hover:bg-violet-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Reset all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
