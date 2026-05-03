import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { ShopContext } from '../context/ShopContext';

/**
 * useLoginFlow
 *
 * Coordinates login/logout across the three contexts so that cart and
 * favourites are properly merged on login and cleared on logout.
 *
 * Usage:
 *   const { handleLogin, handleLogout, authLoading, authError } = useLoginFlow();
 */
export const useLoginFlow = () => {
  const { login, logout, authLoading, authError } = useContext(AuthContext);
  const { mergeCartOnLogin, resetCart } = useContext(CartContext);
  const { mergeFavsOnLogin, resetFavourites } = useContext(ShopContext);

  const handleLogin = async (userData) => {
    // login() resolves with the user's persisted cart & favs
    const { userCart, userFavs } = await login(userData);
    mergeCartOnLogin(userCart);
    mergeFavsOnLogin(userFavs);
  };

  const handleLogout = () => {
    logout();
    resetCart();
    resetFavourites();
  };

  return { handleLogin, handleLogout, authLoading, authError };
};