import HomeLinks from "../links/HomeLinks";
import { totalProgramsCount } from "../data/daysData";

const Home = () => {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white px-6 py-8 text-center shadow-sm sm:py-10">
        <span className="inline-flex items-center rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
          9 Days • {totalProgramsCount} Practice Programs
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">
          REACT LEARNING HUB
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-500 sm:text-base">
          Explore and practice React concepts from Day-01 to Day-09.
        </p>
      </section>

      <HomeLinks />
    </div>
  );
};

export default Home;
