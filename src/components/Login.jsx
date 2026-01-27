import { NavLink } from "react-router-dom";
import Logo from "../assests/logo.png";
import { useDispatch, useSelector } from "react-redux";
import { setSignUp, verifyLoginData } from "../features/userSlice";
import { useState } from "react";


export default function Login() {
  const dispatch = useDispatch();
  const [loginData, setLoginData] = useState({});
  const [error, setError] = useState({});
  const loginError = useSelector((state) => state.allUserData.error);

  function handleValidation(loginData) {
    const err = {};
    if (!loginData.email) err.email = `Required Email`;
    if (!loginData.password) err.password = `Required Password`;
    setError(err);
    return Object.keys(err).length === 0;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
  }

  function handleLogin(e) {
    e.preventDefault();
    if (!handleValidation(loginData)) return;
    dispatch(verifyLoginData(loginData));
  }
  // console.log(loginData);

  return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
        <div className="w-full max-w-sm bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-2xl">
          {/* Logo */}
          <div className="flex justify-center mb-4">
            <img
              src={Logo}
              alt="blogorena-logo"
              className="w-15 h-15 cursor-pointer"
            />
          </div>

          {/* form */}
          <form method="post" onSubmit={handleLogin}>
            {/* Title */}
            <h2 className="text-center text-white text-xl font-semibold mb-6">
              Welcome to Blogorena
            </h2>

            {/* Email */}
            <div className="mb-4">
              <label className="block text-sm text-gray-400 mb-1">Email</label>
              <input
                onChange={handleChange}
                type="email"
                name="email"
                value={loginData.email || ""}
                placeholder="hello@example.com"
                className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              {error.email && (
                <span className="text-red-500">{error.email}</span>
              )}
            </div>

            {/* Password */}
            <div className="mb-6">
              <label className="block text-sm text-gray-400 mb-1">
                Password
              </label>
              <input
                onChange={handleChange}
                type="password"
                name="password"
                value={loginData.password || ""}
                placeholder="••••••••"
                className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              {error.password && (
                <span className="text-red-500">{error.password}</span>
              )}
            </div>
            {loginError && (
              <div className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                <span className="font-medium">⚠️ Error:</span> {loginError}
              </div>
            )}

            {/* Button */}
            <button
              type="submit"
              className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition text-white font-medium shadow-lg shadow-blue-600/30 cursor-pointer"
            >
              Login
            </button>

            {/* Footer Links */}
            <div className="flex justify-between mt-4 text-sm">
              <button type="button" onClick={() => dispatch(setSignUp())}>
                <NavLink to="/signup" className="text-blue-500 hover:underline">
                  Create Account
                </NavLink>
              </button>
              <a href="#" className="text-blue-500 hover:underline">
                Forgot Password?
              </a>
            </div>
          </form>
        </div>
      </div>
  );
}
