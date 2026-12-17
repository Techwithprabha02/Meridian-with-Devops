import { Link } from 'react-router-dom';
import { Bookmark, ExternalLink, MapPin } from 'lucide-react';
import { useMeridian } from '../context/MeridianContext.jsx';

export default function InternshipCard({ internship }) {
  const { isInternshipSaved, toggleSaveInternship } = useMeridian();
  const saved = isInternshipSaved(internship.id);

  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 hover:border-slate-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-5">
      <div className="space-y-4">
        {/* Header row */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div
              className={`w-11 h-11 rounded-lg flex items-center justify-center text-sm font-bold tracking-tight shrink-0 ${internship.companyColor}`}
              aria-hidden="true"
            >
              {internship.companyInitials}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-700 truncate">{internship.company}</p>
              <p className="text-xs text-slate-500">
                {internship.domain} · Apply before {internship.applyBefore}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleSaveInternship(internship.id)}
            aria-label={
              saved
                ? `Remove ${internship.title} from saved internships`
                : `Save ${internship.title}`
            }
            aria-pressed={saved}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              saved
                ? 'bg-violet-50 border-violet-200 text-violet-800'
                : 'bg-white border-slate-200 text-slate-600 hover:text-slate-950 hover:border-slate-300'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-violet-700 text-violet-700' : ''}`} />
            <span>{saved ? 'Saved' : 'Save'}</span>
          </button>
        </div>

        {/* Title & unboxed metadata */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-slate-950 leading-snug">
            <Link
              to={`/internships/${internship.id}`}
              className="hover:text-violet-700 transition-colors"
            >
              {internship.title}
            </Link>
          </h3>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              {internship.location}
            </span>
            <span aria-hidden="true">·</span>
            <span>{internship.workMode}</span>
            <span aria-hidden="true">·</span>
            <span>{internship.duration}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-slate-800">
              {internship.isPaid ? 'Paid' : 'Unpaid'}
            </span>
          </div>
        </div>

        {/* Skills row */}
        <div className="flex flex-wrap gap-1.5">
          {internship.skills.map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-md"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Footer row: stipend + actions */}
      <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs text-slate-500">Stipend</p>
          <p className="text-sm font-semibold text-slate-950 font-mono tabular-nums">
            {internship.stipend}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            to={`/internships/${internship.id}`}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            Details
          </Link>
          <a
            href={internship.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-violet-700 hover:bg-slate-900 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <span>Apply Now</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
