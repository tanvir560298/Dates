import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar sticky top-0 z-50 bg-[#fff8ec]/90 px-4 shadow-sm backdrop-blur-md lg:px-12">
      {/* Left side */}
      <div className="navbar-start">
        

        {/* Logo */}
        <NavLink
          to="/"
          className="btn btn-ghost text-2xl font-bold text-amber-900"
        >
          Tamr(تمر)<span className="text-yellow-600">Guide</span>
        </NavLink>
      </div>

      {/* Center desktop menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-medium text-amber-950">
          {links}
        </ul>
      </div>

      {/* Right side button */}
      <div className="navbar-end">
        <NavLink
  to="/"
  className="btn rounded-full border-none bg-amber-700 px-6 text-white hover:bg-amber-800"
>
  Explore Dates
</NavLink>
      </div>
    </div>
  );
};

export default Navbar;
