import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate(); // for navigation
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "Admin",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Registration Data:", formData);
    // TODO: send registration data to backend
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Animated Background */}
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

      {/* Registration Card */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-md bg-gray-900/90 text-white rounded-2xl shadow-2xl p-8 mx-4 backdrop-blur-lg"
      >
        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-extrabold text-center mb-8 tracking-wide"
        >
          Project Management Registration
        </motion.h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-black/70 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-white focus:outline-none transition"
            />
          </div>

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
            className="w-full bg-white text-black font-semibold py-2 rounded-lg shadow-lg transition hover:bg-gray-200"
          >
            Register
          </motion.button>
        </form>

        {/* Already registered link */}
        <div className="mt-4 text-center">
          <p className="text-gray-300">
            Already have an account?{" "}
            <button
              onClick={() => navigate("/")}
              className="text-white font-semibold hover:underline"
            >
              Login
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
