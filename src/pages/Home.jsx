import { useState } from "react";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";
import { useAllProducts } from '../api/queries';
import { useShop } from '../context/ShopContext';
import { useCart } from '../context/CartContext';

export default function Home({}) {
  const { data: productsData } = useAllProducts();
  const products = productsData?.data || [];

  const { favourites, toggleFavourite } = useShop();
  const { addToCart } = useCart();
  const [clicked, setClicked] = useState(false);
  const featuredProducts = products.filter(product => product.isFeatured);

  return (
    <div className="min-h-screen bg-white font-sans overflow-x-hidden">
      <section className="hero-bg relative flex flex-col items-center justify-center text-center px-6 pt-20 pb-32 overflow-hidden">
        <div className="blob absolute top-10 left-[8%] w-20 h-20 rounded-full bg-pookie-pink/20 blur-xl pointer-events-none" />
        <div className="blob2 absolute bottom-16 right-[10%] w-32 h-32 rounded-full bg-pookie-blue/20 blur-2xl pointer-events-none" />
        <div className="blob absolute top-1/2 left-[60%] w-14 h-14 rounded-full bg-pookie-pink-dark/15 blur-lg pointer-events-none" />

        <span className="fade-up inline-block bg-pookie-pink/10 text-pookie-pink-dark text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6 border border-pookie-pink/30">
          ✨ New collection just dropped
        </span>

        <h1 className="font-pookie fade-up delay-1 font-display text-5xl sm:text-7xl text-gray-800 leading-tight mb-4">
          Hiiii{" "}
          <span className="text-pookie-pink drop-shadow-sm">pookie</span>
          <span className="inline-block ml-2 animate-bounce">🎀</span>
        </h1>

        <p className="font-body fade-up delay-2 text-gray-500 text-lg sm:text-xl max-w-md mb-10">
          Cute things for cute people. Treat yourself, you deserve it 💖
        </p>

        <div className="fade-up delay-3">
          <button
            className="btn-pookie bg-pookie-pink text-white font-semibold text-lg px-10 py-4 rounded-2xl shadow-lg shadow-pookie-pink/30 hover:bg-pookie-pink-dark hover:scale-105 
  active:scale-95 transition-all duration-500"
            onClick={() => setClicked(!clicked)}
          >
            {clicked ? "Yay! 🎉" : "Click me!"}
          </button>
        </div>

        <p className="absolute bottom-6 text-gray-400 text-xs animate-bounce">
          scroll down ↓
        </p>
      </section>

      <section className="py-16 px-4 sm:px-8 bg-white">
        <div className="max-w-6xl mx-auto mb-8 flex items-end justify-between">
          <div>
            <p className="font-body text-pookie-pink text-sm font-semibold tracking-widest uppercase mb-1">
              Trending 🌷
            </p>
            <h2 className="font-pookie text-pookie-pink-dark text-3xl sm:text-4xl ">
              Popular Products
            </h2>
          </div>
          <Link to="/catalog"
            className="text-sm font-body text-pookie-pink-dark hover:underline hidden sm:block">
            View all →
          </Link>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="flex gap-6 overflow-x-auto pb-10 scrollbar-hide snap-x scroll-track">
            {featuredProducts.length > 0 ? (
              featuredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={() => addToCart(product)}
                  toggleFavourite={toggleFavourite}
                  isFavourite={favourites?.includes(product.id)}
                />
              ))
            ) : (
              <p className="text-pookie-pink-dark">Check back later! 🎀</p>
            )}
          </div>
        </div>
      </section>

      <footer className="bg-pink-50 border-t border-pink-100 text-center py-8 text-gray-400 text-sm">
        <span className="font-display text-pookie-pink text-base">pookie</span>
        {"  "}· made with 💖 · {new Date().getFullYear()}
      </footer>
    </div>
  );
}
