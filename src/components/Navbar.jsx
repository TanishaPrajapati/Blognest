import { useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import { FaMoon } from "react-icons/fa";
import { HiOutlineMenu } from "react-icons/hi";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
              B
            </div>

            <h1 className="text-2xl font-bold text-black">
              Blog<span className="text-purple-600">Nest</span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 font-semibold text-gray-700">

            <a href="#" className="hover:text-purple-600">Home</a>

            <a href="#" className="hover:text-purple-600">Categories</a>

            <a href="#" className="hover:text-purple-600">Trending</a>

            <a href="#" className="hover:text-purple-600">About</a>

            <a href="#" className="hover:text-purple-600">Contact</a>

          </nav>

          {/* Desktop Right */}
          <div className="hidden lg:flex items-center gap-4">

            <div className="relative">

              <input
                type="text"
                placeholder="Search..."
                className="border rounded-full py-2 pl-10 pr-4 w-52 xl:w-64 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />

              <FiSearch className="absolute left-3 top-3 text-gray-500" />

            </div>

            <button>
              <FaMoon className="text-xl hover:text-purple-600" />
            </button>

            <button className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-full font-semibold transition">
              Subscribe
            </button>

          </div>

          {/* Mobile Button */}
          <button
            className="lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FiX size={30} /> : <HiOutlineMenu size={30} />}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      {menuOpen && (

        <div className="lg:hidden bg-white border-t shadow-md">

          <div className="px-6 py-6 space-y-5">

            <a href="#" className="block font-semibold">
              Home
            </a>

            <a href="#" className="block font-semibold">
              Categories
            </a>

            <a href="#" className="block font-semibold">
              Trending
            </a>

            <a href="#" className="block font-semibold">
              About
            </a>

            <a href="#" className="block font-semibold">
              Contact
            </a>

            <div className="relative">

              <input
                type="text"
                placeholder="Search..."
                className="w-full border rounded-full py-2 pl-10 pr-4"
              />

              <FiSearch className="absolute left-3 top-3 text-gray-500" />

            </div>

            <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-full font-semibold">
              Subscribe
            </button>

          </div>

        </div>

      )}

    </header>
  );
}

export default Navbar;