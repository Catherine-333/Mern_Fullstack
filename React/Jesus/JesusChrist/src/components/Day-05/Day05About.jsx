import { useNavigate } from "react-router-dom";

const Day05About = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-4 rounded-lg bg-slate-50 p-6">
      <h2 className="text-xl font-bold text-slate-800">this is about</h2>
      <button
        type="button"
        onClick={() => navigate("/day-05/router-navigation/about")}
        className="rounded-lg border border-indigo-300 bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        Click me
      </button>
    </div>
  );
};

export default Day05About;
