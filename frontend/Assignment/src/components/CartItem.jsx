import { motion } from "framer-motion";

export default function CartItem({ item, onRemove, onUpdate, productData }) {
  const title = productData?.name || item.itemId;
  const price = productData?.price || item.price || 0;
  const imageUrl = productData?.image; // ✅ use "image"

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex items-center gap-6 border rounded-xl p-5 bg-white shadow-md mb-4"
    >
      <img
        src={imageUrl}
        alt={title}
        className="w-24 h-24 object-cover rounded-lg border"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "/placeholder.png";
        }}
      />

      <div className="flex-1">
        <div className="font-semibold text-lg">{title}</div>
        <div className="text-sm text-gray-600">₹{price} each</div>
        <div className="mt-3 flex items-center gap-2">
          <input
            type="number"
            value={item.qty}
            onChange={(e) =>
              onUpdate(item.itemId, Math.max(1, Number(e.target.value || 1)))
            }
            className="w-24 p-2 border rounded-lg"
          />
        </div>
      </div>

      <div className="text-right">
        <div className="font-semibold text-blue-700 text-lg">
          ₹{(price * (item.qty || 1)).toFixed(2)}
        </div>
        <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onRemove(item.itemId)}
            className="px-4 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700 transition-colors duration-200"
          >
            Remove
          </motion.button>
      </div>
    </motion.div>
  );
}



