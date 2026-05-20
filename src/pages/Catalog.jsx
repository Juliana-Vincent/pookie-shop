import { useState } from 'react';
import '../index.css'
import ProductCard from "../components/ProductCard"
import FilterDropdown from '../components/FilterDropdown';
import { useShop } from '../context/ShopContext';
import { useCart } from '../context/CartContext';
import { useAllProducts } from '../api/queries';

export default function Catalog({}) {
  const { data: productsData, isPending: loading } = useAllProducts();
  const products = productsData?.data || [];

  const { favourites, toggleFavourite } = useShop();
  const { addToCart } = useCart();

  if (loading) return <p>Loading...</p>;
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeColor, setActiveColor] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");
  const [visibleCount, setVisibleCount] = useState(16);
  const categories = ["All", ...new Set(products.map(p => p.category?.name).filter(Boolean))];
  const allTags = products.flatMap(p => p.colorTags || []);
  const uniqueColors = ["All", ...new Set(allTags)];

  const filteredProducts = products
  .filter(p => activeCategory === "All" || p.category?.name === activeCategory)
  .filter(p => {
    if (activeColor === "All") return true;
    return p.colorTags?.includes(activeColor);
  })
  .sort((a, b) => {
    if (sortOrder === "Low to high") return a.price - b.price;
    if (sortOrder === "High to low") return b.price - a.price;
    return 0;
  });

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setActiveColor("All");
    setSortOrder("default");
    setVisibleCount(16); 
  };

  const handleLoadMore = () => {
    setVisibleCount(prevCount => prevCount + 16);

    setTimeout(()=> {
      window.scrollBy({top:300, behavior: "smooth"})
    }, 200)
  }

  const colorOptions = uniqueColors.map(c => ({ 
    label: c.charAt(0).toUpperCase() + c.slice(1) + (c === "All" ? " 🌈" : ""), 
    value: c 
  }));

  const sortOptions = [
    { label: "Default Sort", value: "Default" },
    { label: "Price: Low to High", value: "Low to high" },
    { label: "Price: High to Low", value: "High to low" }
  ];
  
  return (
    <div className="pt-32 pb-20 px-4 min-h-screen bg-pookie-white">
      <div className="bg-white/50 backdrop-blur-md p-6 rounded-4xl mb-12 border border-pookie-pink/10 shadow-sm">
        <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                  activeCategory === cat ? 'bg-pookie-pink text-white scale-105 shadow-md' : 'bg-white text-pookie-pink border border-pookie-pink/20 hover:bg-pookie-pink/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex gap-4 w-full md:w-auto">
            <FilterDropdown
              label="Sort by colour"
              options={colorOptions}
              value={activeColor}
              onChange={setActiveColor}
            />
            <FilterDropdown
              label="Sort by price"
              options={sortOptions}
              value={sortOrder}
              onChange={setSortOrder}
            />
          </div>
        </div>
      </div>
      <h1 className="font-pookie text-pookie-pink text-5xl text-center mb-12">The Pookie Collection</h1>
      {displayedProducts.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-[3rem] border-2 border-dashed border-pookie-pink/10">
          <p className="text-4xl mb-4">😿</p>
          <p className="text-gray-500 font-medium">No pookies found with those filters, honey!</p>
          <button onClick={() => {setActiveCategory("All"); setActiveColor("All");}} className="mt-4 text-pookie-pink font-bold underline">Reset Filters</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {displayedProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={() => addToCart(product)}
              toggleFavourite={toggleFavourite}
              isFavourite={Array.isArray(favourites) && favourites.includes(product.id)}
              
            />
          ))}
        </div>
      )}
      
      {hasMore && (
        <div className="mt-16 text-center">
          <button onClick={handleLoadMore} className='group relative px-8 py-4 bg-white border-2 border-pookie-pink text-pookie-pink font-bold rounded-2xl hover:bg-pookie-pink hover:text-white transition-all duration-500 active:scale-95'>
            Show Mofre Pookies
            <span className='block text-xs font normal opacity-60'>
              Showing {displayedProducts.length} of {filteredProducts.length}
            </span>
          </button>
        </div>
      )}
      {!hasMore && filteredProducts.length > 0 && (
        <p className="mt-16 text-center text-gray-400 font-body">
          You've seen all the {activeCategory === "All" ? "pookies" : activeCategory.toLowerCase()}! 💋
        </p>
      )}
    </div>
  );
}