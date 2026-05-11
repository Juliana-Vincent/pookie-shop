import { useContext } from 'react'
import ErrorState from './components/ErrorState'
import {ShopContext }from './context/ShopContext'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import PageTransition from './components/PageTransition'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import AboutUs from './pages/AboutUs'
import Auth from './pages/Auth'
import ProductPage from './pages/ProductPage'
import Checkout from './pages/Checkout'
import Profile from './pages/Profile'
import './App.css'
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';
import { useShop } from './context/ShopContext';
import { useCart } from './context/CartContext'


function App() {
  const location = useLocation();
  const {cart, updateQty, removeItem, clearCart } = useCart();
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const { loading, error, message } = useShop();

  if (error) return (
    <div className="min-h-screen bg-pookie-white">
      <Navbar />
      <ErrorState message={error} />
    </div>
  );

  const renderContent = () => {
    if (loading) {
      return (
        <div className="h-screen flex flex-col justify-center items-center bg-pookie-white">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-pookie-pink"></div>
          <p className="mt-4 text-pookie-pink font-display text-2xl animate-pulse">
            Preparing the sparkles... ✨
          </p>
        </div>
      );
    }

    return (
      <AnimatePresence mode='wait'>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Home/></PageTransition>} />
          <Route path="/catalog" element={<PageTransition><Catalog /></PageTransition>} />
          <Route path="/about" element={<PageTransition><AboutUs /></PageTransition>} />
          <Route path="/auth" element={<PageTransition>
            {user ? <Navigate to="/profile" /> : <Auth />}
            </PageTransition>
          }/>
          <Route path="/product/:id" element={<PageTransition><ProductPage /></PageTransition>} />
          <Route path="/checkout" element={<ProtectedRoute><PageTransition><Checkout /></PageTransition></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><PageTransition><Profile/></PageTransition></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AnimatePresence>
    );
  };

  return (
    <div className="min-h-screen bg-pookie-white font-body">
      <Navbar />

      {message && (
      <div className="fixed top-24 left-1/2 -translate-x-1/2 z-200 bg-white border-2 border-pookie-pink text-pookie-pink px-8 py-3 rounded-full font-bold shadow-xl animate-bounce-slow">
          {message}
        </div>
      )}
      {renderContent()}
    </div>
  )
}

export default App
