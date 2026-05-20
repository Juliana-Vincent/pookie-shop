import React from 'react'
import { useLocation, useNavigation, useOutlet } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import ErrorState from './components/ErrorState'
import { useShop } from './context/ShopContext'
import './App.css'
import { useAllProducts } from './api/queries';

function App() {
  const { message } = useShop();
  const { error, isError, isPending: isPageLoading } = useAllProducts();
  const location = useLocation();
  const navigation = useNavigation();
  const currentOutlet = useOutlet();

  if (error) return (
    <div className="min-h-screen bg-pookie-white">
      <Navbar />
      <ErrorState message={error.message} />
    </div>
  );

  const renderContent = () => {
    if (isPageLoading) {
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
        {currentOutlet && React.cloneElement(currentOutlet, { key: location.pathname })}
      </AnimatePresence>
    );
  };

  return (
    <div className="min-h-screen bg-pookie-white font-body">
      <Navbar />

      {message && (
      <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-white border-2 border-pookie-pink text-pookie-pink px-8 py-3 rounded-full font-bold shadow-xl animate-bounce-slow">
          {message}
        </div>
      )}
      
      {renderContent()}
    </div>
  )
}

export default App