import { NavLink } from "react-router-dom";
import { daysData } from "../data/daysData";
import { DayIcon } from "../components/Icons";

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
    isActive
      ? "bg-blue-600 text-white shadow-sm"
      : "text-slate-300 hover:bg-slate-800 hover:text-white"
  }`;

const AppLinks = ({ onNavigate }) => {
  return (
    <div className="space-y-1">
      <NavLink to="/" end className={linkClass} onClick={onNavigate}>
        <DayIcon name="home" className="h-4 w-4 shrink-0" />
        <span>Home</span>
      </NavLink>

      <div className="px-3 pb-1 pt-4 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
        Practice Days
      </div>

      {daysData.map((day) => (
        <NavLink
          key={day.id}
          to={day.path}
          className={linkClass}
          onClick={onNavigate}
        >
          <DayIcon name={day.icon} className="h-4 w-4 shrink-0" />
          <span className="flex-1 truncate">{day.label}</span>
          <span className="rounded bg-slate-800/70 px-1.5 py-0.5 text-[10px] font-semibold text-slate-300">
            {day.programs.length}
          </span>
        </NavLink>
      ))}
    </div>
  );
};

export default AppLinks;
