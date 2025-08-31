import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function WelcomePage() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-black overflow-hidden">
      {/* Cinematic glow lines */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 animate-[glow_3s_ease-in-out_infinite]" />
        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-[glow_3s_ease-in-out_infinite_reverse]" />
      </div>

      <motion.div
        className="relative z-10 text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        {/* Hero title */}
        <h1 className="text-5xl sm:text-6xl font-extrabold text-white tracking-wide drop-shadow-lg mb-4">
          Welcome ✨
        </h1>

        {/* Tagline */}
        <p className="text-gray-400 text-lg sm:text-xl mb-8 drop-shadow-md">
          Your hub for learning and mastery{" "}
        </p>

        {/* CTA Button */}
        <Link
          to="/login"
          className="inline-block px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-500 text-white font-semibold shadow-lg hover:scale-105 transition-transform"
        >
          Get Strated
        </Link>
      </motion.div>

      {/* Neon grid floor effect */}
      <div className="absolute bottom-0 w-full h-48 bg-gradient-to-t from-black via-transparent to-transparent" />
    </div>
  );
}
