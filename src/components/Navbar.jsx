import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="w-full sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-cyan-500/30">
      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="text-3xl font-extrabold tracking-wide cursor-pointer">
          <span className="text-cyan-400 drop-shadow-[0_0_12px_#22d3ee]">
            Pran
          </span>
          <span className="text-white">Dev</span>
        </div>

        {/* Navigation Links */}
        <ul className="flex items-center gap-10 text-gray-300 font-medium">
          <li>
            <Link
              to="/"
              className="relative transition-all duration-300 hover:text-cyan-400 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-cyan-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/about"
              className="relative transition-all duration-300 hover:text-cyan-400 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-cyan-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              About
            </Link>
          </li>

          <li>
            <Link
              to="/services"
              className="relative transition-all duration-300 hover:text-cyan-400 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-cyan-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              Services
            </Link>
          </li>

          <li>
            <Link
              to="/contacts"
              className="relative transition-all duration-300 hover:text-cyan-400 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-cyan-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* Buttons */}
        <div className="flex items-center gap-4">
          <button className="px-6 py-2 rounded-lg border border-cyan-400 text-cyan-400 transition-all duration-300 hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_20px_#22d3ee]">
            <Link to="login">Login</Link>
          </button>

          <button className="px-6 py-2 rounded-lg bg-cyan-400 text-black font-semibold transition-all duration-300 shadow-[0_0_20px_#22d3ee] hover:scale-105 hover:shadow-[0_0_35px_#22d3ee]">
            <Link to="register">Register</Link>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar