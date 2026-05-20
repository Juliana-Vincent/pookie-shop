import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { ShopContext } from '../context/ShopContext';

export const useLoginFlow = () => {
  const { login, register, logout, authLoading, authError } = useContext(AuthContext);
  const { mergeCartOnLogin, resetCart } = useContext(CartContext);
  const { mergeFavsOnLogin, resetFavourites } = useContext(ShopContext);

  const handleAuthSuccess = (result) => {
    if (!result) throw new Error("Auth failed to return user data.");
    const { userCart, userFavs } = result;
    mergeCartOnLogin(userCart || []);
    mergeFavsOnLogin(userFavs || []);
  };

  const handleLogin = async (email, password) => {
    try {
      const result = await login(email, password);
      handleAuthSuccess(result);
      return true; 
    } catch (err) {
      console.error("Login Error:", err.message);
      return false; 
    }
  };

  const handleRegister = async (name, email, password) => {
    try {
      const result = await register(name, email, password);
      handleAuthSuccess(result);
      return true;
    } catch (err) {
      console.error("Register Error:", err.message);
      return false;
    }
  };

  const handleLogout = () => {
    logout();
    resetCart();
    resetFavourites();
  };

  return { handleLogin, handleRegister, handleLogout, authLoading, authError };
};