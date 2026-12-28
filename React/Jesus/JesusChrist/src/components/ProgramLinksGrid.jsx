import { Link } from "react-router-dom";
import { DayIcon } from "./Icons";

const ProgramLinksGrid = ({ programs }) => {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {programs.map((program) => (
        <Link
          key={program.id}
          to={program.path}
          className="group flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-lg"
        >
          <span className="inline-flex w-fit items-center rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
            {program.number}
          </span>

          <h2 className="mt-3 text-lg font-bold text-slate-800 transition group-hover:text-blue-700">
            {program.name}
          </h2>

          <p className="mt-1 font-mono text-xs text-slate-500">
            {program.componentName}
          </p>

          <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
            {program.summary}
          </p>

          <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-blue-600 group-hover:text-blue-700">
            <span>View Program</span>
            <DayIcon
              name="arrow-right"
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
            />
          </div>
        </Link>
      ))}
    </div>
  );
};

export default ProgramLinksGrid;
