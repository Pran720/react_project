import React from "react";
import { Link, useNavigate, Outlet } from "react-router-dom";
import {
  FaHome,
  FaBook,
  FaClipboardList,
  FaCog,
  FaBell,
  FaSearch,
  FaRegArrowAltCircleRight,
} from "react-icons/fa";



const DashBoard = () => {
  const navigate=useNavigate()
  return (
    <div className="flex h-screen bg-slate-950 text-white">
      {/* Sidebar */}
      <aside className="w-72 h-screen sticky top-0 bg-slate-900 border-r border-cyan-500/20 flex flex-col">
        {/* Logo */}
        <div className="p-8 border-b border-slate-800">
          <h1 className="text-3xl font-bold">
            <span className="text-cyan-400">Edu</span>Portal
          </h1>

          <p className="text-gray-400 mt-2 text-sm">Student Dashboard</p>
        </div>

        {/* Menu */}
        <nav className="flex-1 px-5 py-8">
          <ul className="space-y-4">
            <li>
              <Link
                to="/dashboard"
                className="flex items-center gap-4 px-5 py-4 rounded-xl hover:bg-cyan-500 hover:text-black transition"
              >
                <FaHome />
                Student Home
              </Link>
            </li>

            <li>
              <Link
                to="/dashboard/courses"
                className="flex items-center gap-4 px-5 py-4 rounded-xl hover:bg-cyan-500 hover:text-black transition"
              >
                <FaBook />
                Student Courses
              </Link>
            </li>

            <li>
              <Link
                to="/dashboard/assignments"
                className="flex items-center gap-4 px-5 py-4 rounded-xl hover:bg-cyan-500 hover:text-black transition"
              >
                <FaClipboardList />
                Assignments
              </Link>
            </li>

            <li>
              <Link
                to="/dashboard/settings"
                className="flex items-center gap-4 px-5 py-4 rounded-xl hover:bg-cyan-500 hover:text-black transition"
              >
                <FaCog />
                Settings
              </Link>
            </li>

            <li>
              <button
                onClick={()=> navigate("/")}
                className="flex items-center gap-4 px-5 py-4 rounded-xl hover:bg-cyan-500 hover:text-black transition"
              >
                <FaRegArrowAltCircleRight />
                Logout
              </button>
            </li>
          </ul>
        </nav>

        {/* Profile */}
        <div className="p-6 border-t border-slate-800">
          <Link
            to="/dashboard/profile"
            className="flex items-center gap-4 p-2 rounded-xl hover:bg-slate-800 transition"
          >
            <img
              src="https://images.unsplash.com/photo-1709380847572-d9dc4ba2db04"
              alt="Profile"
              className="w-14 h-14 rounded-full border-2 border-cyan-400"
            />

            <div>
              <h3 className="font-semibold">Prangya</h3>
              <p className="text-gray-400 text-sm">MERN Stack Development</p>
            </div>
          </Link>
        </div>
      </aside>

      {/* Right Side */}
      <main className="flex-1 h-screen overflow-y-auto">
        {/* Sticky Navbar */}
        <div className="sticky top-0 z-50 h-20 bg-slate-900 border-b border-cyan-500/20 flex items-center justify-between px-10">
          <h2 className="text-3xl font-bold">
            Welcome Back,
            <span className="text-cyan-400"> Prangya 👋</span>
          </h2>

          <div className="flex items-center gap-5">
            <div className="relative">
              <FaSearch className="absolute left-4 top-4 text-gray-400" />

              <input
                type="text"
                placeholder="Search..."
                className="bg-slate-800 pl-12 pr-5 py-3 rounded-xl outline-none border border-slate-700 focus:border-cyan-400"
              />
            </div>

            <button className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-cyan-500 hover:text-black">
              <FaBell />
            </button>
          </div>
        </div>

        {/* Outlet */}
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashBoard;
