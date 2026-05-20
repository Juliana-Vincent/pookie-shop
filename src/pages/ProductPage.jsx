import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAllProducts } from '../api/queries';
import { getImageUrl } from '../utils/helpers';

export default function ProductPage({}) {
  const { slug } = useParams();
  const { data: productsData } = useAllProducts();
  const products = productsData?.data || [];
  const { addToCart } = useCart();
  if (!products) {
    return <div className="pt-20 text-center">Loading pookies... 🧸</div>;
  }
  const product = products.find((p) => p.slug === slug);

  if (!product) return <div>Pookie not found! 🧸</div>;
  console.log("Rendering ProductPage for:", product.img);
  
  return (
    <div className="pt-20 px-6 max-w-4xl mx-auto flex flex-col md:flex-row gap-12">
      <img src={getImageUrl(product.img)}
        alt={product.name} className="text-[200px] bg-white w-120 object-cover p-10 rounded-3xl shadow-lg border border-pookie-gray" />
      <div className="flex-1">
        <h1 className="text-5xl font-display text-pookie-pink">{product.name}</h1>
        <p className="text-2xl font-bold text-pookie-pink-dark mt-4">${product.price}</p>
        <p className="mt-6 text-lg text-gray-600 font-body">
          This super soft {product.name} is the perfect companion for snuggles! 
          Hand-crafted with love and premium materials.
        </p>
        <button 
          onClick={() => addToCart(product)}
          className="mt-8 bg-pookie-pink text-white px-8 py-4 rounded-full font-bold hover:bg-pookie-blue transition-all"
        >
          Add to Cart 🎀
        </button>
      </div>
    </div>
  );
}