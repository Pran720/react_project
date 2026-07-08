import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <section className="min-h-screen bg-slate-950 text-white py-20 px-8">
      {/* Heading */}
      <div className="text-center">
        <p className="text-cyan-400 uppercase tracking-[5px] font-semibold">
          Contact Us
        </p>

        <h1 className="text-5xl font-bold mt-4">
          Let's
          <span className="text-cyan-400 drop-shadow-[0_0_15px_#22d3ee]">
            {" "}
            Connect
          </span>
        </h1>

        <p className="text-gray-400 mt-5 max-w-2xl mx-auto text-lg">
          Have a project in mind or just want to say hello? We'd love to hear
          from you. Fill out the form below and we'll get back to you soon.
        </p>
      </div>

      {/* Main Section */}
      <div className="max-w-7xl mx-auto mt-20 grid lg:grid-cols-2 gap-12">
        {/* Left Side */}
        <div className="space-y-8">
          <div className="bg-slate-900 border border-cyan-500/20 rounded-2xl p-6 flex items-center gap-5 hover:border-cyan-400 hover:shadow-[0_0_20px_#22d3ee] transition-all">
            <div className="w-16 h-16 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 text-2xl">
              <FaPhoneAlt />
            </div>

            <div>
              <h3 className="text-xl font-semibold">Phone</h3>
              <p className="text-gray-400 mt-2">+91 98765 43210</p>
            </div>
          </div>

          <div className="bg-slate-900 border border-cyan-500/20 rounded-2xl p-6 flex items-center gap-5 hover:border-cyan-400 hover:shadow-[0_0_20px_#22d3ee] transition-all">
            <div className="w-16 h-16 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 text-2xl">
              <FaEnvelope />
            </div>

            <div>
              <h3 className="text-xl font-semibold">Email</h3>
              <p className="text-gray-400 mt-2">prandev@example.com</p>
            </div>
          </div>

          <div className="bg-slate-900 border border-cyan-500/20 rounded-2xl p-6 flex items-center gap-5 hover:border-cyan-400 hover:shadow-[0_0_20px_#22d3ee] transition-all">
            <div className="w-16 h-16 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 text-2xl">
              <FaMapMarkerAlt />
            </div>

            <div>
              <h3 className="text-xl font-semibold">Location</h3>
              <p className="text-gray-400 mt-2">Bhubaneswar, Odisha, India</p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="bg-slate-900 border border-cyan-500/20 rounded-3xl p-8 shadow-[0_0_20px_rgba(34,211,238,0.15)]">
          <h2 className="text-3xl font-bold mb-8">
            Send a<span className="text-cyan-400"> Message</span>
          </h2>

          <form className="space-y-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-slate-950 border border-cyan-500/20 rounded-xl px-5 py-4 outline-none focus:border-cyan-400 text-white"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-slate-950 border border-cyan-500/20 rounded-xl px-5 py-4 outline-none focus:border-cyan-400 text-white"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full bg-slate-950 border border-cyan-500/20 rounded-xl px-5 py-4 outline-none focus:border-cyan-400 text-white"
            />

            <textarea
              rows="6"
              placeholder="Write your message..."
              className="w-full bg-slate-950 border border-cyan-500/20 rounded-xl px-5 py-4 outline-none focus:border-cyan-400 text-white resize-none"
            ></textarea>

            <button
              type="button"
              className="w-full py-4 rounded-xl bg-cyan-400 text-black font-bold shadow-[0_0_20px_#22d3ee] hover:scale-[1.02] transition-all duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
