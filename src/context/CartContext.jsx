import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (item) => {
    setCartItems((prev) => {
      // Build a composite key that includes variants and add-ons
      const existing = prev.find(
        (i) => i.id === item.id &&
        JSON.stringify(i.variants) === JSON.stringify(item.variants) &&
        JSON.stringify(i.addons) === JSON.stringify(item.addons)
      );
      if (existing) {
        return prev.map((i) =>
          i.id === item.id &&
          JSON.stringify(i.variants) === JSON.stringify(item.variants) &&
          JSON.stringify(i.addons) === JSON.stringify(item.addons)
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { ...item, quantity: 1, variants: item.variants || [], addons: item.addons || [] }];
    });
  };

  const removeFromCart = (id, variants = [], addons = []) => {
    setCartItems((prev) => prev.filter((i) =>
      !(i.id === id &&
        JSON.stringify(i.variants) === JSON.stringify(variants) &&
        JSON.stringify(i.addons) === JSON.stringify(addons))
    ));
  };

  const updateQuantity = (id, quantity, variants = [], addons = []) => {
    if (quantity <= 0) {
      setCartItems((prev) => prev.filter((i) =>
        !(i.id === id &&
          JSON.stringify(i.variants) === JSON.stringify(variants) &&
          JSON.stringify(i.addons) === JSON.stringify(addons))
      ));
    } else {
      setCartItems((prev) => prev.map((i) =>
        i.id === id &&
        JSON.stringify(i.variants) === JSON.stringify(variants) &&
        JSON.stringify(i.addons) === JSON.stringify(addons)
          ? { ...i, quantity }
          : i
      ));
    }
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => {
    const variantDelta = (item.variants || []).reduce((s, v) => s + (Number(v.price_delta) || 0), 0);
    const addonDelta = (item.addons || []).reduce((s, a) => s + (Number(a.price_delta) || 0), 0);
    const unitPrice = (Number(item.price) || 0) + variantDelta + addonDelta;
    return sum + unitPrice * item.quantity;
  }, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);