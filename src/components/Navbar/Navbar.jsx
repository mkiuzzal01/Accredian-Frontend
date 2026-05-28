import React from "react";

const Navbar = () => {
  return (
    <nav className="relative bg-white ">
      <div className="container px-6 py-4 mx-auto md:flex md:justify-between md:items-center">
        <div className="flex items-center justify-between">
          <a href="#">
            <img
              className="w-auto h-6 sm:h-7"
              src="/Link.png"
              alt="logo"
            />
          </a>
        </div>

        <div className="md:flex md:items-center">
          <div className="flex flex-col space-x-4 md:flex-row md:mx-6 ">
            <a href="">Refer & Earn</a>
            <a href="">Resources</a>
            <a href="">About Us</a>
          </div>

          <div className="flex justify-center space-x-4 md:block">
            <button className="bg-gray-200 px-4 py-3 rounded-md">Login</button>
            <button className="bg-blue-500 text-white px-4 py-3 rounded-md">Try For Free</button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
