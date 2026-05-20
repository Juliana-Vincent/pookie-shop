import { createContext, useState, useContext, useEffect } from "react";
import { useAuth } from "./AuthContext";
import { useAllProducts } from "../api/queries";

export const ShopContext = createContext(null);

const STRAPI_URL = "http://localhost:1337"; 

export const ShopProvider = ({ children }) => {
  const { user } = useAuth();
  const { data: productsData } = useAllProducts();
  const products = productsData?.data || [];

  const [favourites, setFavourites] = useState(() => {
    const saved = localStorage.getItem("pookieFavs");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const fetchStrapiFavs = async () => {
      if (!user) return;

      try {
        const token = localStorage.getItem("jwt");
        const res = await fetch(`${STRAPI_URL}/api/users/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        
        const userData = await res.json();

        if (userData.favourites) {
          setFavourites(userData.favourites);
          localStorage.removeItem("pookieFavs"); 
        }
      } catch (error) {
        console.error("Failed to fetch favourites from Strapi:", error);
      }
    };

    fetchStrapiFavs();
  }, [user]); 

  const toggleFavourite = async (productId) => {
    const numericId = Number(productId); 
    const isFav = favourites.includes(numericId);
    
    const updatedFavs = isFav
      ? favourites.filter((id) => id !== numericId)
      : [numericId, ...favourites]; 

    setFavourites(updatedFavs);

    if (user) {
      try {
        const token = localStorage.getItem("jwt");
        await fetch(`${STRAPI_URL}/api/users/${user.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ favourites: updatedFavs }),
        });
      } catch (error) {
        console.error("Failed to save favourite to Strapi:", error);
      }
    } else {
      localStorage.setItem("pookieFavs", JSON.stringify(updatedFavs));
    }
  };

  const mergeFavsOnLogin = () => {};
  const resetFavourites = () => setFavourites([]);

  return (
    <ShopContext.Provider value={{ products, favourites, toggleFavourite, mergeFavsOnLogin, resetFavourites }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside <ShopProvider>");
  return ctx;
};