import React from "react";
import {
  Link} from 'react-router-dom'

const Home = () => {
  return (
    <section className="relative min-h-[90vh] bg-slate-950 overflow-hidden flex items-center justify-center px-8">
      {/* Background Glow */}
      <div className="absolute w-96 h-96 bg-cyan-500/20 blur-[120px] rounded-full top-10 left-10"></div>
      <div className="absolute w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full bottom-10 right-10"></div>

      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      {/* Floating Code */}
      <div className="absolute top-16 left-10 text-cyan-400/10 text-7xl font-bold rotate-[-20deg] select-none">
        {"</>"}
      </div>

      <div className="absolute bottom-20 right-16 text-cyan-400/10 text-8xl font-bold rotate-12 select-none">
        {"{}"}
      </div>

      <div className="absolute top-1/2 right-32 text-cyan-400/10 text-6xl font-bold select-none">
        {"React"}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
          Welcome to
          <br />
          <span className="text-cyan-400 drop-shadow-[0_0_20px_#22d3ee]">
            React World
          </span>
        </h1>

        <p className="mt-8 text-lg text-gray-300 leading-8">
          Build fast, modern, and interactive web applications with React.
          Explore reusable components, efficient state management, and elegant
          UI design while creating responsive experiences that users love. Turn
          your ideas into powerful applications with clean code and creativity.
        </p>

        <div className="mt-10 flex justify-center gap-6">
          <Link to="/dashboard" className="px-8 py-3 rounded-lg bg-cyan-400 text-black font-semibold shadow-[0_0_20px_#22d3ee] hover:scale-105 transition-all duration-300 hover:shadow-[0_0_35px_#22d3ee]">
            Get Started
          </Link>

          <button className="px-8 py-3 rounded-lg border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300 hover:shadow-[0_0_20px_#22d3ee]">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Home;
