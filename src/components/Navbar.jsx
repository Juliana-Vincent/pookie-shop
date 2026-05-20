import { useState, useEffect, useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, Search } from "lucide-react";
import CartDropdown from "./CartDropdown";
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useLoginFlow } from '../hooks/useLoginFlow';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart, removeItem, clearCart, updateQty } = useCart();
  const { handleLogout } = useLoginFlow();
  const [isScrolled, setIsScrolled] = useState(false);
  const cartCount = cart.reduce(
    (total, item) => total + (item.quantity || 0),
    0,
  );
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getLinkStyles = (isActive) => {
    const base = "transition-transform duration-500 cursor-pointer";

    if (!isScrolled) {
      if (isActive) {
        return `${base} text-pookie-white scale-120 logo-glow`;
      }
      return `${base} text-white hover:text-pookie-white hover:scale-120 hover-glow`;
    } 
    if (isActive) {
      return `${base} text-pookie-white scale-120 logo-glow-dark`;
    } else {
      return `${base} text-pookie-pink logo-glow hover:text-pookie-white hover:scale-120 hover-glow-dark`;
    }
  };

  return (
    <nav
      className={`
      sticky top-4 z-50 mx-auto w-[95%] rounded-2xl transition-all duration-500 px-6 py-4 flex justify-between items-center
      ${
        isScrolled
          ? "bg-pookie-pink-dark/50 backdrop-blur-xl shadow-lg border border-white/10"
          : "bg-pookie-pink-dark shadow-md border border-transparent"
      }
    `}
    >
      <div
        className={`font-pookie text-2xl transition-all duration-500 hover:scale-120 ${isScrolled ? "text-pookie-pink logo-glow" : "text-white"} `}
      >
        <Link to="/">Pookie Shop 🎀</Link>
      </div>

      <div className="hidden md:flex gap-12 font-body text-lg">
        <NavLink to="/" className={({ isActive }) => getLinkStyles(isActive, isScrolled)}>
          Home
        </NavLink>
        <NavLink
          to="/catalog"
          className={({ isActive }) => getLinkStyles(isActive, isScrolled)}
        >
          Catalog
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => getLinkStyles(isActive, isScrolled)}
        >
          About Us
        </NavLink>
      </div>

      <div className="flex items-center gap-4 font-body">
        {user ? (
          <div className="flex items-center gap-3">
            <Link
              to="/profile"
              className={`group flex items-center gap-2 px-2 py-1 rounded-full transition-all ${
                isScrolled
                  ? "bg-white/50 border border-pookie-pink/20"
                  : "bg-white/20"
              }`}
            >
              <div className="w-8 h-8 bg-pookie-pink text-white rounded-full flex items-center justify-center font-bold text-xs shadow-sm group-hover:scale-110 transition-transform">
                {user.name.charAt(0).toUpperCase()}
              </div>

              <span
                className={`hidden sm:block text-sm font-medium transition-colors ${
                  isScrolled ? "text-pookie-pink-dark" : "text-white"
                }`}
              >
                {user.name}
              </span>
            </Link>

            <button
              onClick={handleLogout}
              className={`text-[11px] uppercase tracking-widest font-bold opacity-60 hover:opacity-100 transition-opacity ${
                isScrolled ? "text-pookie-white out-glow-dark" : "text-white"
              }`}
            >
              Out
            </button>
          </div>
        ) : (
          <Link
            to="/auth"
            className={`font-bold hover:scale-110 transition-transform ${
              isScrolled ? "text-pookie-white logo-glow-dark" : "text-white"
            }`}
          >
            Log in
          </Link>
        )}

        {/* cart container */}
        <div className="relative group py-2"
          onMouseEnter={() => setIsCartOpen(true)}
          onMouseLeave={() => setIsCartOpen(false)}
        >
          <button 
            type="button"
            className="bg-white px-5 py-2.5 rounded-full font-bold shadow-md transition-all duration-300 hover:shadow-xl flex gap-2 items-center text-pookie-pink active:scale-95"
            // onClick={() => setIsCartOpen(!isCartOpen)}
            // aria-expanded={isCartOpen}
            // aria-haspopup="true"
          >
            <ShoppingBag size={20} />
            <span>{cartCount}</span>
          </button>

          {isCartOpen && (
            <div className="absolute top-3 right-0 pt-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <CartDropdown
                cart={cart}
                updateQty={updateQty}
                removeItem={removeItem}
                clearCart={clearCart}
              />
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
