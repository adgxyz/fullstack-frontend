import { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { FaGoogle, FaGithub, FaTwitter } from "react-icons/fa";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === "signup" && password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // for now, just simulate login
    if (email.trim() && password.trim()) {
      login(email);
      navigate("/protected");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-10 -left-20 w-72 h-72 bg-pink-400 rounded-full blur-3xl opacity-30 animate-pulse" />
      <div className="absolute bottom-10 -right-20 w-72 h-72 bg-indigo-400 rounded-full blur-3xl opacity-30 animate-pulse" />

      <motion.div
        className="relative z-10 bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-10 w-full max-w-md border border-white/20"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Tabs */}
        <div className="flex justify-center mb-6">
          <button
            onClick={() => setMode("login")}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition ${
              mode === "login"
                ? "bg-indigo-500 text-white"
                : "text-gray-200 hover:text-white"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setMode("signup")}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition ${
              mode === "signup"
                ? "bg-indigo-500 text-white"
                : "text-gray-200 hover:text-white"
            }`}
          >
            Signup
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            autoComplete="off"
            placeholder="Email"
            className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {mode === "signup" && (
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          )}

          <motion.button
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-3 rounded-xl font-semibold shadow-lg hover:opacity-90 transition"
          >
            {mode === "login" ? "Login" : "Create Account"}
          </motion.button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-grow h-px bg-white/20"></div>
          <span className="text-gray-300 text-sm">or</span>
          <div className="flex-grow h-px bg-white/20"></div>
        </div>

        {/* Social login */}
        <div className="flex justify-center gap-6">
          <button className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition">
            <FaGoogle className="text-white text-xl" />
          </button>
          <button className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition">
            <FaGithub className="text-white text-xl" />
          </button>
          <button className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition">
            <FaTwitter className="text-white text-xl" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
