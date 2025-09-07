import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { apiFetch } from "../utils/api.js";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

export default function Signup() {
  const { login } = useContext(AuthContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await apiFetch("/api/auth/signup", { method: "POST", body: { name, email, password } });
      toast.success("Signup successful! Please login.");
      navigate("/login");
    } catch (err) {
      if (err.message === "Email already exists") {
        toast.error("Email already exists");
      } else {
        toast.error(err.message || "Signup failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-full max-w-md bg-white/90 p-8 rounded-2xl shadow-2xl border border-blue-100"
      >
        <motion.h2
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="text-3xl font-extrabold text-blue-700 mb-6 text-center"
        >
          Signup
        </motion.h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <motion.input
            type="text"
            placeholder="Name"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-200 transition"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            required
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          />
          <motion.input
            type="email"
            placeholder="Email"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-200 transition"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          />
          <motion.input
            type="password"
            placeholder="Password"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-200 transition"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          />
          <motion.button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white p-3 rounded-lg shadow hover:from-purple-600 hover:to-blue-600 transition font-semibold text-lg"
            whileTap={{ scale: 0.97 }}
          >
            {loading ? "Creating..." : "Signup"}
          </motion.button>
        </form>
        <motion.p
          className="mt-6 text-sm text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          Already have an account? <Link to="/login" className="text-purple-600 font-semibold">Login</Link>
        </motion.p>
      </motion.div>
    </div>
  );
}
