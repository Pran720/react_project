import React from "react";
import {
  FaClipboardList,
  FaCalendarAlt,
  FaBook,
  FaCheckCircle,
  FaClock,
  FaExclamationTriangle,
} from "react-icons/fa";

const assignments = [
  {
    id: 1,
    title: "React Portfolio Website",
    subject: "React.js",
    due: "12 July 2026",
    marks: 100,
    status: "Pending",
  },
  {
    id: 2,
    title: "Express CRUD API",
    subject: "Node.js",
    due: "15 July 2026",
    marks: 100,
    status: "Pending",
  },
  {
    id: 3,
    title: "MongoDB Student Database",
    subject: "MongoDB",
    due: "18 July 2026",
    marks: 100,
    status: "Submitted",
  },
  {
    id: 4,
    title: "JavaScript ES6 Quiz",
    subject: "JavaScript",
    due: "08 July 2026",
    marks: 50,
    status: "Overdue",
  },
];

const StudentAssignmentPage = () => {
  return (
    <div className="space-y-8">
      {/* Heading */}
      <div>
        <h1 className="text-4xl font-bold">Assignments</h1>
        <p className="text-gray-400 mt-2">Track and submit your assignments.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 rounded-2xl p-6 border border-cyan-500/20">
          <FaClipboardList className="text-4xl text-cyan-400 mb-4" />
          <h2 className="text-4xl font-bold">15</h2>
          <p className="text-gray-400 mt-2">Total Assignments</p>
        </div>

        <div className="bg-slate-900 rounded-2xl p-6 border border-cyan-500/20">
          <FaCheckCircle className="text-4xl text-green-400 mb-4" />
          <h2 className="text-4xl font-bold">10</h2>
          <p className="text-gray-400 mt-2">Submitted</p>
        </div>

        <div className="bg-slate-900 rounded-2xl p-6 border border-cyan-500/20">
          <FaClock className="text-4xl text-yellow-400 mb-4" />
          <h2 className="text-4xl font-bold">5</h2>
          <p className="text-gray-400 mt-2">Pending</p>
        </div>
      </div>

      {/* Assignment Table */}
      <div className="bg-slate-900 rounded-2xl border border-cyan-500/20 overflow-hidden">
        <div className="p-6 border-b border-slate-700">
          <h2 className="text-2xl font-bold">Assignment List</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-800">
              <tr>
                <th className="text-left p-5">Assignment</th>
                <th className="text-left p-5">Subject</th>
                <th className="text-left p-5">Due Date</th>
                <th className="text-left p-5">Marks</th>
                <th className="text-left p-5">Status</th>
                <th className="text-center p-5">Action</th>
              </tr>
            </thead>

            <tbody>
              {assignments.map((assignment) => (
                <tr
                  key={assignment.id}
                  className="border-b border-slate-800 hover:bg-slate-800 transition"
                >
                  <td className="p-5">
                    <div className="flex items-center gap-3">
                      <FaClipboardList className="text-cyan-400" />
                      {assignment.title}
                    </div>
                  </td>

                  <td className="p-5">
                    <div className="flex items-center gap-2">
                      <FaBook className="text-cyan-400" />
                      {assignment.subject}
                    </div>
                  </td>

                  <td className="p-5">
                    <div className="flex items-center gap-2">
                      <FaCalendarAlt className="text-cyan-400" />
                      {assignment.due}
                    </div>
                  </td>

                  <td className="p-5">{assignment.marks}</td>

                  <td className="p-5">
                    {assignment.status === "Pending" && (
                      <span className="bg-yellow-500/20 text-yellow-400 px-4 py-2 rounded-full text-sm">
                        Pending
                      </span>
                    )}

                    {assignment.status === "Submitted" && (
                      <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm">
                        Submitted
                      </span>
                    )}

                    {assignment.status === "Overdue" && (
                      <span className="bg-red-500/20 text-red-400 px-4 py-2 rounded-full text-sm flex items-center gap-2 w-fit">
                        <FaExclamationTriangle />
                        Overdue
                      </span>
                    )}
                  </td>

                  <td className="p-5 text-center">
                    {assignment.status === "Submitted" ? (
                      <button className="bg-green-500 hover:bg-green-400 text-black px-5 py-2 rounded-lg font-semibold transition">
                        View
                      </button>
                    ) : (
                      <button className="bg-cyan-500 hover:bg-cyan-400 text-black px-5 py-2 rounded-lg font-semibold transition">
                        Submit
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentAssignmentPage;
