import React from "react";
import {FaReact,FaCode,FaPalette, FaMobileAlt,FaRocket,FaDatabase,} from "react-icons/fa";

const Services = () => {
  return (
    <section className="bg-slate-950 text-white min-h-screen py-20 px-8">
      {/* Heading */}
      <div className="text-center mb-20">
        <h4 className="text-cyan-400 uppercase tracking-[5px] font-semibold">
          Our Services
        </h4>

        <h1 className="text-5xl font-bold mt-4">
          What We <span className="text-cyan-400">Provide</span>
        </h1>

        <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg">
          We build modern, responsive and high-performance web applications
          using the latest technologies with beautiful user interfaces.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Card 1 */}
        <div className="bg-slate-900 p-8 rounded-2xl border border-cyan-500/20 hover:border-cyan-400 hover:shadow-[0_0_25px_#22d3ee] duration-300">
          <FaReact className="text-5xl text-cyan-400 mb-6" />
          <h2 className="text-2xl font-bold mb-4">React Development</h2>
          <p className="text-gray-400">
            Build powerful, scalable and reusable React applications with modern
            UI designs.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-slate-900 p-8 rounded-2xl border border-cyan-500/20 hover:border-cyan-400 hover:shadow-[0_0_25px_#22d3ee] duration-300">
          <FaCode className="text-5xl text-cyan-400 mb-6" />
          <h2 className="text-2xl font-bold mb-4">Web Development</h2>
          <p className="text-gray-400">
            Create responsive websites using HTML, CSS, JavaScript and Tailwind
            CSS.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-slate-900 p-8 rounded-2xl border border-cyan-500/20 hover:border-cyan-400 hover:shadow-[0_0_25px_#22d3ee] duration-300">
          <FaPalette className="text-5xl text-cyan-400 mb-6" />
          <h2 className="text-2xl font-bold mb-4">UI / UX Design</h2>
          <p className="text-gray-400">
            Design beautiful, clean and user-friendly interfaces with smooth
            animations.
          </p>
        </div>

        {/* Card 4 */}
        <div className="bg-slate-900 p-8 rounded-2xl border border-cyan-500/20 hover:border-cyan-400 hover:shadow-[0_0_25px_#22d3ee] duration-300">
          <FaMobileAlt className="text-5xl text-cyan-400 mb-6" />
          <h2 className="text-2xl font-bold mb-4">Responsive Design</h2>
          <p className="text-gray-400">
            Build websites that work perfectly on desktop, tablet and mobile
            devices.
          </p>
        </div>

        {/* Card 5 */}
        <div className="bg-slate-900 p-8 rounded-2xl border border-cyan-500/20 hover:border-cyan-400 hover:shadow-[0_0_25px_#22d3ee] duration-300">
          <FaRocket className="text-5xl text-cyan-400 mb-6" />
          <h2 className="text-2xl font-bold mb-4">Performance</h2>
          <p className="text-gray-400">
            Optimize applications for faster loading, better SEO and smoother
            performance.
          </p>
        </div>

        {/* Card 6 */}
        <div className="bg-slate-900 p-8 rounded-2xl border border-cyan-500/20 hover:border-cyan-400 hover:shadow-[0_0_25px_#22d3ee] duration-300">
          <FaDatabase className="text-5xl text-cyan-400 mb-6" />
          <h2 className="text-2xl font-bold mb-4">Backend Integration</h2>
          <p className="text-gray-400">
            Connect your frontend with APIs, databases and authentication
            systems.
          </p>
        </div>
      </div>

      {/* Bottom Banner */}
      <div className="max-w-6xl mx-auto mt-24 bg-slate-900 border border-cyan-500/20 rounded-3xl p-12 text-center hover:shadow-[0_0_35px_#22d3ee] duration-300">
        <h2 className="text-4xl font-bold">
          Let's Build Something
          <span className="text-cyan-400"> Amazing Together</span>
        </h2>

        <p className="text-gray-400 mt-6 text-lg">
          Modern websites with elegant design, responsive layouts and high
          performance.
        </p>

        <button className="mt-8 bg-cyan-400 text-black px-8 py-3 rounded-xl font-semibold shadow-[0_0_20px_#22d3ee] hover:scale-105 duration-300">
          Contact Us
        </button>
      </div>
    </section>
  );
};

export default Services;
