import React from "react";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
      {/* Login Card */}
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl rounded-3xl p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white">Welcome Back</h1>

          <p className="text-gray-200 mt-2">Login to continue your journey</p>
        </div>

        {/* Form */}
        <form className="space-y-6">
          {/* Email */}
          <div>
            <label className="block text-white mb-2 font-medium">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="
                w-full
                p-4
                rounded-xl
                bg-white/20
                text-white
                placeholder-gray-200
                border border-white/30
                focus:outline-none
                focus:ring-2
                focus:ring-cyan-400
              "
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-white mb-2 font-medium">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              className="
                w-full
                p-4
                rounded-xl
                bg-white/20
                text-white
                placeholder-gray-200
                border border-white/30
                focus:outline-none
                focus:ring-2
                focus:ring-cyan-400
              "
            />
          </div>

          {/* Remember Me */}
          <div className="flex justify-between items-center text-white">
            <label className="flex items-center gap-2">
              <input type="checkbox" />
              Remember Me
            </label>

            <a href="#" className="hover:text-cyan-300">
              Forgot Password?
            </a>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="
              w-full
              py-4
              rounded-xl
              font-bold
              text-lg
              bg-gradient-to-r
              from-cyan-500
              to-blue-600
              text-white
              hover:scale-105
              duration-300
              shadow-lg
            "
          >
            Login
          </button>
        </form>

        {/* Register */}
        <div className="text-center mt-8 text-white">
          Don't have an account?
          <Link to="/register" className="font-bold pl-2">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
