import { useState } from "react";

const ReactForm = () => {
  const [mydatas, setMyDatas] = useState({
    username: "",
    userAge: "",
    userEmail: "",
  });
  const [submitted, setSubmitted] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setMyDatas((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(mydatas);
    setSubmitted(mydatas);
  };

  return (
    <div className="mx-auto max-w-lg space-y-5">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Name
          </label>
          <input
            type="text"
            name="username"
            onChange={handleChange}
            placeholder="Enter the Name"
            value={mydatas.username}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Age
          </label>
          <input
            type="number"
            name="userAge"
            onChange={handleChange}
            placeholder="Enter the Age"
            value={mydatas.userAge}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            type="email"
            name="userEmail"
            onChange={handleChange}
            placeholder="Enter the Email"
            value={mydatas.userEmail}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        <input
          type="submit"
          value="Adding"
          className="cursor-pointer rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white transition hover:bg-blue-700"
        />
      </form>

      {submitted && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-emerald-700">
            Submitted Data (also logged to console)
          </p>
          <pre className="overflow-x-auto text-sm text-slate-800">
            {JSON.stringify(submitted, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default ReactForm;
