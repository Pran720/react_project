import React from "react";
import {FaEnvelope,FaPhone,FaGraduationCap,FaUniversity,FaMapMarkerAlt,FaCalendarAlt,FaBook,FaClipboardCheck,FaAward,FaEdit,} from "react-icons/fa";
import { Link } from "react-router-dom";

const ProfilePage = () => {
  return (
    <div className="space-y-8">
      {/* Profile Banner */}
      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center gap-6">
          <img
            src="https://images.unsplash.com/photo-1709380847572-d9dc4ba2db04"
            alt="Student"
            className="w-32 h-32 rounded-full border-4 border-white"
          />

          <div>
            <h1 className="text-4xl font-bold text-white">
              Prangya Paramita Behera
            </h1>

            <p className="text-cyan-100 text-lg mt-2">
              MERN Stack Development Student
            </p>

            <div className="flex gap-4 mt-4">
              <span className="bg-white/20 px-4 py-2 rounded-full">
                Roll No : 21019
              </span>

              <span className="bg-white/20 px-4 py-2 rounded-full">
                4th Semester
              </span>
            </div>
          </div>
        </div>

        <Link to={"/dashboard/editprofile"} className="mt-6 md:mt-0 bg-white text-cyan-600 font-semibold px-6 py-3 rounded-xl hover:bg-slate-200 transition flex items-center gap-2">
          <FaEdit />
          Edit Profile
        </Link>
      </div>

      {/* Stats */}
      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 rounded-2xl p-6 border border-cyan-500/20">
          <FaBook className="text-4xl text-cyan-400 mb-4" />
          <h2 className="text-3xl font-bold">08</h2>
          <p className="text-gray-400 mt-2">Courses</p>
        </div>

        <div className="bg-slate-900 rounded-2xl p-6 border border-cyan-500/20">
          <FaClipboardCheck className="text-4xl text-cyan-400 mb-4" />
          <h2 className="text-3xl font-bold">22</h2>
          <p className="text-gray-400 mt-2">Assignments Submitted</p>
        </div>

        <div className="bg-slate-900 rounded-2xl p-6 border border-cyan-500/20">
          <FaAward className="text-4xl text-cyan-400 mb-4" />
          <h2 className="text-3xl font-bold">94%</h2>
          <p className="text-gray-400 mt-2">Attendance</p>
        </div>

        <div className="bg-slate-900 rounded-2xl p-6 border border-cyan-500/20">
          <FaGraduationCap className="text-4xl text-cyan-400 mb-4" />
          <h2 className="text-3xl font-bold">8.9</h2>
          <p className="text-gray-400 mt-2">CGPA</p>
        </div>
      </div>

      {/* Personal Information */}
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-slate-900 rounded-2xl p-8 border border-cyan-500/20">
          <h2 className="text-2xl font-bold mb-6">Personal Information</h2>

          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <FaEnvelope className="text-cyan-400" />
              <span>prangya@gmail.com</span>
            </div>

            <div className="flex items-center gap-4">
              <FaPhone className="text-cyan-400" />
              <span>+91 9876543210</span>
            </div>

            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-cyan-400" />
              <span>Bhubaneswar, Odisha</span>
            </div>

            <div className="flex items-center gap-4">
              <FaCalendarAlt className="text-cyan-400" />
              <span>Joined : August 2025</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-2xl p-8 border border-cyan-500/20">
          <h2 className="text-2xl font-bold mb-6">Academic Information</h2>

          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <FaUniversity className="text-cyan-400" />
              <span>XYZ University</span>
            </div>

            <div className="flex items-center gap-4">
              <FaGraduationCap className="text-cyan-400" />
              <span>B.Tech Computer Science</span>
            </div>

            <div className="flex items-center gap-4">
              <FaBook className="text-cyan-400" />
              <span>Web Development Specialization</span>
            </div>

            <div className="flex items-center gap-4">
              <FaAward className="text-cyan-400" />
              <span>Overall Grade : A+</span>
            </div>
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="bg-slate-900 rounded-2xl p-8 border border-cyan-500/20">
        <h2 className="text-2xl font-bold mb-6">Skills</h2>

        <div className="flex flex-wrap gap-4">
          {[
            "HTML",
            "CSS",
            "JavaScript",
            "React",
            "Tailwind CSS",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Git",
            "GitHub",
          ].map((skill) => (
            <span
              key={skill}
              className="bg-cyan-500/20 text-cyan-400 px-5 py-2 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
