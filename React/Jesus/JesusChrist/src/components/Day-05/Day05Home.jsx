import { useNavigate } from "react-router-dom";

const Day05Home = () => {
  const navigate = useNavigate();

  return (
    <div className="rounded-lg bg-emerald-600 p-6 text-white">
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">This is my home pages</h1>
        <button
          type="button"
          onClick={() => navigate("/day-05/router-navigation/about")}
          className="rounded-lg border border-indigo-200 bg-white px-4 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
        >
          Click me (Go to About)
        </button>
      </div>
    </div>
  );
};

export default Day05Home;
