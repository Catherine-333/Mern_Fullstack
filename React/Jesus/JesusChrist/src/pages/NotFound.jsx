import { Link } from "react-router-dom";
import { DayIcon } from "../components/Icons";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
      <span className="rounded-full bg-red-50 px-4 py-1 text-sm font-bold text-red-600">
        404
      </span>
      <h1 className="mt-4 text-3xl font-bold text-slate-800">Page Not Found</h1>
      <p className="mt-2 max-w-md text-sm text-slate-500">
        The route you visited does not exist in React Learning Hub. Return to
        the dashboard to explore Day-01 through Day-09.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        <DayIcon name="home" className="h-4 w-4" />
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
