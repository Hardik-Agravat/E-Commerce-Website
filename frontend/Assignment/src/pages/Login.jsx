import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { apiFetch } from "../utils/api.js";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

export default function Login() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await apiFetch("/api/auth/login", { 
        method: "POST", 
        body: { email, password } 
      });

      // Backend only returns { message, token }, so you can pass user object separately if needed
      login({ email }, data.token); 

      toast.success("✅ Login successful!");
      navigate("/");
    } catch (err) {
      if (err.message === "Invalid email") {
        toast.error("❌ Invalid email");
      } else if (err.message === "Incorrect password") {
        toast.error("❌ Incorrect password");
      } else {
        toast.error(err.message || "Login failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-full max-w-md bg-white/90 p-8 rounded-2xl shadow-2xl border border-purple-100"
      >
        <motion.h2
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="text-3xl font-extrabold text-purple-700 mb-6 text-center"
        >
          Login
        </motion.h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <motion.input
            type="email"
            placeholder="Email"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-200 transition"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          />
          <motion.input
            type="password"
            placeholder="Password"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-200 transition"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          />
          <motion.button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white p-3 rounded-lg shadow hover:from-blue-600 hover:to-purple-600 transition font-semibold text-lg"
            whileTap={{ scale: 0.97 }}
          >
            {loading ? "Logging in..." : "Login"}
          </motion.button>
        </form>
        <motion.p
          className="mt-6 text-sm text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          Don&apos;t have an account?{" "}
          <Link to="/signup" className="text-blue-600 font-semibold">Signup</Link>
        </motion.p>
      </motion.div>
    </div>
  );
}
