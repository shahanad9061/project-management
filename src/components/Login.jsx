// src/pages/Login.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "SuperAdmin",
  });
  const [loading, setLoading] = useState(false); // Loading state
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setLoading(true); // Start loading

    // Simulate API call delay
    setTimeout(() => {
      console.log("Login Data:", formData);
      setLoading(false); // Stop loading
      navigate("/analytics"); // Navigate to dashboard
    }, 2000); // 2 seconds delay
  };

  return (
    <div className="relative w-screen min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* 🔹 Animated Background Blobs */}
      <motion.div
        initial={{ x: "-50%", y: "-50%" }}
        animate={{ x: ["-50%", "50%", "-50%"], y: ["-50%", "50%", "-50%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute w-[2000px] h-[2000px] rounded-full bg-white/5 blur-3xl"
      />
      <motion.div
        initial={{ x: "50%", y: "50%" }}
        animate={{ x: ["50%", "-50%", "50%"], y: ["50%", "-50%", "50%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute w-[2200px] h-[2200px] rounded-full bg-gray-500/5 blur-3xl"
      />

      {/* 🔹 Login Card */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-md bg-gray-900/90 text-white rounded-2xl shadow-2xl p-8 backdrop-blur-lg"
      >
        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-extrabold text-center mb-8 tracking-wide"
        >
          Project Management Login
        </motion.h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-black/70 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-white focus:outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-black/70 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-white focus:outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Role
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-black/70 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-white focus:outline-none transition"
            >
              <option value="Admin">Admin</option>
              <option value="SuperAdmin">SuperAdmin</option>
              <option value="Trainee">Trainee</option>
              <option value="Employee">Employee</option>
            </select>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full bg-white text-black font-semibold py-2 rounded-lg shadow-lg transition hover:bg-gray-200 flex justify-center items-center"
          >
            {loading ? (
              <motion.div
                className="w-6 h-6 border-4 border-t-black border-white rounded-full animate-spin"
              ></motion.div>
            ) : (
              "Login"
            )}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
