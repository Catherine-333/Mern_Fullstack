import { useState } from "react";

const PasswordToggle = () => {
  const [show, setShow] = useState(false);

  return (
    <div className="mx-auto max-w-sm space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-6">
      <h2 className="text-xl font-bold text-slate-800">Password</h2>

      <input
        type={show ? "text" : "password"}
        placeholder="Enter Password"
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
      />

      <button
        type="button"
        onClick={() => setShow(!show)}
        className="rounded-lg bg-emerald-500 px-4 py-2 font-semibold text-white transition hover:bg-emerald-600"
      >
        {show ? "Hide" : "Show"}
      </button>
    </div>
  );
};

export default PasswordToggle;
