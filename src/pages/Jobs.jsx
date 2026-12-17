import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Briefcase } from 'lucide-react';
import SearchBar from '../components/SearchBar.jsx';
import FilterSidebar from '../components/FilterSidebar.jsx';
import JobCard from '../components/JobCard.jsx';
import { jobsData } from '../data/jobs.js';

const INITIAL_FILTERS = {
  location: '',
  jobType: '',
  experienceLevel: '',
  workMode: '',
  salaryMin: ''
};

export default function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [locationQuery, setLocationQuery] = useState(searchParams.get('location') || '');
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
    setLocationQuery(searchParams.get('location') || '');
  }, [searchParams]);

  const uniqueLocations = useMemo(
    () => Array.from(new Set(jobsData.map((j) => j.location))).sort(),
    []
  );

  const filterGroups = useMemo(
    () => [
      {
        key: 'location',
        label: 'Location',
        type: 'select',
        options: [
          { label: 'All Locations', value: '' },
          ...uniqueLocations.map((loc) => ({ label: loc, value: loc }))
        ]
      },
      {
        key: 'jobType',
        label: 'Job Type',
        type: 'buttons',
        options: [
          { label: 'All Types', value: '' },
          { label: 'Full-time', value: 'Full-time' },
          { label: 'Part-time', value: 'Part-time' },
          { label: 'Remote', value: 'Remote' }
        ]
      },
      {
        key: 'experienceLevel',
        label: 'Experience Level',
        type: 'buttons',
        options: [
          { label: 'All Levels', value: '' },
          { label: 'Entry Level', value: 'Entry Level' },
          { label: 'Mid Level', value: 'Mid Level' },
          { label: 'Senior Level', value: 'Senior Level' }
        ]
      },
      {
        key: 'workMode',
        label: 'Work Mode',
        type: 'buttons',
        options: [
          { label: 'All Work Modes', value: '' },
          { label: 'Remote', value: 'Remote' },
          { label: 'Hybrid', value: 'Hybrid' },
          { label: 'On-site', value: 'On-site' }
        ]
      },
      {
        key: 'salaryMin',
        label: 'Minimum Salary',
        type: 'select',
        options: [
          { label: 'Any Salary', value: '' },
          { label: '$60,000+', value: '60000' },
          { label: '$90,000+', value: '90000' },
          { label: '$120,000+', value: '120000' }
        ]
      }
    ],
    [uniqueLocations]
  );

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setQuery('');
    setLocationQuery('');
    setFilters(INITIAL_FILTERS);
    setSearchParams({});
  };

  const handleSearchSubmit = ({ query: nextQ, location: nextLoc }) => {
    const params = new URLSearchParams();
    if (nextQ.trim()) params.set('q', nextQ.trim());
    if (nextLoc.trim()) params.set('location', nextLoc.trim());
    setSearchParams(params);
  };

  const filteredJobs = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    const locLower = locationQuery.trim().toLowerCase();

    return jobsData.filter((job) => {
      if (qLower) {
        const matchesKeyword =
          job.title.toLowerCase().includes(qLower) ||
          job.company.toLowerCase().includes(qLower) ||
          job.domain.toLowerCase().includes(qLower) ||
          job.skills.some((skill) => skill.toLowerCase().includes(qLower));
        if (!matchesKeyword) return false;
      }

      if (locLower) {
        const matchesLocInput =
          job.location.toLowerCase().includes(locLower) ||
          job.workMode.toLowerCase().includes(locLower);
        if (!matchesLocInput) return false;
      }

      if (filters.location && job.location !== filters.location) return false;
      if (filters.jobType && job.jobType !== filters.jobType) return false;
      if (filters.experienceLevel && job.experienceLevel !== filters.experienceLevel)
        return false;
      if (filters.workMode && job.workMode !== filters.workMode) return false;
      if (filters.salaryMin && job.salaryMin < Number(filters.salaryMin)) return false;

      return true;
    });
  }, [query, locationQuery, filters]);

  const activeFilterCount =
    Object.values(filters).filter(Boolean).length +
    (query.trim() ? 1 : 0) +
    (locationQuery.trim() ? 1 : 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header & Search */}
      <div className="space-y-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">Find Jobs</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Browse {jobsData.length} sample job listings across engineering, data, design, and
            marketing.
          </p>
        </div>

        <SearchBar
          query={query}
          location={locationQuery}
          onQueryChange={setQuery}
          onLocationChange={setLocationQuery}
          onSubmit={handleSearchSubmit}
        />
      </div>

      {/* Main grid */}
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
                {filteredJobs.length}
              </span>{' '}
              of{' '}
              <span className="font-mono tabular-nums">{jobsData.length}</span> sample jobs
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

          {filteredJobs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
                <Briefcase className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h2 className="text-lg font-semibold text-slate-950">
                  No matching jobs found
                </h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Try adjusting your search keywords, location, or salary filters to see more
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
