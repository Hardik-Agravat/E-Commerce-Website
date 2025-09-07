import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="min-h-[70vh] grid md:grid-cols-2 gap-10 items-center bg-gradient-to-br from-pink-50 via-blue-50 to-purple-100 p-8 rounded-2xl shadow-xl"
    >
      <div>
        <motion.h1
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.7, type: "spring" }}
          className="text-5xl font-extrabold text-purple-700 drop-shadow mb-4"
        >
          Welcome to <span className="text-blue-600">E-Shop</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="mt-2 text-lg text-gray-700"
        >
          A simple e-commerce single page application built for an internship assignment. Browse products and try the cart persistence flow.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-8 flex gap-4"
        >
          <Link to="/products" className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-lg shadow hover:from-blue-600 hover:to-purple-600 transition font-semibold text-lg">Browse Products</Link>
          <Link to="/signup" className="px-6 py-3 border-2 border-purple-500 text-purple-700 rounded-lg font-semibold text-lg hover:bg-purple-50 transition">Create Account</Link>
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.7, type: "spring" }}
        className="flex justify-center"
      >
        <img src="https://picsum.photos/800/500?shopping" alt="shop" className="rounded-2xl shadow-2xl border-4 border-purple-100" />
      </motion.div>
    </motion.div>
  );
}
