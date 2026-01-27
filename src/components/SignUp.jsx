import { useDispatch } from "react-redux";
import Logo from "../assests/logo.png";
import { postUserData, setSignUp } from "../features/userSlice";
import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Signup() {
  const dispatch = useDispatch();
  const [userData, setUserData] = useState({});
  const [error, setError] = useState({});
  const navigate = useNavigate();

  function handleChange(e) {
    const { value, name } = e.target;
    setUserData((prev) => ({ ...prev, [name]: value }));
  }

  function handleUserSignIn(e) {
    e.preventDefault();
    if (!handleValidation(userData)) return;
    alert(`Welcome ${userData.fullName} on board`);
    dispatch(postUserData(userData));
    dispatch(setSignUp());
    navigate("/login");
    setUserData({});
  }

  function handleValidation(userData) {
    const err = {};
    if (!userData.fullName) err.fullName = `Required FullName`;

    if (!userData.password) {
      err.password = `Required Password`;
    }
    if (!userData.rePassword) {
      err.rePassword = `Required to write password again`;
    }
    if (
      userData.password &&
      userData.rePassword &&
      userData.password !== userData.rePassword
    ) {
      err.rePassword = `Password do not match`;
    }
    if (!userData.category) err.category = `Required Category Selection`;
    setError(err);
    return Object.keys(err).length === 0;
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-[#111111] border border-white/10 rounded-2xl shadow-xl p-8">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <img
            src={Logo}
            alt="blogorena-logo"
            className="w-15 h-15 cursor-pointer"
          />
        </div>

        {/* Heading */}
        <h1 className="text-white text-2xl font-semibold text-center">
          Signup
        </h1>
        <p className="text-gray-400 text-sm text-center mt-1">
          Create your Blogorena account
        </p>

        {/* Form */}
        <form className="mt-6 space-y-4" onSubmit={handleUserSignIn}>
          <div>
            <label className="block text-gray-400 text-sm mb-1">
              Full name
            </label>
            <input
              type="text"
              name="fullName"
              onChange={handleChange}
              value={userData.fullName || ""}
              placeholder="Enter your full name"
              className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            {error.fullName && (
              <span className="text-red-500">{error.fullName}</span>
            )}
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-1">Email</label>
            <input
              type="email"
              name="email"
              onChange={handleChange}
              value={userData.email || ""}
              placeholder="Enter Valid Email"
              className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            {error.email && <span className="text-red-500">{error.email}</span>}
          </div>

          <div className="flex gap-4">
            <div className="w-1/2">
              <label className="block text-gray-400 text-sm mb-1">
                Create password
              </label>
              <input
                type="password"
                name="password"
                onChange={handleChange}
                value={userData.password || ""}
                placeholder="Create a strong password"
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              {error.password && (
                <span className="text-red-500">{error.password}</span>
              )}
            </div>

            <div className="w-1/2">
              <label className="block text-gray-400 text-sm mb-1">
                Re-enter password
              </label>
              <input
                type="password"
                name="rePassword"
                onChange={handleChange}
                value={userData.rePassword || ""}
                placeholder="Re-enter your password"
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              {error.rePassword && (
                <span className="text-red-500">{error.rePassword}</span>
              )}
            </div>
          </div>

          <div>
            <div className="blogCategory flex flex-col gap-4">
              <label htmlFor="blogCategory" className="text-white">
                Category
              </label>
              <select
                onChange={handleChange}
                name="category"
                value={userData.category || ""}
                className="p-3 rounded-xl bg-[#1f1f1f] text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-[#3b82f6] transition-all cursor-pointer"
              >
                <option value="" disabled selected className="text-gray-500">
                  Select a category
                </option>
                <option value="Technology">Technology</option>
                <option value="Business And Marketing">
                  Business And Marketing
                </option>
                <option value="Political and Civil Administration">
                  Political And Civil Administration
                </option>
                <option value="Health And Wellness">Health And Wellness</option>
                <option value="Education And Learning">
                  Education And Learning
                </option>
                <option value="Lifestyle And Travel">
                  Lifestyle And Travel
                </option>
                <option value="Science And Innovation">
                  Science And Innovation
                </option>
                <option value="Entertainment And Media">
                  Entertainment And Media
                </option>
              </select>
            </div>
            {error.category && (
              <span className="text-red-500">{error.category}</span>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full mt-2 bg-blue-600 hover:bg-blue-500 transition text-white py-3 rounded-xl font-medium cursor-pointer"
          >
            Sign up
          </button>
        </form>

        {/* Footer */}
        <button type="button" onClick={() => dispatch(setSignUp())}>
          <NavLink to="/login">
            <p className="text-center text-gray-400 text-sm mt-6">
              Already have an account?{" "}
              <span className="text-blue-500 hover:underline cursor-pointer">
                Log in
              </span>
            </p>
          </NavLink>
        </button>
      </div>
    </div>
  );
}
