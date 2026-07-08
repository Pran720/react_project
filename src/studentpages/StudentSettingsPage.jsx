import React from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaMoon,
  FaBell,
  FaSave,
} from "react-icons/fa";

const StudentSettingsPage = () => {
  return (
    <div className="space-y-8">
      {/* Heading */}
      <div>
        <h1 className="text-4xl font-bold">Settings</h1>
        <p className="text-gray-400 mt-2">
          Manage your account preferences and personal information.
        </p>
      </div>

      {/* Profile Settings */}
      <div className="bg-slate-900 rounded-2xl border border-cyan-500/20 p-8">
        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
          <FaUser className="text-cyan-400" />
          Profile Information
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-2 text-gray-400">Full Name</label>
            <input
              type="text"
              defaultValue="Prangya Behera"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block mb-2 text-gray-400">Email Address</label>

            <div className="relative">
              <FaEnvelope className="absolute left-4 top-4 text-gray-400" />

              <input
                type="email"
                defaultValue="prangya@gmail.com"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 text-gray-400">Phone Number</label>

            <div className="relative">
              <FaPhone className="absolute left-4 top-4 text-gray-400" />

              <input
                type="text"
                defaultValue="+91 9876543210"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 text-gray-400">Department</label>

            <input
              type="text"
              defaultValue="Web Development"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
            />
          </div>
        </div>
      </div>

      {/* Change Password */}
      <div className="bg-slate-900 rounded-2xl border border-cyan-500/20 p-8">
        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
          <FaLock className="text-cyan-400" />
          Change Password
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <input
            type="password"
            placeholder="Current Password"
            className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
          />

          <input
            type="password"
            placeholder="New Password"
            className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
          />
        </div>
      </div>

      {/* Preferences */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Appearance */}
        <div className="bg-slate-900 rounded-2xl border border-cyan-500/20 p-8">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
            <FaMoon className="text-cyan-400" />
            Appearance
          </h2>

          <div className="flex justify-between items-center">
            <span>Dark Mode</span>

            <input
              type="checkbox"
              defaultChecked
              className="w-6 h-6 accent-cyan-400"
            />
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-slate-900 rounded-2xl border border-cyan-500/20 p-8">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
            <FaBell className="text-cyan-400" />
            Notifications
          </h2>

          <div className="space-y-5">
            <div className="flex justify-between items-center">
              <span>Email Notifications</span>

              <input
                type="checkbox"
                defaultChecked
                className="w-6 h-6 accent-cyan-400"
              />
            </div>

            <div className="flex justify-between items-center">
              <span>Assignment Reminder</span>

              <input
                type="checkbox"
                defaultChecked
                className="w-6 h-6 accent-cyan-400"
              />
            </div>

            <div className="flex justify-between items-center">
              <span>Course Updates</span>

              <input type="checkbox" className="w-6 h-6 accent-cyan-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button className="flex items-center gap-3 bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-8 py-4 rounded-xl transition">
          <FaSave />
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default StudentSettingsPage;
