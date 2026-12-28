import { NavLink } from "react-router-dom";

const navLinkClass = ({ isActive }) =>
  `rounded px-3 py-1 text-sm font-medium transition ${
    isActive ? "bg-white/25 text-white" : "text-white/90 hover:bg-white/15"
  }`;

const Day05Navbar = () => {
  return (
    <header>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-t-xl bg-blue-500 px-6 py-5 text-white">
        <div className="text-lg font-bold">Logo</div>
        <nav className="flex flex-wrap gap-3 sm:gap-6">
          <NavLink
            to="/day-05/router-navigation"
            end
            className={navLinkClass}
          >
            Home
          </NavLink>
          <NavLink
            to="/day-05/router-navigation/about"
            className={navLinkClass}
          >
            About
          </NavLink>
          <NavLink
            to="/day-05/router-navigation/contact"
            className={navLinkClass}
          >
            Contact
          </NavLink>
          <NavLink
            to="/day-05/router-navigation/login"
            className={navLinkClass}
          >
            Login
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Day05Navbar;
