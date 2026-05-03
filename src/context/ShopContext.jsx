import { createContext, useState, useEffect, useContext, useCallback } from 'react';
import { AuthContext } from './AuthContext';
import productsData from '../data/products.json';

export const ShopContext = createContext(null);

export const ShopProvider = ({ children }) => {
  const { user } = useContext(AuthContext);

  // ─── Products ────────────────────────────────────────────────────────────────
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      // loading is already true from initial state, no need to set again
      setError(null);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        if (!active) return;
        if (!productsData?.length) throw new Error('No pookies found! 😿');
        setProducts(productsData);
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => { active = false; };
  }, []); // runs once on mount

  // ─── Toast messages ───────────────────────────────────────────────────────────
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(''), 3000);
    return () => clearTimeout(t);
  }, [message]);

  // ─── Favourites ───────────────────────────────────────────────────────────────
  const [favourites, setFavourites] = useState(() => {
    try {
      const savedUser = localStorage.getItem('pookieUser');
      if (savedUser) {
        const { email } = JSON.parse(savedUser);
        return JSON.parse(localStorage.getItem(`favs_${email}`)) ?? [];
      }
      return JSON.parse(localStorage.getItem('pookieFavs')) ?? [];
    } catch {
      return [];
    }
  });

  // Persist favourites — only re-run when favourites list actually changes
  useEffect(() => {
    localStorage.setItem('pookieFavs', JSON.stringify(favourites));
    if (user?.email) {
      localStorage.setItem(`favs_${user.email}`, JSON.stringify(favourites));
    }
  }, [favourites]); // intentionally omitting `user`: user change is handled in mergeOnLogin

  /**
   * Exposed so AuthContext consumers can call this after login
   * to set user's favs. State is already cleared by handleLogin before this.
   */
  const mergeFavsOnLogin = useCallback((userFavs) => {
    setFavourites(userFavs);
  }, []);

  const resetFavourites = () => setFavourites([]);

  const toggleFavourite = useCallback((productId) => {
    if (!user) {
      setMessage('Please log in to favourite your pookies! 🎀');
      return;
    }
    setFavourites(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [productId, ...prev]
    );
  }, [user]);

  return (
    <ShopContext.Provider value={{
      products,
      loading,
      error,
      message,
      setMessage,
      favourites,
      toggleFavourite,
      mergeFavsOnLogin,
      resetFavourites,
    }}>
      {children}
    </ShopContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useShop = () => {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used inside <ShopProvider>');
  return ctx;
};