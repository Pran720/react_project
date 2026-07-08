import React from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGraduationCap,
  FaUniversity,
  FaCamera,
  FaSave,
  FaTimes,
} from "react-icons/fa";

const EditProfile = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold">Edit Profile</h1>

        <p className="text-gray-400 mt-2">
          Update your personal and academic details.
        </p>
      </div>

      {/* Profile Image */}
      <div className="bg-slate-900 border border-cyan-500/20 rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-6">Profile Picture</h2>

        <div className="flex items-center gap-6">
          <img
            src="https://images.unsplash.com/photo-1709380847572-d9dc4ba2db04"
            alt="profile"
            className="w-32 h-32 rounded-full border-4 border-cyan-400"
          />

          <button className="flex items-center gap-3 bg-cyan-500 text-black px-6 py-3 rounded-xl font-semibold hover:bg-cyan-400 transition">
            <FaCamera />
            Change Photo
          </button>
        </div>
      </div>

      {/* Personal Information */}
      <div className="bg-slate-900 border border-cyan-500/20 rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
          <FaUser className="text-cyan-400" />
          Personal Information
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="text-gray-400">Full Name</label>

            <input
              type="text"
              value="Prangya Behera"
              className="w-full mt-2 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="text-gray-400">Email</label>

            <div className="relative">
              <FaEnvelope className="absolute top-4 left-4 text-cyan-400" />

              <input
                type="email"
                value="prangya@gmail.com"
                className="w-full mt-2 bg-slate-800 border border-slate-700 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div>
            <label className="text-gray-400">Phone Number</label>

            <div className="relative">
              <FaPhone className="absolute top-4 left-4 text-cyan-400" />

              <input
                type="text"
                value="+91 9876543210"
                className="w-full mt-2 bg-slate-800 border border-slate-700 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div>
            <label className="text-gray-400">Location</label>

            <div className="relative">
              <FaMapMarkerAlt className="absolute top-4 left-4 text-cyan-400" />

              <input
                type="text"
                value="Bhubaneswar, Odisha"
                className="w-full mt-2 bg-slate-800 border border-slate-700 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-cyan-400"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Academic Information */}
      <div className="bg-slate-900 border border-cyan-500/20 rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
          <FaGraduationCap className="text-cyan-400" />
          Academic Information
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="text-gray-400">University</label>

            <div className="relative">
              <FaUniversity className="absolute top-4 left-4 text-cyan-400" />

              <input
                type="text"
                value="XYZ University"
                className="w-full mt-2 bg-slate-800 border border-slate-700 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div>
            <label className="text-gray-400">Course</label>

            <input
              type="text"
              value="Computer Science"
              className="w-full mt-2 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="text-gray-400">Semester</label>

            <input
              type="text"
              value="3rd Semester"
              className="w-full mt-2 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="text-gray-400">CGPA</label>

            <input
              type="text"
              value="8.9"
              className="w-full mt-2 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
            />
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="bg-slate-900 border border-cyan-500/20 rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-6">Skills</h2>

        <input
          type="text"
          value="React, Node.js, MongoDB, JavaScript, Tailwind CSS"
          className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
        />
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-5">
        <button className="flex items-center gap-3 bg-slate-700 hover:bg-slate-600 px-6 py-3 rounded-xl transition">
          <FaTimes />
          Cancel
        </button>

        <button className="flex items-center gap-3 bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-8 py-3 rounded-xl transition">
          <FaSave />
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default EditProfile;
