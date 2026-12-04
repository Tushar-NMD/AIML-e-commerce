import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import type { Product } from '../../types';
import { navigate } from '../../utils/navigation';
import { formatPrice } from '../../utils/currency';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  
  const discountPercentage = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.stock > 0) {
      setIsAddingToCart(true);
      addToCart(product, 1); // Add 1 quantity
      setTimeout(() => setIsAddingToCart(false), 1000);
    }
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isInWishlist(product._id)) {
      removeFromWishlist(product._id);
    } else {
      addToWishlist(product);
    }
  };

  const inWishlist = isInWishlist(product._id);

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300">
      {/* Image Container */}
      <div 
        onClick={() => navigate(`/product/${product._id}`)}
        className="relative aspect-square overflow-hidden bg-gray-50 cursor-pointer"
      >
        <img
          src={product.images[0] || 'https://via.placeholder.com/400'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {discountPercentage > 0 && (
            <span className="bg-gradient-to-r from-red-500 to-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              {discountPercentage}% OFF
            </span>
          )}
          {product.isNewArrival && (
            <span className="bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              NEW
            </span>
          )}
          {product.isBestSelling && (
            <span className="bg-gradient-to-r from-orange-500 to-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              BESTSELLER
            </span>
          )}
        </div>
        
        {/* Quick Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={handleToggleWishlist}
            className={`w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg transition-colors ${
              inWishlist ? 'text-red-600 bg-red-50' : 'hover:bg-red-50 hover:text-red-600'
            }`}
          >
            <Heart size={18} fill={inWishlist ? 'currentColor' : 'none'} />
          </button>
          <button 
            onClick={() => navigate(`/product/${product._id}`)}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-50 hover:text-blue-600 transition-colors"
          >
            <Eye size={18} />
          </button>
        </div>
        
        {/* Stock Status */}
        {product.stock < 10 && product.stock > 0 && (
          <div className="absolute bottom-3 left-3">
            <span className="bg-orange-100 text-orange-700 text-xs font-semibold px-3 py-1 rounded-full">
              Only {product.stock} left!
            </span>
          </div>
        )}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
            <span className="bg-red-600 text-white text-sm font-bold px-6 py-2 rounded-full">
              Out of Stock
            </span>
          </div>
        )}
      </div>
      
      {/* Content */}
      <div className="p-4">
        {/* Category & Brand */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] sm:text-xs font-medium text-blue-600 uppercase tracking-wide">
            {product.category.name}
          </span>
          {product.brand && (
            <span className="text-[10px] sm:text-xs text-gray-500">{product.brand}</span>
          )}
        </div>
        
        {/* Product Name */}
        <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors cursor-pointer min-h-[40px] sm:min-h-[48px]">
          <button onClick={() => navigate(`/product/${product._id}`)} className="text-left w-full">
            {product.name}
          </button>
        </h3>
        
        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, index) => (
              <Star
                key={index}
                size={12}
                className={`${
                  index < Math.floor(product.rating)
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="ml-2 text-[10px] sm:text-xs text-gray-600">
            {product.rating} ({product.numReviews})
          </span>
        </div>
        
        {/* Price */}
        <div className="flex items-baseline gap-2 mb-3 sm:mb-4">
          <span className="text-lg sm:text-2xl font-bold text-gray-900">
            {formatPrice(product.discountPrice || product.price)}
          </span>
          {product.discountPrice && (
            <span className="text-xs sm:text-sm text-gray-500 line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>
        
        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0 || isAddingToCart}
          className={`w-full py-2.5 sm:py-3 rounded-lg sm:rounded-xl text-sm sm:text-base font-semibold transition-all transform ${
            product.stock === 0
              ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
              : isAddingToCart
              ? 'bg-green-600 text-white'
              : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 hover:shadow-lg hover:scale-105 active:scale-95'
          }`}
        >
          {product.stock === 0 ? (
            'Out of Stock'
          ) : isAddingToCart ? (
            <span className="flex items-center justify-center">
              ✓ Added to Cart
            </span>
          ) : (
            <span className="flex items-center justify-center">
              <ShoppingCart size={16} className="mr-2" />
              Add to Cart
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
