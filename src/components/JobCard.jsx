import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, MapPin } from 'lucide-react';
import { useMeridian } from '../context/MeridianContext.jsx';

export default function JobCard({ job }) {
  const { isJobSaved, toggleSaveJob } = useMeridian();
  const saved = isJobSaved(job.id);

  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 hover:border-slate-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-5">
      <div className="space-y-4">
        {/* Header row: company emblem + name + bookmark */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div
              className={`w-11 h-11 rounded-lg flex items-center justify-center text-sm font-bold tracking-tight shrink-0 ${job.companyColor}`}
              aria-hidden="true"
            >
              {job.companyInitials}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-700 truncate">{job.company}</p>
              <p className="text-xs text-slate-500">
                Sample role · Posted {job.postedDate}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleSaveJob(job.id)}
            aria-label={saved ? `Remove ${job.title} from saved jobs` : `Save ${job.title}`}
            aria-pressed={saved}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              saved
                ? 'bg-violet-50 border-violet-200 text-violet-800'
                : 'bg-white border-slate-200 text-slate-600 hover:text-slate-950 hover:border-slate-300'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-violet-700 text-violet-700' : ''}`} />
            <span>{saved ? 'Saved' : 'Save Job'}</span>
          </button>
        </div>

        {/* Title & unboxed metadata */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-slate-950 leading-snug">
            <Link
              to={`/jobs/${job.id}`}
              className="hover:text-violet-700 transition-colors"
            >
              {job.title}
            </Link>
          </h3>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              {job.location}
            </span>
            <span aria-hidden="true">·</span>
            <span>{job.workMode}</span>
            <span aria-hidden="true">·</span>
            <span>{job.jobType}</span>
            <span aria-hidden="true">·</span>
            <span>{job.experienceLevel}</span>
          </div>
        </div>

        {/* Skills row (subtle rectangular tokens) */}
        <div className="flex flex-wrap gap-1.5">
          {job.skills.map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-md"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Footer row: salary + View Details */}
      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs text-slate-500">Compensation</p>
          <p className="text-sm font-semibold text-slate-950 font-mono tabular-nums">
            {job.salaryRange}
          </p>
        </div>

        <Link
          to={`/jobs/${job.id}`}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-violet-700 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <span>View Details</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
