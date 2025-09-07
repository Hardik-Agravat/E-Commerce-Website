import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext.jsx";
import CartItem from "../components/CartItem.jsx";
import productsData from "../utils/productsData.js";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { AuthContext } from "../context/AuthContext.jsx";
import { apiFetch } from "../utils/api.js";

export default function Cart() {
  const { cart, removeFromCart, updateQty, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);

  // create a map of products for quick lookup
  const productsMap = {};
  productsData.forEach((p) => (productsMap[p._id] = p));

  const total = cart.reduce((s, i) => {
    const price = productsMap[i.itemId]?.price || 0;
    return s + price * (i.qty || 1);
  }, 0);

  // COD checkout
  const handleCOD = async () => {
    if (!user) {
      toast.error("Please log in to place an order.");
      return;
    }
    try {
      const items = cart.map((item) => {
        const product = productsData.find((p) => p._id === item.itemId);
        return {
          name: product?.name || "",
          price: product?.price || 0,
          quantity: item.qty || 1,
        };
      });

      const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

      const res = await apiFetch("/api/orders", {
        method: "POST",
        body: { items, totalPrice, paymentMethod: "COD" }, // 👈 FIX HERE
      });

      toast.success(
        `✅ Order placed!\nName: ${res.order.user.name}\nDate: ${new Date(
          res.order.createdAt
        ).toLocaleString()}`
      );

      clearCart();
      setShowPaymentOptions(false);
    } catch (err) {
      toast.error(err.message || "Order failed");
    }
  };

  // Razorpay checkout
  const handleUPI = async () => {
    try {
      // Call backend to create order
      const res = await fetch(`${import.meta.env.VITE_API_URL}/create-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: total * 100 }), // amount in paise
      });
      const order = await res.json();

      if (!order?.id) {
        toast.error("Failed to create Razorpay order");
        return;
      }

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID, // from .env.local
        amount: order.amount,
        currency: "INR",
        name: "My Shop",
        description: "Checkout Payment",
        order_id: order.id,
        handler: function (response) {
          toast.success("✅ Payment successful!");
          clearCart();
          setShowPaymentOptions(false);
        },
        prefill: {
          name: "User Name",
          email: "user@example.com",
          contact: "9876543210",
        },
        theme: { color: "#3399cc" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error(error);
      toast.error("Payment failed");
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <div className="space-y-3 mb-4">
            {cart.map((item) => (
              <CartItem
                key={item.itemId}
                item={item}
                productData={productsMap[item.itemId]}
                onRemove={removeFromCart}
                onUpdate={updateQty}
              />
            ))}
          </div>

          <div className="bg-white p-4 rounded shadow flex justify-between items-center">
            <div>
              <div className="text-sm text-gray-600">Total</div>
              <div className="text-xl font-bold">₹{total.toFixed(2)}</div>
            </div>
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                onClick={clearCart}
                className="px-4 py-2 border rounded-lg transition-colors duration-200 hover:bg-gray-100"
              >
                Clear
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowPaymentOptions(!showPaymentOptions)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition-colors duration-200"
              >
                Checkout
              </motion.button>
            </div>
          </div>

          {showPaymentOptions && (
            <div className="mt-4 bg-gray-100 p-4 rounded shadow">
              <h3 className="font-semibold mb-2">Choose Payment Method:</h3>
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.08, backgroundColor: "#2563eb" }} // blue-600 on hover
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCOD}
                  className="px-6 py-3 bg-blue-500 text-white rounded-xl shadow-md transition-colors duration-200"
                >
                  Cash on Delivery (COD)
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.08, backgroundColor: "#16a34a" }} // green-600 on hover
                  whileTap={{ scale: 0.95 }}
                  onClick={handleUPI}
                  className="px-6 py-3 bg-green-500 text-white rounded-xl shadow-md transition-colors duration-200"
                >
                  Pay with UPI (Razorpay)
                </motion.button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
