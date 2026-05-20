import { createBrowserRouter, Navigate } from 'react-router-dom';

import App from './App';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import AboutUs from './pages/AboutUs';
import Auth from './pages/Auth';
import ProductPage from './pages/ProductPage';
import Checkout from './pages/Checkout';
import Profile from './pages/Profile';
import PageTransition from './components/PageTransition';
import ProtectedRoute from './components/ProtectedRoute';
import AuthRoute from './components/AuthRoute';

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, 
    children: [
      {
        index: true, 
        element: <PageTransition><Home /></PageTransition>,
      },
      {
        path: "catalog",
        element: <PageTransition><Catalog /></PageTransition>,
      },
      {
        path: "about",
        element: <PageTransition><AboutUs /></PageTransition>,
      },
      {
        path: "auth",
        element: (
          <AuthRoute>
            <PageTransition><Auth /></PageTransition>
          </AuthRoute>
        ),
      },
      {
        path: "product/:slug",
        element: <PageTransition><ProductPage /></PageTransition>,
      },
      {
        path: "checkout",
        element: <PageTransition><Checkout /></PageTransition>,
      },
      {
        path: "profile",
        element: (
          <ProtectedRoute>
            <PageTransition><Profile /></PageTransition>
          </ProtectedRoute>
        ),
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      }
    ],
  },
]);