import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { ShopContext } from '../context/ShopContext';

export const useLoginFlow = () => {
  const { login, logout, authLoading, authError } = useContext(AuthContext);
  const { mergeCartOnLogin, resetCart } = useContext(CartContext);
  const { mergeFavsOnLogin, resetFavourites } = useContext(ShopContext);

  const handleLogin = async (userData) => {
    try {
      const result = await login(userData);

      if (!result) throw new Error("Login failed to return user data.");

      const { userCart, userFavs } = result;

      mergeCartOnLogin(userCart || []);
      mergeFavsOnLogin(userFavs || []);

    } catch (err) {
      console.error("Login Flow Error:", err.message);
      
      alert("Oops! 🎀 Something went wrong during login. Please try again.");
    }
  };

  const handleLogout = () => {
    logout();
    resetCart();
    resetFavourites();
  };

  return { handleLogin, handleLogout, authLoading, authError };
};