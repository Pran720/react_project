import React from "react";
import { FaBookOpen, FaUserTie, FaClock, FaPlayCircle } from "react-icons/fa";

const courses = [
  {
    id: 1,
    title: "React.js Development",
    instructor: "John Smith",
    duration: "8 Weeks",
    progress: 80,
    lessons: 32,
  },
  {
    id: 2,
    title: "Node.js & Express",
    instructor: "Sarah Johnson",
    duration: "6 Weeks",
    progress: 65,
    lessons: 28,
  },
  {
    id: 3,
    title: "MongoDB",
    instructor: "David Miller",
    duration: "5 Weeks",
    progress: 40,
    lessons: 20,
  },
  {
    id: 4,
    title: "JavaScript ES6",
    instructor: "Emily Watson",
    duration: "4 Weeks",
    progress: 90,
    lessons: 18,
  },
  {
    id: 5,
    title: "Tailwind CSS",
    instructor: "Michael Brown",
    duration: "3 Weeks",
    progress: 70,
    lessons: 15,
  },
  {
    id: 6,
    title: "Git & GitHub",
    instructor: "Chris Evans",
    duration: "2 Weeks",
    progress: 55,
    lessons: 10,
  },
];

const StudentCoursePage = () => {
  return (
    <div className="space-y-8">
      {/* Heading */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold">My Courses</h1>
          <p className="text-gray-400 mt-2">Continue your enrolled courses.</p>
        </div>

        <button className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-6 py-3 rounded-xl transition">
          Browse Courses
        </button>
      </div>

      {/* Course Cards */}
      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-slate-900 rounded-2xl border border-cyan-500/20 p-6 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all duration-300"
          >
            {/* Icon */}
            <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mb-5">
              <FaBookOpen className="text-3xl text-cyan-400" />
            </div>

            {/* Title */}
            <h2 className="text-2xl font-bold mb-3">{course.title}</h2>

            {/* Instructor */}
            <div className="flex items-center gap-3 text-gray-400 mb-3">
              <FaUserTie className="text-cyan-400" />
              {course.instructor}
            </div>

            {/* Duration */}
            <div className="flex items-center gap-3 text-gray-400 mb-5">
              <FaClock className="text-cyan-400" />
              {course.duration}
            </div>

            {/* Lessons */}
            <p className="text-gray-400 mb-4">Lessons : {course.lessons}</p>

            {/* Progress */}
            <div className="flex justify-between mb-2">
              <span>Progress</span>
              <span className="text-cyan-400">{course.progress}%</span>
            </div>

            <div className="w-full h-3 bg-slate-700 rounded-full">
              <div
                className="bg-cyan-400 h-3 rounded-full"
                style={{
                  width: `${course.progress}%`,
                }}
              ></div>
            </div>

            {/* Button */}
            <button className="mt-6 w-full flex items-center justify-center gap-3 bg-cyan-500 hover:bg-cyan-400 text-black font-semibold py-3 rounded-xl transition">
              <FaPlayCircle />
              Continue Learning
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentCoursePage;
