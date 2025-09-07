import { Link, NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { motion } from "framer-motion";
import { AuthContext } from "../context/AuthContext.jsx";
import { CartContext } from "../context/CartContext.jsx";
import logo from "../assets/logo.png";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 shadow-lg sticky top-0 z-50"
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/">
            <img src={logo} alt="logo" className="w-12 h-12 object-contain" />
          </Link>
          <Link to="/" className="font-extrabold text-2xl tracking-tight text-blue-700">E-Shop</Link>
        </div>
        <div className="flex items-center gap-6">
          <NavLink to="/products" className={({isActive}) => isActive ? 'text-blue-600 font-semibold' : 'text-gray-700 font-medium'}>
            Products
          </NavLink>
          <NavLink to="/cart" className="relative">
            <span className="mr-1">Cart</span>
            <span className="inline-block bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
              {cart ? cart.reduce((s, i) => s + (i.qty || 0), 0) : 0}
            </span>
          </NavLink>
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-gray-700">Hi, {user.name}</span>
              <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-1.5 rounded-lg shadow hover:bg-red-600 transition">Logout</button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <NavLink to="/login" className="text-gray-700 font-medium">Login</NavLink>
              <NavLink to="/signup" className="bg-green-600 text-white px-4 py-1.5 rounded-lg shadow hover:bg-green-700 transition">Signup</NavLink>
            </div>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
