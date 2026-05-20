import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { getImageUrl } from '../utils/helpers';

function ProductCard({ product, onAddToCart, toggleFavourite, isFavourite }) {
  const { id, name, price, color, img, slug } = product;

  return (
    <div className="relative group">
      <button onClick={(e)=> {
          e.stopPropagation();
          toggleFavourite(id);
        }}
        aria-label={isFavourite ? "Remove from favourites" : "Add to favourites"}
        className='absolute top-6 right-6 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm hover:scale-110 transition-all'>
        <Heart size={20} className={isFavourite ? 'fill-pookie-pink text-pookie-pink' : 'text-gray-300'} />
      </button>
      <Link to={`/product/${slug}`}>
        <div className="md:min-w-55 md:max-w-90 bg-white rounded-3xl p-5 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 snap-center border border-pookie-pink/10 group">
          <div 
            style={{ backgroundColor: `${color}55` }}
            className="w-full h-66 rounded-2xl mb-4 flex items-center justify-center text-7xl transition-transform duration-500 group-hover:scale-110 cursor-pointer"
          >
            <img 
              src={getImageUrl(img)} 
              alt={name} 
              className="w-full h-full rounded-2xl object-cover" 
            />
          </div>
                
          <div className="px-2">
            <h4 className="font-body font-bold text-pookie-black text-xl truncate">
              {name}
            </h4>
            <p className="text-pookie-pink-dark font-bold text-lg mt-1">
              ${price.toFixed(2)}
            </p>
            
              <button 
                onClick={(e) => {
                e.preventDefault(); 
                e.stopPropagation();
                onAddToCart(product);
              }}
                className="mt-4 w-full bg-pookie-pink/10 hover:bg-pookie-pink text-pookie-pink hover:text-white py-3 rounded-2xl font-bold transition-all duration-500 border border-pookie-pink/20 active:scale-95 flex items-center justify-center gap-2">
                <span>+</span> Add to Cart
              </button>
          </div>
        </div>
      </Link>

    </div>
  );
}

export default memo(ProductCard);