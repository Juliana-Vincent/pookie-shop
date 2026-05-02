import { createContext, useState, useEffect } from 'react';
import productsData from '../data/products.json';

export const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(null);

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('pookieUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [favourites, setFavourites] = useState(() => {
    const saved = localStorage.getItem('pookieFavs');
    return saved ? JSON.parse(saved) : [];
  });

  const [cart, setCart] = useState(() => {
    const savedUser = localStorage.getItem('pookieUser');

    if (savedUser) {
      const email = JSON.parse(savedUser).email;
      const userCart = localStorage.getItem(`cart_${email}`);
      if (userCart) return JSON.parse(userCart);
    }
    const guestCart = localStorage.getItem('pookieGuestCart');
    return guestCart ? JSON.parse(guestCart) : []
  });

  useEffect(() => {
    let isMounted = true;
    const loadPookies = async () => {
      try {
        setLoading(true); 
        setError(null);

        await new Promise(resolve => setTimeout(resolve, 1000)); 
        if (!isMounted) {
          if (!productsData || productsData.length === 0) throw new Error("No pookies found! 😿");
          setProducts(productsData);
        }
      } catch (err) {
        if (!isMounted) setError(err.message);
        
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    loadPookies();

    return () => { isMounted = false; };
  }, []);

  useEffect (() => {
    localStorage.setItem('pookieFavs', JSON.stringify(favourites));
    if (user?.email) {
      localStorage.setItem(`favs_${user.email}`, JSON.stringify(favourites));
    }
  }, [favourites, user]);

  useEffect(() => {
  if (user?.email) {
      localStorage.setItem(`cart_${user.email}`, JSON.stringify(cart));
    } else {
      localStorage.setItem('pookieGuestCart', JSON.stringify(cart));
    }
  }, [cart, user]);

  const login = async (userData) => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setUser(userData);
    localStorage.setItem('pookieUser', JSON.stringify(userData));
    const savedFavs = JSON.parse(localStorage.getItem(`favs_${userData.email}`)) || []
    setFavourites([...new Set ([...favourites, ...savedFavs])]);

    const savedCart = JSON.parse(localStorage.getItem(`cart_${userData.email}`)) || []
    setCart(prevCart => {
      const mergedCart = [...savedCart];
      prevCart.forEach(guestItem => {
        const idx = mergedCart.findIndex(item => item.id === guestItem.id);
        if (idx > -1) {
          const updatedItem = { ...mergedCart[idx], quantity: mergedCart[idx].quantity + guestItem.quantity };
          mergedCart[idx] = updatedItem;
        } else {
          mergedCart.push(guestItem);
        }
      });
      return mergedCart;
    });
    setLoading(false);
  };
  
  const logout = () => {
    setUser(null);
    setFavourites([]);
    setCart([]);

    localStorage.removeItem('pookieUser');
    localStorage.removeItem('pookieFavs');
    localStorage.removeItem('pookieCart');
  };

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 3000);
      return () => clearTimeout(timer); 
    }
  }, [message]);

  const toggleFavourite = (productId) => {
    if (!user) {
      setMessage("Please log in to favourite your pookies! 🎀");
      return () => clearTimeout(timer);
    }

    setFavourites(prev => prev.includes(productId) 
      ? prev.filter(id => id !== productId) 
      : [productId, ...prev]
    );
  };

  const addToCart = (product) => {
    setCart(prev => { //new state depends on previous state
      const exists = prev.find(item => item.id === product.id); //array scan
      if (exists) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item 
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };
  const updateQty = (id, change) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: item.quantity + change } : item
    ).filter(item => item.quantity > 0));
  };

  const removeItem = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const clearCart = () => {
    setCart([]);
  };

  const value = {
    user,
    login,
    logout,
    products,
    favourites,
    toggleFavourite,
    message,
    loading,
    cart,
    addToCart,
    updateQty,
    removeItem,
    clearCart
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
};