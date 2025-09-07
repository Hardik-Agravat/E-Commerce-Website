import { createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext.jsx";
import { apiFetch } from "../utils/api.js";
import { loadLocalCart, saveLocalCart, clearLocalCart } from "../utils/storage.js";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const { user, token } = useContext(AuthContext);
  const [cart, setCart] = useState(() => loadLocalCart());

  // When token exists, fetch server cart; otherwise use local cart
  useEffect(() => {
    setCart(loadLocalCart());
  }, [token]);

  // persist local cart
  useEffect(() => {
    saveLocalCart(cart);
  }, [cart]);

  const addToCart = async (itemId, qty = 1) => {
    const exists = cart.find((i) => i.itemId === itemId);
    let next;
    if (exists) next = cart.map((i) => (i.itemId === itemId ? { ...i, qty: i.qty + qty } : i));
    else next = [...cart, { itemId, qty }];
    setCart(next);
  };

  const updateQty = async (itemId, qty) => {
    setCart(cart.map((i) => (i.itemId === itemId ? { ...i, qty } : i)));
  };

  const removeFromCart = async (itemId) => {
    setCart(cart.filter((i) => i.itemId !== itemId));
  };

  const clearCart = async () => {
    setCart([]);
    clearLocalCart();
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQty, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}
