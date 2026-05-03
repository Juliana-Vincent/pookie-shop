import { useContext, useState, useMemo } from "react"
import { Link } from "react-router-dom"
import { useShop } from "../context/ShopContext";
import { useCart } from '../context/CartContext';

export default function Checkout({}) {
  const { cart, updateQty, removeItem, clearCart } = useCart();

  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const subtotal = useMemo(() => {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cart]); // re-run if cart changes

  const shipping = useMemo(() => (subtotal > 50 ? 0 : 5.99), [subtotal]);
  const total = useMemo(() => subtotal + shipping, [subtotal, shipping]);

  const handleCheckout = async () => {
    setIsProcessing(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000)); 
      console.log("Cleaning up pookies...");
      clearCart();
      setIsSuccess(true);
    } catch (error) {
      console.error("Purchase failed:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h2 className="text-3xl font-body font-bold text-pookie-pink mb-4">Your cart is empty! 🎀</h2>
        <Link to ="/catalog" className="bg-pookie-pink text-white py-3 px-8 rounded-xl font-bold transition-all duration-300 hover:bg-pookie-pink-dark">Go Shopping</Link>
      </div>
    )
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
        <div className="text-8xl mb-4 animate-bounce">🎉</div>
        <h2 className="text-4xl font-display text-pookie-pink mb-4">Yay! Order Confirmed!</h2>
        <p className="text-gray-600 mb-8">Your pookies are getting ready for their new home. 🧸</p>
        <Link to="/" className="btn-pookie">Return Home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-display text-pookie-pink mb-10">Checkout 🛒</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <div key={item.id} className="flex items-center gap-6 bg-white p-6 rounded-3xl shadow-sm border border-pookie-pink/10">
              <img src={item.img} alt={item.name} className="text-6xl bg-pookie-white w-24 h-24 flex items-center justify-center rounded-2xl"/>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-pookie-black">{item.name}</h3>
                <p className="text-pookie-pink-dark font-bold">${item.price.toFixed(2)}</p>
                
                <div className="flex items-center gap-4 mt-4">
                  <div className="flex items-center gap-3 bg-pookie-white px-3 py-1 rounded-full">
                    <button onClick={() => updateQty(item.id, -1)} className="hover:text-pookie-pink">-</button>
                    <span className="font-medium w-4 text-center">{item.quantity}</span>
                    <button onClick={() => updateQty(item.id, 1)} className="hover:text-pookie-pink">+</button>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-sm text-gray-400 hover:text-red-500 underline">Remove</button>
                </div>
              </div>
              <div className="text-right font-bold text-lg">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-pookie-pink/20 sticky top-32">
            <h2 className="text-2xl font-display text-pookie-black mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6 border-b pb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
              </div>
            </div>

            <div className="flex justify-between text-2xl font-bold text-pookie-black mb-8">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <button 
              disabled={isProcessing}
              onClick={handleCheckout}
              className={`w-full py-4 rounded-2xl font-bold text-lg transition-all shadow-lg active:scale-95 flex justify-center items-center gap-2
                ${isProcessing ? 'bg-gray-300 cursor-not-allowed' : 'bg-pookie-pink hover:bg-pookie-pink-dark text-white'}`}>
              {isProcessing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Processing...
                </>
              ) : (
                "Complete Purchase 🎀"
              )}
            </button>
            
            <p className="text-center text-xs text-gray-400 mt-4">
              Secure checkout powered by PookiePay
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}