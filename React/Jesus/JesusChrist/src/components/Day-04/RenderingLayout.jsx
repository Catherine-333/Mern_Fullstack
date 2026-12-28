import { Outlet } from "react-router-dom";
import RenderingNavbar from "./RenderingNavbar";

const RenderingLayout = () => {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <RenderingNavbar />
      <Outlet />
    </div>
  );
};

export default RenderingLayout;
