import { motion } from "framer-motion";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { toast } from "react-toastify";

export default function ProductCard({ product, onAdd }) {
  const { user } = useContext(AuthContext);

  const handleAddClick = () => {
    if (!user) {
      toast.error("Please log in to add items to your cart.");
      return;
    }
    onAdd(product._id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05, boxShadow: "0 15px 25px rgba(0,0,0,0.2)" }}
      transition={{ duration: 0.4 }}
      className="border rounded-lg bg-white shadow-sm p-3 flex flex-col cursor-pointer"
    >
      <img
        src={product.imageUrl}
        alt={product.title}
        className="w-full h-40 object-cover rounded"
        onError={e => { e.target.onerror = null; e.target.src = "/placeholder.png"; }}
      />
      <h3 className="mt-3 font-semibold text-lg">{product.title}</h3>
      <p className="text-gray-600 text-sm line-clamp-2">{product.description}</p>
      <div className="mt-auto flex items-center justify-between">
        <div className="font-bold text-blue-600">₹{product.price}</div>
        <motion.button
          whileHover={{ scale: 1.1, backgroundColor: "#1e40af", boxShadow: "0 8px 20px rgba(0,0,0,0.2)" }}
          whileTap={{ scale: 0.9 }}
          onClick={handleAddClick}
          className="bg-blue-600 text-white px-3 py-1 rounded transition-colors"
        >
          Add
        </motion.button>
      </div>
    </motion.div>
  );
}
