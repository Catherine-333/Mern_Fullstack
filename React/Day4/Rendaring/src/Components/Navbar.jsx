import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <>
      <header>
        <div className="bg-blue-500
         text-white flex justify-between items-center p-2">
            <div className="mx-15">
         Logo
            </div>
            <div className="mx-15 flex gap-15">
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
              <Link to={"/login"}>Login</Link>
            </div>
        </div>
      </header>
    </>
  );
};

export default NavBar;