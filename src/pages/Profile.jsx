import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useAuth } from "../context/AuthContext";
import { useShop } from "../context/ShopContext";
import { useLoginFlow } from "../hooks/useLoginFlow";
import { useAllProducts } from '../api/queries';
import { useCart } from '../context/CartContext';

export default function Profile() {
  const { user } = useAuth();
  const { handleLogout } = useLoginFlow();
  const { favourites, toggleFavourite } = useShop();
  const { addToCart } = useCart();
  const { data: productsData } = useAllProducts();
  const products = productsData?.data || [];
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);

  const [showOrders, setShowOrders] = useState(false);

  const favouriteProducts = (Array.isArray(favourites) ? favourites : []).map((favId) => products?.find((p) => String(p.id) === String(favId))).filter(Boolean);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;
      
      try {
        const token = localStorage.getItem("jwt");
        const response = await fetch(`http://localhost:1337/api/orders?filters[user][id][$eq]=${user.id}&sort=createdAt:desc`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        const data = await response.json();

        console.log("RAW STRAPI ORDERS:", data);
        
        const formattedOrders = data.data.map(order => {
          const itemPreview = order.items?.map(i => i.name).join(", ") || "Pookies";
          
          return {
            id: order.orderNumber || `#${order.documentId.substring(0, 8).toUpperCase()}`,
            date: new Date(order.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
            status: order.orderStatus || order.status || "Processing",
            total: order.total,
            items: itemPreview
          };
        });

        setOrders(formattedOrders);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      }
    };

    fetchOrders();
  }, [user]);

  if (!user) return <div className="pt-40 text-center">Please log in, sweetie! 🎀</div>;

  return (
    <div className="min-h-screen bg-pookie-white pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-[3rem] p-10 shadow-sm border border-pookie-pink/10 flex flex-col md:flex-row items-center gap-6 mb-8">
          <div className="w-32 h-32 bg-pookie-pink/20 rounded-full flex items-center justify-center text-5xl border-4 border-white shadow-inner">
            {user.name.charAt(0)}🎀
          </div>
          <div className="flex-1 text-center md:text-left">
            <h1 className="font-pookie text-4xl text-gray-800 mb-1">
              Hi, {user.name}!
            </h1>
            <p className="text-gray-400 mb-4">{user.email}</p>
            <button
              onClick={handleLogout}
              className="px-6 py-2 bg-gray-100 hover:bg-red-50 hover:text-red-500 text-gray-500 rounded-full text-sm font-bold transition-all"
            >
              Sign Out
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-pookie-pink text-white p-8 rounded-4xl shadow-lg shadow-pookie-pink/20">
            <p className="text-xs uppercase tracking-widest opacity-80 mb-1">
              Total Favourites
            </p>
            <h3 className="text-3xl font-bold">{favourites.length || 0}</h3>
          </div>
          <div className="bg-pookie-pink-light text-white p-8 rounded-4xl shadow-lg shadow-pookie-sky/20">
            <p className="text-xs uppercase tracking-widest opacity-80 mb-1">
              Club Member
            </p>
            <h3 className="text-3xl font-bold">Level 2</h3>
          </div>
          {/* <div className="bg-white p-8 rounded-4xl border border-pookie-pink/10 shadow-sm">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Next Drop</p>
            <h3 className="text-3xl font-bold text-pookie-pink">Friday</h3>
          </div> */}
          <div
            onClick={() => setShowOrders(true)}
            className="bg-pookie-sky text-white p-8 rounded-4xl shadow-lg shadow-pookie-sky/20 cursor-pointer hover:scale-105 transition-all group"
          >
            <p className="text-xs uppercase tracking-widest opacity-80 mb-1">
              Your Orders
            </p>
            <div className="flex justify-between items-end">
              <h3 className="text-3xl font-bold">{orders?.length || 0}</h3>
              <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full group-hover:bg-white/40">
                View All →
              </span>
            </div>
          </div>

          {showOrders && (
            <div className="fixed inset-0 z-100 flex items-center justify-center p-6">
              <div
                className="absolute inset-0 bg-pookie-black/40 backdrop-blur-sm"
                onClick={() => setShowOrders(false)}
              ></div>
              <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl z-10 overflow-hidden flex flex-col max-h-[80vh] relative animate-in fade-in zoom-in duration-300">
                <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-white sticky top-0">
                  <h2 className="font-pookie text-3xl text-gray-800">
                    Order History 📋
                  </h2>
                  <button
                    onClick={() => setShowOrders(false)}
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-pookie-pink hover:text-white transition-colors"
                  >
                    ✕
                  </button>
                </div>
                <div className="p-8 overflow-y-auto custom-scrollbar">
                  {orders && orders.length > 0 ? (
                    <table className="w-full text-left">
                      <thead>
                        <tr className="text-gray-400 text-[10px] uppercase tracking-widest border-b border-gray-50">
                          <th className="pb-4">Order</th>
                          <th className="pb-4">Status</th>
                          <th className="pb-4 text-right">Total</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {orders
                          .slice(0).map((order) => (
                            <tr
                              key={order.id}
                              className="group hover:bg-pookie-white/50 transition-colors"
                            >
                              <td className="py-5">
                                <p className="font-bold text-pookie-pink mb-0.5">
                                  {order.id}
                                </p>
                                <p className="text-[10px] text-gray-400">
                                  {order.date}
                                </p>
                              </td>
                              <td className="py-5">
                                <span
                                  className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                                    order.status === "Delivered"
                                      ? "bg-green-100 text-green-600"
                                      : "bg-yellow-100 text-yellow-600"
                                  }`}
                                >
                                  {order.status}
                                </span>
                              </td>
                              <td className="py-5 text-right font-bold text-gray-700">
                                ${order.total.toFixed(2)}
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  ) : (
                    <div className="text-center py-20">
                      <p className="text-4xl mb-4">🧸</p>
                      <p className="text-gray-400 font-medium">
                        No orders yet, sweetie!
                      </p>
                      <button
                        onClick={() => navigate("/catalog")}
                        className="mt-4 text-pookie-pink font-bold hover:underline"
                      >
                        Go shopping?
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="mt-12 flex flex-col md:col-span-3 gap-6">
            <h2 className="font-pookie text-3xl text-gray-800 mb-6">
              Your Favourite Pookies
              <span className="text-pookie-pink animate-pulse">💗</span>
            </h2>
            {favouriteProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {favouriteProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={() => addToCart(product)}
                    isFavourite={favourites.includes(product.id)}
                    toggleFavourite={toggleFavourite}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-gray-50 rounded-[3rem]">
                <p className="text-gray-400 mb-4">
                  You haven't favourited any pookie yet! Go love one😉!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
