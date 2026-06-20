import React from "react";
import { Link } from "react-router-dom";
import profileimg from "../asserts/images/Profile.png";

function Navbar() {
  return (
    <nav className="fixed top-0  md:w-[100%] bg-black bg-opacity-80 text-white flex justify-between items-center px-6 py-4  shadow-lg">

      <h2 className="text-xl md:text-4xl font-bold bg-gradient-to-r from-blue-500 to-green-500 text-transparent bg-clip-text px-20 hover:bg-gradient-to-l from-blue-500 to-green-500 transition duration-300 md">
        Techspiration
      </h2>
      <ul className="flex items-center gap-6 text-sm md:text-base">
        <li>
          <Link to="/" className="hover:text-blue-400 transition duration-300">
            Home
          </Link>
        </li>

        <li>
          <Link to="/contact" className="hover:text-blue-400 transition duration-300">
            Contact
          </Link>
        </li>

        <li>
          <Link to="/details" className="hover:text-blue-400 transition duration-300">
            Details
          </Link>
        </li>
        <li>
          <Link to="/profile">
            <img
              src={profileimg}
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover border-2 border-blue-400 hover:scale-110 transition duration-300 cursor-pointer"
            />
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;