// src/components/TopBar.jsx
import { useState } from "react";
import { BellIcon, UserCircleIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function TopBar() {
  const [notifications, setNotifications] = useState([
    { id: 1, message: "New meeting scheduled", read: false },
    { id: 2, message: "Project deadline approaching", read: false },
  ]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  // Navigate with loading
  const goToProfile = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/profile");
    }, 1000); // simulate loading
  };

  const handleLogout = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/");
    }, 1000); // simulate loading
  };

  return (
    <div className="flex justify-between items-center bg-white shadow px-6 py-3 fixed top-0 left-64 right-0 z-10">
      <h1 className="text-xl font-bold text-gray-800"></h1>

      <div className="flex items-center gap-4 relative">
        {/* Notification */}
        <div className="relative">
          <button
            className="p-2 rounded hover:bg-gray-100"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <BellIcon className="h-6 w-6 text-gray-600" />
            {unreadCount > 0 && (
              <span className="absolute top-0 right-0 inline-flex items-center justify-center w-4 h-4 text-xs font-bold text-white bg-red-600 rounded-full">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Dropdown */}
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white border rounded shadow-lg overflow-hidden z-20">
              <div className="flex justify-between items-center px-4 py-2 border-b">
                <span className="font-semibold text-gray-700">Notifications</span>
                <button
                  className="text-sm text-blue-600 hover:underline"
                  onClick={markAllRead}
                >
                  Mark all read
                </button>
              </div>
              <ul>
                {notifications.length === 0 && (
                  <li className="px-4 py-2 text-gray-500 text-sm">
                    No notifications
                  </li>
                )}
                {notifications.map((n) => (
                  <li
                    key={n.id}
                    className={`px-4 py-2 text-sm ${
                      n.read
                        ? "text-gray-400"
                        : "text-gray-700 font-medium"
                    } hover:bg-gray-100 cursor-pointer`}
                  >
                    {n.message}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Profile */}
        <button
          onClick={goToProfile}
          className="p-2 rounded hover:bg-gray-100 relative"
        >
          <UserCircleIcon className="h-8 w-8 text-gray-600" />
          {loading && (
            <motion.div
              className="absolute inset-0 bg-black/30 flex items-center justify-center rounded-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            </motion.div>
          )}
        </button>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 relative"
        >
          Logout
          {loading && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center rounded"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            </motion.div>
          )}
        </button>
      </div>
    </div>
  );
}
