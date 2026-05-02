import { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useContext(ShopContext);
  const location = useLocation();

  if (loading) return null; 

  if (!user) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  return children;
}