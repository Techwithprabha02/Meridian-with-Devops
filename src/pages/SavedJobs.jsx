import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Trash2 } from 'lucide-react';
import { useMeridian } from '../context/MeridianContext.jsx';
import { jobsData } from '../data/jobs.js';
import { internshipsData } from '../data/internships.js';
import JobCard from '../components/JobCard.jsx';
import InternshipCard from '../components/InternshipCard.jsx';

export default function SavedJobs() {
  const { savedJobIds, savedInternshipIds, clearAllSaved } = useMeridian();
  const [activeTab, setActiveTab] = useState('all');

  const savedJobs = jobsData.filter((job) => savedJobIds.includes(job.id));
  const savedInternships = internshipsData.filter((item) =>
    savedInternshipIds.includes(item.id)
  );

  const totalCount = savedJobs.length + savedInternships.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">Saved Jobs</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Your bookmarked jobs and internships are stored locally in your browser.
          </p>
        </div>

        {totalCount > 0 && (
          <button
            type="button"
            onClick={clearAllSaved}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 border border-slate-200 hover:border-red-300 hover:text-red-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Clear all saved</span>
          </button>
        )}
      </div>

      {totalCount === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-5">
          <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
            <Bookmark className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-lg font-semibold text-slate-950">No saved listings yet</h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Bookmark jobs or internships as you browse so you can compare compensation,
              skills, and deadlines in one place.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              to="/jobs"
              className="px-5 py-2.5 bg-slate-900 hover:bg-violet-700 text-white text-sm font-semibold rounded-lg transition-colors"
            >
              Find Jobs
            </Link>
            <Link
              to="/internships"
              className="px-5 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold rounded-lg transition-colors"
            >
              Explore Internships
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Segmented filter tabs */}
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              All ({totalCount})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('jobs')}
              className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                activeTab === 'jobs'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Jobs ({savedJobs.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('internships')}
              className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                activeTab === 'internships'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Internships ({savedInternships.length})
            </button>
          </div>

          {(activeTab === 'all' || activeTab === 'jobs') && savedJobs.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-lg font-bold text-slate-950">Saved Jobs</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {savedJobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            </section>
          )}

          {(activeTab === 'all' || activeTab === 'internships') &&
            savedInternships.length > 0 && (
              <section className="space-y-4 pt-2">
                <h2 className="text-lg font-bold text-slate-950">Saved Internships</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {savedInternships.map((internship) => (
                    <InternshipCard key={internship.id} internship={internship} />
                  ))}
                </div>
              </section>
            )}
        </div>
      )}
    </div>
  );
}
