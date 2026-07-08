import React from "react";

const About = () => {
  return (
    <section className="min-h-screen bg-slate-950 text-white py-20">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div>
          <p className="text-cyan-400 uppercase tracking-[5px] font-semibold">
            About React
          </p>

          <h1 className="text-6xl font-bold mt-4 leading-tight">
            Build Modern
            <br />
            <span className="text-cyan-400 drop-shadow-[0_0_20px_#22d3ee]">
              Web Applications
            </span>
          </h1>

          <p className="mt-8 text-gray-400 text-lg leading-8">
            React is a powerful JavaScript library used for creating fast,
            interactive, and scalable user interfaces. It enables developers to
            build reusable components and modern web applications with ease.
          </p>

          <button className="mt-10 px-8 py-4 rounded-xl bg-cyan-400 text-black font-semibold shadow-[0_0_20px_#22d3ee] hover:scale-105 duration-300">
            Learn More
          </button>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-center">
          <div className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>

          <img
            src="https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg"
            alt="Developer"
            className="relative w-[520px] rounded-3xl border border-cyan-500/20 shadow-[0_0_40px_#22d3ee]"
          />
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-8 mt-24">
        <h2 className="text-center text-5xl font-bold">
          Why Choose
          <span className="text-cyan-400"> React?</span>
        </h2>

        <p className="text-center text-gray-400 mt-5 mb-16">
          Everything you need to build beautiful and powerful web applications.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-slate-900 rounded-2xl overflow-hidden border border-cyan-500/20 hover:shadow-[0_0_25px_#22d3ee] duration-300">
            <img
              src="https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg"
              className="w-full h-48 object-cover"
              alt=""
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-cyan-400">
                Component Based
              </h3>
              <p className="text-gray-400 mt-3">
                Build reusable UI components to create clean and maintainable
                applications.
              </p>
            </div>
          </div>

          <div className="bg-slate-900 rounded-2xl overflow-hidden border border-cyan-500/20 hover:shadow-[0_0_25px_#22d3ee] duration-300">
            <img
              src="https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg"
              className="w-full h-48 object-cover"
              alt=""
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-cyan-400">
                Fast Performance
              </h3>
              <p className="text-gray-400 mt-3">
                Virtual DOM ensures blazing-fast rendering and smooth user
                experiences.
              </p>
            </div>
          </div>

          <div className="bg-slate-900 rounded-2xl overflow-hidden border border-cyan-500/20 hover:shadow-[0_0_25px_#22d3ee] duration-300">
            <img
              src="https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg"
              className="w-full h-48 object-cover"
              alt=""
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-cyan-400">
                Responsive Design
              </h3>
              <p className="text-gray-400 mt-3">
                Build websites that look perfect on desktop, tablet, and mobile.
              </p>
            </div>
          </div>

          <div className="bg-slate-900 rounded-2xl overflow-hidden border border-cyan-500/20 hover:shadow-[0_0_25px_#22d3ee] duration-300">
            <img
              src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg"
              className="w-full h-48 object-cover"
              alt=""
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-cyan-400">Modern UI</h3>
              <p className="text-gray-400 mt-3">
                Create elegant interfaces with React and Tailwind CSS.
              </p>
            </div>
          </div>

          <div className="bg-slate-900 rounded-2xl overflow-hidden border border-cyan-500/20 hover:shadow-[0_0_25px_#22d3ee] duration-300">
            <img
              src="https://images.pexels.com/photos/3861972/pexels-photo-3861972.jpeg"
              className="w-full h-48 object-cover"
              alt=""
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-cyan-400">
                Easy to Learn
              </h3>
              <p className="text-gray-400 mt-3">
                Simple syntax and excellent documentation make React beginner
                friendly.
              </p>
            </div>
          </div>

          <div className="bg-slate-900 rounded-2xl overflow-hidden border border-cyan-500/20 hover:shadow-[0_0_25px_#22d3ee] duration-300">
            <img
              src="https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg"
              className="w-full h-48 object-cover"
              alt=""
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-cyan-400">
                Huge Community
              </h3>
              <p className="text-gray-400 mt-3">
                Millions of developers worldwide contribute to the React
                ecosystem.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
