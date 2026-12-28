import { Link } from "react-router-dom";
import { daysData } from "../data/daysData";
import { DayIcon } from "../components/Icons";

const HomeLinks = () => {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {daysData.map((day) => (
        <Link
          key={day.id}
          to={day.path}
          className="group flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-400 hover:shadow-lg"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
              DAY - {day.dayNumber}
            </span>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
              <DayIcon name={day.icon} className="h-5 w-5" />
            </span>
          </div>

          <h2 className="mt-5 text-xl font-bold text-slate-800 transition group-hover:text-blue-700">
            {day.title}
          </h2>

          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">
            {day.description}
          </p>

          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
            <span className="text-xs font-semibold text-slate-500">
              {day.programs.length}{" "}
              {day.programs.length === 1 ? "Program" : "Programs"}
            </span>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 group-hover:text-blue-700">
              View Details
              <DayIcon
                name="arrow-right"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default HomeLinks;
