import { MapPin } from "lucide-react";
import React from "react";
import { Link, NavLink } from "react-router-dom";
import { FaCaretDown } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { CgClose } from "react-icons/cg";
const Navbar = ({ location , getLocation, openDropdown, setOpenDropdown }) => {
  const toggleDropdown = () => {
    setOpenDropdown(!openDropdown);
  };
  return (
    <div className="bg-white py-3 shadow-2xl">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* {logo section} */}
        <div className="flex gap-7 items-center">
          <Link to="/">
            <h1 className="font-bold text-3xl">
              <span className="text-red-500 font-serif">Z</span>
              aptron
            </h1>
          </Link>

          <div
            className="flex gap-1 cursor-pointer 
               text-gray-700 items-center "
          >
            <MapPin className="text-red-500 " />
            <span className="font-semibold">
              {location ? (
                <div className="-space-y-2">
                  <p>{location.country}</p>
                  <p>{location.city}</p>
                </div>
              ) : (
                "Add adress"
              )}
            </span>
            <FaCaretDown
              className="text-gray-500"
              onClick={toggleDropdown}
            />
          </div>
          {openDropdown ? (
            <div className="w-[250px] flex h-max shadow-2xl bg-white fixed top-16 left-60 border-2 p-5 border-gray-100 rounded-md z-10">
              <h1 classname="">
                {" "}
                Change Location
                <span
                  onClick={toggleDropdown}
                  className="absolute top-2 right-2 cursor-pointer"
                >
                  <CgClose />
                </span>
              </h1>
              <button onClick={getLocation}
              className="bg-red-500 text-white py-2 px-4 rounded-md hover:bg-red-600 transition-colors rounded-md cursor-pointer hover:bg-red-400"
            >
              Detect my location
            </button>
            </div>
          ) : null}
        </div>

        {/* menu section */}
        <nav className="flex gap-7 items-center">
          <ul className="flex gap-7 items-center text-gray-700 text-lg font-semibold">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `${isActive ? "border-b-2 border-red-500 text-red-500" : "text-black"} cursor-pointer pb-1 transition-all`
              }
            >
              <li>Home</li>
            </NavLink>

            <NavLink
              to="/products"
              className={({ isActive }) =>
                `${isActive ? "border-b-2 border-red-500 text-red-500" : "text-black"} cursor-pointer pb-1 transition-all`
              }
            >
              <li>Products</li>
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `${isActive ? "border-b-2 border-red-500 text-red-500" : "text-black"} cursor-pointer pb-1 transition-all`
              }
            >
              <li>About</li>
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `${isActive ? "border-b-2 border-red-500 text-red-500" : "text-black"} cursor-pointer pb-1 transition-all`
              }
            >
              <li>Contact</li>
            </NavLink>
          </ul>

          <Link to="/cart" className="relative ">
            <IoCartOutline className="h-7 w-7" />
            <span className="bg-red-500 px-2 rounded-full absolute -top-3">
              0
            </span>
          </Link>
          <div></div>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
