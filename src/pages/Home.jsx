import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Code2,
  Cpu,
  Layout,
  Megaphone,
  Terminal
} from 'lucide-react';
import SearchBar from '../components/SearchBar.jsx';
import JobCard from '../components/JobCard.jsx';
import InternshipCard from '../components/InternshipCard.jsx';
import { jobsData } from '../data/jobs.js';
import { internshipsData } from '../data/internships.js';
import { useMeridian } from '../context/MeridianContext.jsx';

const POPULAR_SEARCHES = [
  'React Developer',
  'Python Developer',
  'Data Analyst',
  'UI/UX Designer'
];

const CATEGORIES = [
  { name: 'React Development', icon: Code2, query: 'React' },
  { name: 'Frontend Development', icon: Layout, query: 'Frontend' },
  { name: 'Full Stack Development', icon: Briefcase, query: 'Full Stack' },
  { name: 'Data Analytics', icon: BarChart3, query: 'Data' },
  { name: 'Python Development', icon: Terminal, query: 'Python' },
  { name: 'Machine Learning', icon: Cpu, query: 'Machine Learning' },
  { name: 'UI/UX Design', icon: Layout, query: 'UI/UX' },
  { name: 'Digital Marketing', icon: Megaphone, query: 'Marketing' }
];

export default function Home() {
  const navigate = useNavigate();
  const { preferences, setPreferences } = useMeridian();
  const [query, setQuery] = useState(preferences.lastSearchQuery || '');
  const [location, setLocation] = useState(preferences.lastLocation || '');
  const [heroImgError, setHeroImgError] = useState(false);

  const featuredJobs = jobsData.filter((job) => job.featured).slice(0, 4);
  const featuredInternships = internshipsData.filter((item) => item.featured).slice(0, 4);

  const uniqueCompaniesCount = new Set([
    ...jobsData.map((j) => j.company),
    ...internshipsData.map((i) => i.company)
  ]).size;

  const handleSearch = ({ query: q, location: loc }) => {
    setPreferences((prev) => ({
      ...prev,
      lastSearchQuery: q,
      lastLocation: loc
    }));
    const params = new URLSearchParams();
    if (q.trim()) params.set('q', q.trim());
    if (loc.trim()) params.set('location', loc.trim());
    navigate(`/jobs${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const handlePopularSearch = (term) => {
    setQuery(term);
    setPreferences((prev) => ({ ...prev, lastSearchQuery: term }));
    navigate(`/jobs?q=${encodeURIComponent(term)}`);
  };

  const countMatchingCategory = (term) => {
    const lower = term.toLowerCase();
    const jobMatches = jobsData.filter(
      (j) =>
        j.domain.toLowerCase().includes(lower) ||
        j.title.toLowerCase().includes(lower) ||
        j.skills.some((s) => s.toLowerCase().includes(lower))
    ).length;
    const internMatches = internshipsData.filter(
      (i) =>
        i.domain.toLowerCase().includes(lower) ||
        i.title.toLowerCase().includes(lower) ||
        i.skills.some((s) => s.toLowerCase().includes(lower))
    ).length;
    return jobMatches + internMatches;
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <p className="text-xs font-semibold tracking-wide text-violet-700">
                Meridian · Your Career Journey Starts Here
              </p>

              <h1
                className="font-bold tracking-tight text-slate-950 text-balance leading-[1.12]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                Find Your Dream Job. Start Your Career.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                Discover opportunities, explore internships, and take the next step toward
                your professional future. Search sample roles across engineering, data,
                design, and marketing.
              </p>

              <div className="pt-1">
                <SearchBar
                  query={query}
                  location={location}
                  onQueryChange={setQuery}
                  onLocationChange={setLocation}
                  onSubmit={handleSearch}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-medium text-slate-700 mr-1">Popular searches:</span>
                {POPULAR_SEARCHES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => handlePopularSearch(term)}
                    className="px-2.5 py-1 bg-slate-100 hover:bg-violet-50 hover:text-violet-800 text-slate-700 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex">
              <div className="w-full min-h-[280px] lg:min-h-[380px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 relative">
                {!heroImgError ? (
                  <img
                    src="/src/assets/images/hero_meridian_workspace_1797397592224.jpg"
                    alt="Two professionals collaborating with laptops inside a modern glass-walled Meridian workspace"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-900 via-slate-800 to-violet-950 text-white">
                    <Briefcase className="w-10 h-10 text-violet-400 mb-3" />
                    <p className="text-base font-semibold">Meridian Career Workspace</p>
                    <p className="text-xs text-slate-300 mt-1">
                      Curated demo roles &amp; internships
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Statistics Strip */}
          <div className="mt-12 pt-10 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
              <p className="text-xs font-medium text-slate-500">Available Demo Jobs</p>
              <p className="mt-2 text-3xl font-bold text-slate-950 font-mono tabular-nums">
                {jobsData.length}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Full-time, part-time, and remote positions
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
              <p className="text-xs font-medium text-slate-500">Student Internships</p>
              <p className="mt-2 text-3xl font-bold text-slate-950 font-mono tabular-nums">
                {internshipsData.length}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Paid stipends and academic-credit tracks
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
              <p className="text-xs font-medium text-slate-500">Sample Partner Companies</p>
              <p className="mt-2 text-3xl font-bold text-slate-950 font-mono tabular-nums">
                {uniqueCompaniesCount}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Mock technology, analytics, and design teams
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              Featured Job Openings
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Sample engineering, analytics, and product roles open for exploration.
            </p>
          </div>
          <Link
            to="/jobs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-900 whitespace-nowrap shrink-0"
          >
            <span>Explore all {jobsData.length} jobs</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>

      {/* Popular Career Categories */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              Popular Career Categories
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Jump directly into sample roles filtered by technical or creative specialty.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((category) => {
              const Icon = category.icon;
              const matchCount = countMatchingCategory(category.query);
              return (
                <Link
                  key={category.name}
                  to={`/jobs?q=${encodeURIComponent(category.query)}`}
                  className="group bg-slate-50 hover:bg-white border border-slate-200 hover:border-violet-300 rounded-xl p-5 transition-all duration-200 flex items-start justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="w-9 h-9 rounded-lg bg-slate-900 group-hover:bg-violet-700 text-white flex items-center justify-center transition-colors">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-sm font-semibold text-slate-950 pt-1">
                      {category.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-mono tabular-nums">
                      {matchCount} sample listings
                    </p>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-slate-400 group-hover:text-violet-700 transition-colors shrink-0 mt-1"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Internships */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              Featured Internships
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Launchpad programs designed for students and recent graduates.
            </p>
          </div>
          <Link
            to="/internships"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-900 whitespace-nowrap shrink-0"
          >
            <span>Browse all {internshipsData.length} internships</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredInternships.map((internship) => (
            <InternshipCard key={internship.id} internship={internship} />
          ))}
        </div>
      </section>
    </div>
  );
}
