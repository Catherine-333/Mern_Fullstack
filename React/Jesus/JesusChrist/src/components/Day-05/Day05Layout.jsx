import { Outlet } from "react-router-dom";
import Day05Navbar from "./Day05Navbar";

const Day05Layout = () => {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <Day05Navbar />
      <div className="p-6">
        <Outlet />
      </div>
    </div>
  );
};

export default Day05Layout;
