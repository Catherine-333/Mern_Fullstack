import { Link } from "react-router-dom";
import { DayIcon } from "./Icons";

const ProgramWrapper = ({ day, program, children }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-1 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-blue-600">
            <span>{day.label}</span>
            <span className="text-slate-300">•</span>
            <span>{program.number}</span>
            <span className="text-slate-300">•</span>
            <span className="normal-case text-slate-500">{program.source}</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-800">{program.name}</h1>
          <p className="mt-1 text-sm text-slate-500">{program.summary}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to={day.path}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
          >
            <DayIcon name="arrow-left" className="h-4 w-4" />
            Back to {day.label}
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            <DayIcon name="home" className="h-4 w-4" />
            Home
          </Link>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        {children}
      </div>
    </div>
  );
};

export default ProgramWrapper;
