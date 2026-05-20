import { createContext, useState, useContext, useCallback, useEffect } from "react";

export const AuthContext = createContext(null);

const STRAPI_URL = "http://localhost:1337"; 

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("pookieUser");
    return saved ? JSON.parse(saved) : null;
  });

  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState(null);

  const login = useCallback(async (email, password) => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      const response = await fetch(`${STRAPI_URL}/api/auth/local`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: email, password }),
      });
      
      const data = await response.json();
      
      if (data.error) throw new Error(data.error.message);

      const normalizedUser = { ...data.user, name: data.user.username };
      
      localStorage.setItem("jwt", data.jwt); 
      localStorage.setItem("pookieUser", JSON.stringify(normalizedUser));
      setUser(normalizedUser);

      const userCart = JSON.parse(localStorage.getItem(`cart_${data.user.email}`)) ?? [];
      const userFavs = JSON.parse(localStorage.getItem(`favs_${data.user.email}`)) ?? [];

      return { userCart, userFavs };
    } catch (err) {
      setAuthError(err.message);
      throw err;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const register = useCallback(async (name, email, password) => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      const response = await fetch(`${STRAPI_URL}/api/auth/local/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: name, email, password }),
      });
      
      const data = await response.json();
      
      if (data.error) throw new Error(data.error.message);

      const normalizedUser = { ...data.user, name: data.user.username };

      localStorage.setItem("jwt", data.jwt);
      localStorage.setItem("pookieUser", JSON.stringify(normalizedUser));
      setUser(normalizedUser);

      return { userCart: [], userFavs: [] };
    } catch (err) {
      setAuthError(err.message);
      throw err;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setAuthError(null);
    localStorage.removeItem("pookieUser");
    localStorage.removeItem("jwt"); 
    localStorage.removeItem("pookieFavs");
    localStorage.removeItem("pookieGuestCart");
  }, []);

  return (
    <AuthContext.Provider value={{ user, authLoading, authError, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
};