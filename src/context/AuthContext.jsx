import { createContext, useState, useContext, useCallback } from "react";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("pookieUser");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState(null);

  /**
   * login() returns { userCart, userFavs } so sibling contexts
   * can merge their own state without AuthContext knowing about them.
   */
  const login = useCallback(async (userData) => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));

      setUser(userData);
      localStorage.setItem("pookieUser", JSON.stringify(userData));

      // Read persisted data and hand it back to callers
      const userCart =
        JSON.parse(localStorage.getItem(`cart_${userData.email}`)) ?? [];
      const userFavs =
        JSON.parse(localStorage.getItem(`favs_${userData.email}`)) ?? [];

      return { userCart, userFavs };
    } catch (err) {
      setAuthError(err.message);
      throw err; // let the caller handle it too if needed
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    // Clear user-specific data if there's a logged-in user
    const savedUser = localStorage.getItem("pookieUser");
    if (savedUser) {
      try {
        const { email } = JSON.parse(savedUser);
        // localStorage.removeItem(`cart_${email}`);
        // localStorage.removeItem(`favs_${email}`);
      } catch {
        // If parsing fails, continue anyway
      }
    }

    // Clear all session data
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
