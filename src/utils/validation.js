export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email.trim());
};

export const validatePassword = (password) => {
  const hasNumber = /\d/.test(password);
  const hasLetter = /[a-zA-Z]/.test(password);
  const isLongEnough = password.length >= 6;
  
  return hasNumber && hasLetter && isLongEnough;
};

export const sanitizeInput = (str) => {
  return str.replace(/<[^>]*>?/gm, '').trim();
};