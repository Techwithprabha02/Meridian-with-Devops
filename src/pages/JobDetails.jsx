import { Link, useLocation, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  Briefcase,
  Building2,
  Calendar,
  DollarSign,
  ExternalLink,
  MapPin
} from 'lucide-react';
import { jobsData } from '../data/jobs.js';
import { internshipsData } from '../data/internships.js';
import { useMeridian } from '../context/MeridianContext.jsx';

export default function JobDetails() {
  const { id } = useParams();
  const { pathname } = useLocation();
  const isInternshipRoute = pathname.startsWith('/internships/');

  const listing = isInternshipRoute
    ? internshipsData.find((item) => item.id === id)
    : jobsData.find((item) => item.id === id);

  const {
    isJobSaved,
    isInternshipSaved,
    toggleSaveJob,
    toggleSaveInternship
  } = useMeridian();

  if (!listing) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-950">Listing not found</h1>
        <p className="text-sm text-slate-600">
          The requested opportunity could not be located in our sample directory.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Link
            to="/jobs"
            className="px-4 py-2 bg-slate-900 text-white text-sm font-semibold rounded-lg hover:bg-violet-700 transition-colors"
          >
            Browse Jobs
          </Link>
          <Link
            to="/internships"
            className="px-4 py-2 border border-slate-200 text-slate-700 text-sm font-semibold rounded-lg hover:bg-slate-50 transition-colors"
          >
            Browse Internships
          </Link>
        </div>
      </div>
    );
  }

  const saved = isInternshipRoute
    ? isInternshipSaved(listing.id)
    : isJobSaved(listing.id);

  const handleToggleSave = () => {
    if (isInternshipRoute) {
      toggleSaveInternship(listing.id);
    } else {
      toggleSaveJob(listing.id);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <Link
          to={isInternshipRoute ? '/internships' : '/jobs'}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to {isInternshipRoute ? 'Internships' : 'Find Jobs'}</span>
        </Link>
      </div>

      {/* Main Header Card */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex items-start gap-4">
            <div
              className={`w-14 h-14 rounded-xl flex items-center justify-center text-lg font-bold tracking-tight shrink-0 ${listing.companyColor}`}
              aria-hidden="true"
            >
              {listing.companyInitials}
            </div>
            <div className="space-y-1.5">
              <p className="text-sm font-medium text-slate-600">
                {listing.company} · Sample demo listing
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                {listing.title}
              </h1>
              <p className="text-xs text-slate-500">
                {listing.domain} ·{' '}
                {isInternshipRoute
                  ? `Apply before ${listing.applyBefore}`
                  : `Posted ${listing.postedDate}`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleToggleSave}
              aria-pressed={saved}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                saved
                  ? 'bg-violet-50 border-violet-200 text-violet-800'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${saved ? 'fill-violet-700 text-violet-700' : ''}`} />
              <span>{saved ? 'Saved' : 'Save'}</span>
            </button>

            <a
              href={listing.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-violet-700 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Apply Now</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Key Metadata Grid */}
        <div className="pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-50 rounded-xl p-4 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Location &amp; Mode</span>
            </div>
            <p className="text-sm font-semibold text-slate-950">
              {listing.location} ({listing.workMode})
            </p>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <DollarSign className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isInternshipRoute ? 'Stipend' : 'Salary Range'}</span>
            </div>
            <p className="text-sm font-semibold text-slate-950 font-mono tabular-nums">
              {isInternshipRoute ? listing.stipend : listing.salaryRange}
            </p>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isInternshipRoute ? 'Duration' : 'Job Type'}</span>
            </div>
            <p className="text-sm font-semibold text-slate-950">
              {isInternshipRoute
                ? `${listing.duration} (${listing.isPaid ? 'Paid' : 'Unpaid'})`
                : `${listing.jobType} · ${listing.experienceLevel}`}
            </p>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isInternshipRoute ? 'Apply Before' : 'Posted'}</span>
            </div>
            <p className="text-sm font-semibold text-slate-950">
              {isInternshipRoute ? listing.applyBefore : listing.postedDate}
            </p>
          </div>
        </div>
      </section>

      {/* Details Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-8">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-950">
              {isInternshipRoute ? 'Internship Overview' : 'Job Overview'}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {listing.overview}
            </p>
          </section>

          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h2 className="text-lg font-bold text-slate-950">Key Responsibilities</h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-slate-700 list-disc pl-5">
              {listing.responsibilities.map((item) => (
                <li key={item} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3 pt-6 border-t border-slate-100">
            <h2 className="text-lg font-bold text-slate-950">Required Qualifications</h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-slate-700 list-disc pl-5">
              {listing.qualifications.map((item) => (
                <li key={item} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-950">Required Skills</h2>
            <div className="flex flex-wrap gap-2">
              {listing.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 bg-slate-100 text-slate-800 text-xs font-medium rounded-md"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-slate-950">
              <Building2 className="w-4 h-4 text-violet-700" aria-hidden="true" />
              <h2 className="text-base font-bold">About {listing.company}</h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{listing.aboutCompany}</p>
            <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
              Note: This is a sample demo listing. Clicking Apply Now opens an external
              example application URL in a new tab.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
