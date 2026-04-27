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
        {/* Mobile dropdown */}
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-amber-900"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>

          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content z-50 mt-3 w-56 rounded-2xl bg-white p-3 text-amber-950 shadow-lg"
          >
            {links}
          </ul>
        </div>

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
