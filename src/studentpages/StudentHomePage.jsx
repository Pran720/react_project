import React from "react";
import {
  FaBook,
  FaClipboardList,
  FaChartLine,
  FaCalendarAlt,
  FaClock,
  FaCheckCircle,
} from "react-icons/fa";

const StudentHomePage = () => {
  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl p-8 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-white">
            Welcome Back, Prangya 👋
          </h1>

          <p className="text-cyan-100 mt-2">
            Keep learning and complete today's tasks.
          </p>
        </div>

        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
          alt="student"
          className="w-36 h-36"
        />
      </div>

      {/* Statistics */}
      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 p-6 rounded-2xl border border-cyan-500/20">
          <FaBook className="text-4xl text-cyan-400 mb-4" />

          <h2 className="text-3xl font-bold">08</h2>

          <p className="text-gray-400 mt-2">Enrolled Courses</p>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-cyan-500/20">
          <FaClipboardList className="text-4xl text-cyan-400 mb-4" />

          <h2 className="text-3xl font-bold">15</h2>

          <p className="text-gray-400 mt-2">Assignments</p>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-cyan-500/20">
          <FaChartLine className="text-4xl text-cyan-400 mb-4" />

          <h2 className="text-3xl font-bold">94%</h2>

          <p className="text-gray-400 mt-2">Attendance</p>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-cyan-500/20">
          <FaCheckCircle className="text-4xl text-cyan-400 mb-4" />

          <h2 className="text-3xl font-bold">22</h2>

          <p className="text-gray-400 mt-2">Completed Tasks</p>
        </div>
      </div>

      {/* Middle Section */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Courses */}
        <div className="lg:col-span-2 bg-slate-900 rounded-2xl p-6 border border-cyan-500/20">
          <h2 className="text-2xl font-bold mb-6">Continue Learning</h2>

          <div className="space-y-5">
            <div className="bg-slate-800 rounded-xl p-5">
              <div className="flex justify-between">
                <h3 className="font-semibold text-lg">React.js Development</h3>

                <span className="text-cyan-400">80%</span>
              </div>

              <div className="w-full bg-slate-700 rounded-full h-3 mt-3">
                <div
                  className="bg-cyan-400 h-3 rounded-full"
                  style={{ width: "80%" }}
                ></div>
              </div>
            </div>

            <div className="bg-slate-800 rounded-xl p-5">
              <div className="flex justify-between">
                <h3 className="font-semibold text-lg">Node.js & Express</h3>

                <span className="text-cyan-400">65%</span>
              </div>

              <div className="w-full bg-slate-700 rounded-full h-3 mt-3">
                <div
                  className="bg-cyan-400 h-3 rounded-full"
                  style={{ width: "65%" }}
                ></div>
              </div>
            </div>

            <div className="bg-slate-800 rounded-xl p-5">
              <div className="flex justify-between">
                <h3 className="font-semibold text-lg">MongoDB</h3>

                <span className="text-cyan-400">40%</span>
              </div>

              <div className="w-full bg-slate-700 rounded-full h-3 mt-3">
                <div
                  className="bg-cyan-400 h-3 rounded-full"
                  style={{ width: "40%" }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming */}
        <div className="bg-slate-900 rounded-2xl p-6 border border-cyan-500/20">
          <h2 className="text-2xl font-bold mb-6">Upcoming Schedule</h2>

          <div className="space-y-5">
            <div className="bg-slate-800 p-4 rounded-xl">
              <div className="flex items-center gap-3">
                <FaCalendarAlt className="text-cyan-400" />

                <div>
                  <h3 className="font-semibold">React Assignment</h3>

                  <p className="text-gray-400 text-sm">12 July 2026</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 p-4 rounded-xl">
              <div className="flex items-center gap-3">
                <FaClock className="text-cyan-400" />

                <div>
                  <h3 className="font-semibold">Node.js Live Class</h3>

                  <p className="text-gray-400 text-sm">2:00 PM Today</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800 p-4 rounded-xl">
              <div className="flex items-center gap-3">
                <FaClipboardList className="text-cyan-400" />

                <div>
                  <h3 className="font-semibold">MongoDB Quiz</h3>

                  <p className="text-gray-400 text-sm">Tomorrow</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-cyan-500/20">
        <h2 className="text-2xl font-bold mb-6">Daily Motivation</h2>

        <div className="bg-slate-800 rounded-xl p-6 border-l-4 border-cyan-400">
          <p className="text-lg italic text-gray-300">
            "Success is the sum of small efforts repeated day in and day out."
          </p>

          <p className="mt-4 text-cyan-400 font-semibold">— Keep Coding 🚀</p>
        </div>
      </div>
    </div>
  );
};

export default StudentHomePage;
