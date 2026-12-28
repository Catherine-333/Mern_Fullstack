import { Link } from "react-router-dom";
import { DayIcon } from "./Icons";

const DayProgramsPage = ({ day, LinksComponent }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <DayIcon name={day.icon} className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
              {day.label} – AVAILABLE PROGRAMS
            </p>
            <h1 className="mt-1 text-2xl font-bold text-slate-800">{day.title}</h1>
            <p className="mt-1 text-sm text-slate-500">{day.description}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
            {day.programs.length}{" "}
            {day.programs.length === 1 ? "Program" : "Programs"}
          </span>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
          >
            <DayIcon name="arrow-left" className="h-4 w-4" />
            All Days
          </Link>
        </div>
      </div>

      <LinksComponent />
    </div>
  );
};

export default DayProgramsPage;
