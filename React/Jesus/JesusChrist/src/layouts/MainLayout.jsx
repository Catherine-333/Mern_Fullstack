import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import AppLinks from "../links/AppLinks";
import { DayIcon } from "../components/Icons";
import { daysData } from "../data/daysData";

const getBreadcrumb = (pathname) => {
  if (pathname === "/") return "Home — Dashboard";

  const matchedDay = daysData.find(
    (day) => pathname === day.path || pathname.startsWith(`${day.path}/`),
  );

  if (!matchedDay) return "Page Not Found";

  const matchedProgram = matchedDay.programs.find(
    (program) =>
      pathname === program.path || pathname.startsWith(`${program.path}/`),
  );

  if (matchedProgram) {
    return `${matchedDay.label} / ${matchedProgram.name}`;
  }

  return `${matchedDay.label} — ${matchedDay.title}`;
};

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();
  const breadcrumb = getBreadcrumb(pathname);

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-800">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-slate-900 text-slate-200 transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-800 px-5">
          <Link
            to="/"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-2.5 text-white"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
              <DayIcon name="react" className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold tracking-wide">REACT HUB</p>
              <p className="text-[11px] text-slate-400">Day-01 to Day-09</p>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <DayIcon name="close" className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <AppLinks onNavigate={() => setSidebarOpen(false)} />
        </nav>

        <div className="border-t border-slate-800 px-5 py-3 text-xs text-slate-400">
          React Learning Hub • 9 Days
        </div>
      </aside>

      {/* Right Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Navbar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 shadow-sm sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
              aria-label="Open menu"
            >
              <DayIcon name="menu" className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold tracking-wide text-slate-800 sm:text-base">
                REACT LEARNING HUB
              </p>
              <p className="truncate text-xs text-slate-500">{breadcrumb}</p>
            </div>
          </div>

          <Link
            to="/"
            className="shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 sm:text-sm"
          >
            Home
          </Link>
        </header>

        {/* Main Content */}
        <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
