import { createContext, useContext, useMemo, useState } from "react";
import toast from "react-hot-toast";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem("zenvymart_cart")) || []; }
    catch { return []; }
  });

  const persist = (next) => {
    setItems(next);
    localStorage.setItem("zenvymart_cart", JSON.stringify(next));
  };

  const addToCart = (product, quantity = 1) => {
    const existing = items.find((item) => item.id === product.id);
    const next = existing
      ? items.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item)
      : [...items, { ...product, quantity }];
    persist(next);
    toast.success("Added to cart");
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return removeFromCart(id);
    persist(items.map((item) => item.id === id ? { ...item, quantity } : item));
  };

  const removeFromCart = (id) => {
    persist(items.filter((item) => item.id !== id));
    toast.success("Removed from cart");
  };

  const clearCart = () => persist([]);

  const summary = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 79;
    const discount = subtotal >= 5000 ? Math.round(subtotal * 0.1) : 0;
    return { subtotal, shipping, discount, total: subtotal + shipping - discount };
  }, [items]);

  return (
    <CartContext.Provider value={{ items, addToCart, updateQuantity, removeFromCart, clearCart, ...summary }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
