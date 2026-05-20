import { createContext, useState, useEffect, useContext, useCallback } from "react";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext(null);
const STRAPI_URL = "http://localhost:1337";

export const CartProvider = ({ children }) => {
  const { user } = useContext(AuthContext);

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("pookieGuestCart");
    return saved ? JSON.parse(saved) : [];
  });

  const syncCart = async (newCart, currentUser) => {
    if (currentUser) {
      const token = localStorage.getItem("jwt");
      if (!token) return;
      
      try {
        await fetch(`${STRAPI_URL}/api/users/${currentUser.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ cart: newCart })
        });
      } catch (err) {
        console.error("Failed to save cart to Strapi", err);
      }
    } else {
      localStorage.setItem("pookieGuestCart", JSON.stringify(newCart));
    }
  };

  useEffect(() => {
    const loadStrapiCart = async () => {
      if (!user) return; 

      try {
        const token = localStorage.getItem("jwt");
        const res = await fetch(`${STRAPI_URL}/api/users/me`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const userData = await res.json();
        
        const strapiCart = userData.cart || [];
        
        const rawGuestCart = localStorage.getItem("pookieGuestCart");
        const guestCart = rawGuestCart ? JSON.parse(rawGuestCart) : [];

        if (guestCart.length === 0) {
          setCart(strapiCart);
          return;
        }

        const mergedCart = [...strapiCart];
        guestCart.forEach(guestItem => {
          const idx = mergedCart.findIndex(item => item.id === guestItem.id);
          if (idx > -1) {
            mergedCart[idx] = { ...mergedCart[idx], quantity: mergedCart[idx].quantity + guestItem.quantity };
          } else {
            mergedCart.push(guestItem);
          }
        });
        
        setCart(mergedCart);
        
        syncCart(mergedCart, user);
        localStorage.removeItem("pookieGuestCart");

      } catch (err) {
        console.error("Failed to load Strapi cart", err);
      }
    };

    loadStrapiCart();
  }, [user]);

  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      const nextCart = existing
        ? prev.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...prev, { ...product, quantity: 1 }];
      
      syncCart(nextCart, user);
      return nextCart;
    });
  }, [user]);

  const updateQty = useCallback((id, change) => {
    setCart((prev) => {
      const nextCart = prev
        .map((item) => item.id === id ? { ...item, quantity: item.quantity + change } : item)
        .filter((item) => item.quantity > 0);
        
      syncCart(nextCart, user);
      return nextCart;
    });
  }, [user]);

  const removeItem = useCallback((id) => {
    setCart((prev) => {
      const nextCart = prev.filter((item) => item.id !== id);
      syncCart(nextCart, user);
      return nextCart;
    });
  }, [user]);

  const clearCart = useCallback(() => {
    syncCart([], user);
    setCart([]);
  }, [user]);

  const resetCart = () => setCart([]); 
  
  const mergeCartOnLogin = useCallback(() => {}, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cart, cartCount, cartTotal, addToCart, updateQty, removeItem, clearCart, mergeCartOnLogin, resetCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
};