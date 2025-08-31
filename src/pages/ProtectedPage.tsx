import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChartPie, FaUser, FaCog, FaSignOutAlt } from "react-icons/fa";

export default function ProtectedPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showWelcome, setShowWelcome] = useState(true);
  const username = "Mr. Wick";

  useEffect(() => {
    const timer = setTimeout(() => setShowWelcome(false), 2000); // 2s animation
    return () => clearTimeout(timer);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Welcome animation overlay */}
      <AnimatePresence>
        {showWelcome && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-blue-600 z-50"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-white font-bold text-3xl sm:text-5xl"
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              Welcome back, {username}!
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dashboard layout */}
      <div className="flex flex-col md:flex-row h-screen">
        {/* Sidebar / Topbar */}
        <aside className="bg-white shadow-md w-full md:w-64 flex-shrink-0">
          <div className="p-4 text-xl font-bold text-blue-600 border-b">
            The Continental
          </div>
          <nav className="flex md:flex-col gap-4 p-4 text-gray-700 overflow-x-auto md:overflow-visible">
            <a href="#" className="hover:text-blue-600">
              Dashboard
            </a>
            <a href="#" className="hover:text-blue-600">
              Settings
            </a>
            <a href="#" className="hover:text-blue-600">
              Profile
            </a>
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <h2 className="text-2xl font-semibold mb-4">
            Hi {username}, here’s your dashboard 👋
          </h2>

          {/* Responsive grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white rounded-xl shadow p-4">
              <h3 className="font-semibold mb-2">Stats</h3>
              <p className="text-gray-600">Some numbers here</p>
            </div>

            <div className="bg-white rounded-xl shadow p-4">
              <h3 className="font-semibold mb-2">Recent Activity</h3>
              <p className="text-gray-600">Activity feed here</p>
            </div>

            <div className="bg-white rounded-xl shadow p-4">
              <h3 className="font-semibold mb-2">Notifications</h3>
              <p className="text-gray-600">Alerts and messages</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
