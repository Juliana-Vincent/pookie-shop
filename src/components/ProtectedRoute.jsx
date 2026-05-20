import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import { useAllProducts } from '../api/queries';

export default function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const { isPending: loading } = useAllProducts(); // renaming isPending to loading
  const location = useLocation();

  if (loading) return null; 

  if (!user) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  return children;
}