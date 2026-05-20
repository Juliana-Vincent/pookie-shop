import { Trash } from 'lucide-react'
import { useNavigate } from 'react-router-dom';
import { getImageUrl } from '../utils/helpers';

export default function CartDropdown({ cart, updateQty, removeItem, clearCart }) {
  const navigate = useNavigate();

  return (
    <div className="absolute right-0 top-12 w-80 bg-white rounded-3xl shadow-2xl p-4 border border-pookie-pink/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto" onClick={e => e.stopPropagation()}>
      <h3 className="font-display text-pookie-pink text-lg mb-4 border-b pb-2">Your Pookies 🎀</h3>
      {cart.length > 0 && (
          <button 
            onClick={clearCart}
            className="text-[10px] uppercase tracking-wider text-gray-400 hover:text-red-400 transition-colors font-bold"
          >
            Clear All
          </button>
        )}
      {cart.length === 0 ? (
        <p className="text-center p-4">Your cart is empty! 🎀</p>
      ) : (
        <>
        <div className="max-h-80 overflow-y-auto pr-2 custom-scrollbar">
          {cart.map((item) => (
            <div key={item.id} className="flex items-center gap-4 mb-4">
              <img src={getImageUrl(item.img)}
                alt={item.name}
                className="text-3xl w-12 h-12"
              />
              <div className="flex-1">
                <p className="text-sm font-bold truncate">{item.name}</p>
                <div className="flex items-center gap-2">
                  <button onClick={() => updateQty(item.id, -1)}
                    className={`w-6 h-6 flex items-center justify-center rounded-full transition-colors 
                      ${item.quantity === 1 
                        ? ' hover:text-red-500' 
                        : 'text-grey'
                      }`}> - </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQty(item.id, 1)} className="px-2 bg-gray-100 rounded">+</button>
                </div>
              </div>
              <Trash size={20} className="text-red-400 cursor-pointer" onClick={() => removeItem(item.id)} />
            </div>
          ))}
        </div>
          
        <button onClick={()=> navigate('/checkout')} className="w-full bg-pookie-pink hover:bg-pookie-pink-dark text-white py-4 rounded-2xl font-bold text-lg transition-all shadow-lg active:scale-95">Checkout</button>
        </>
      )}
    </div>
  );
}