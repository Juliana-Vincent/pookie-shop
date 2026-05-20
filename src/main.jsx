import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom' 
import { router } from './router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './index.css'

import { ShopProvider } from './context/ShopContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { CartProvider } from './context/CartContext.jsx'

const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <CartProvider>
            <ShopProvider>
              <RouterProvider router={router} />
            </ShopProvider>
          </CartProvider>
        </AuthProvider>
      </QueryClientProvider>
  </StrictMode>
)