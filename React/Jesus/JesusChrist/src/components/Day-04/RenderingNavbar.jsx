import { NavLink } from "react-router-dom";

const navLinkClass = ({ isActive }) =>
  `rounded px-2.5 py-1 text-sm font-medium transition ${
    isActive ? "bg-white/25 text-white" : "text-white/90 hover:bg-white/15"
  }`;

const RenderingNavbar = () => {
  return (
    <header>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-t-xl bg-blue-500 px-6 py-3 text-white">
        <div className="font-bold">Logo</div>
        <nav className="flex flex-wrap gap-3 sm:gap-6">
          <NavLink to="/day-04/rendering" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/day-04/rendering/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/day-04/rendering/contact" className={navLinkClass}>
            Contact
          </NavLink>
          <NavLink to="/day-04/rendering/login" className={navLinkClass}>
            Login
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default RenderingNavbar;
