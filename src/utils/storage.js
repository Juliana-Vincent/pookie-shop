export const getStored = (key, fallback = null) => {
  try {
    const item = localStorage.getItem(key);
    if (!item) return fallback;
    
    const parsed = JSON.parse(item);

    if (Array.isArray(fallback) && !Array.isArray(parsed)) {
      return fallback;
    }
    return parsed;
  } catch (error) {
    console.error(`Storage error for key "${key}":`, error);
    return fallback;
  }
};

export const getUserScopedStored = (type, fallback = []) => {
  const user = getStored("pookieUser", null);
  
  if (user?.email) {
    return getStored(`${type}_${user.email}`, fallback);
  }
  const guestKeys = {
    cart: "pookieGuestCart",
    favs: "pookieFavs"
  };

  return getStored(guestKeys[type] || type, fallback);
};