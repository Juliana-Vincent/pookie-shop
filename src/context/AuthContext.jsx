import { createContext, useState, useContext, useCallback } from "react";
import { getStored } from "../utils/storage";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState((getStored("pookieUser", null)));

  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState(null);

  const login = useCallback(async (userData) => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));

      setUser(userData);
      localStorage.setItem("pookieUser", JSON.stringify(userData));

      const userCart =
        JSON.parse(localStorage.getItem(`cart_${userData.email}`)) ?? [];
      const userFavs =
        JSON.parse(localStorage.getItem(`favs_${userData.email}`)) ?? [];

      return { userCart, userFavs };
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
    localStorage.removeItem("pookieFavs");
    localStorage.removeItem("pookieGuestCart");
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, authLoading, authError, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
};
