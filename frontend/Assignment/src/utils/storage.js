export const loadLocalCart = () => {
  try {
    return JSON.parse(localStorage.getItem("cart") || "[]");
  } catch {
    return [];
  }
};

export const saveLocalCart = (cart) => {
  try {
    localStorage.setItem("cart", JSON.stringify(cart || []));
  } catch {}
};

export const clearLocalCart = () => {
  localStorage.removeItem("cart");
};
