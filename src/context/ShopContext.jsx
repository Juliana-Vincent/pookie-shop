import { createContext, useState, useEffect, useContext, useCallback } from 'react';
import { AuthContext } from './AuthContext';
import productsData from '../data/products.json';
import { getUserScopedStored } from '../utils/storage';

export const ShopContext = createContext(null);

export const ShopProvider = ({ children }) => {
  const { user } = useContext(AuthContext);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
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
  }, []); 
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(''), 3000);
    return () => clearTimeout(t);
  }, [message]);

  const [favourites, setFavourites] = useState(() => getUserScopedStored('favs', []));

  useEffect(() => {
    localStorage.setItem('pookieFavs', JSON.stringify(favourites));
    if (user?.email) {
      localStorage.setItem(`favs_${user.email}`, JSON.stringify(favourites));
    }
  }, [user, favourites]); 

  const mergeFavsOnLogin = useCallback((userFavs) => {
    setFavourites(prev => {
    const merged = [...new Set([...prev, ...(Array.isArray(userFavs) ? userFavs : [])])];
    return merged;
  });
  }, []);

  const resetFavourites = () => setFavourites([]);

  const toggleFavourite = useCallback((productId) => {
    if (!user) {
      setMessage('Please log in to favourite your pookies! 🎀');
      return;
    }

    setFavourites(prev => {
      const currentFavs = Array.isArray(prev) ? prev : [];
      
      if (currentFavs.includes(productId)) {
        return currentFavs.filter(id => id !== productId);
      } else {
        return [productId, ...currentFavs];
      }
    });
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