import { useState } from 'react';
import { Heart, Share2, ShoppingCart, Truck, Shield, RotateCcw, Star, Check } from 'lucide-react';
import Breadcrumb from '../components/common/Breadcrumb';
import ImageGallery from '../components/products/ImageGallery';
import VariantSelector from '../components/products/VariantSelector';
import QuantitySelector from '../components/common/QuantitySelector';
import ProductReviews from '../components/products/ProductReviews';
import RelatedProducts from '../components/products/RelatedProducts';
import { mockProducts, mockReviews } from '../data/mockProducts';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { navigate } from '../utils/navigation';

interface ProductDetailPageProps {
  productId: string;
}

const ProductDetailPage = ({ productId }: ProductDetailPageProps) => {
  const product = mockProducts.find((p) => p._id === productId);
  const reviews = mockReviews[productId] || [];
  
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(product?.variants?.[0] || null);
  const [showAddedToCart, setShowAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h2>
          <p className="text-gray-600">The product you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const price = product.discountPrice || product.price;
  const savings = product.discountPrice ? product.price - product.discountPrice : 0;
  const discountPercent = savings > 0 ? Math.round((savings / product.price) * 100) : 0;
  const isWishlisted = isInWishlist(product._id);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariant || undefined);
    setShowAddedToCart(true);
    setTimeout(() => setShowAddedToCart(false), 3000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedVariant || undefined);
    navigate('/cart');
  };
  
  const handleWishlistToggle = () => {
    if (isWishlisted) {
      removeFromWishlist(product._id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Breadcrumb
            items={[
              { label: 'Products', href: '/products' },
              { label: product.category.name, href: `/categories/${product.category.slug}` },
              { label: product.name },
            ]}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Left Column - Images */}
          <div>
            <ImageGallery images={product.images} productName={product.name} />
          </div>

          {/* Right Column - Product Info */}
          <div className="space-y-6">
            {/* Category & Brand */}
            <div className="flex items-center space-x-3">
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                {product.category.name}
              </span>
              {product.brand && (
                <span className="text-sm text-gray-600">Brand: {product.brand}</span>
              )}
            </div>

            {/* Product Name */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
                  />
                ))}
              </div>
              <span className="text-gray-900 font-medium">{product.rating}</span>
              <span className="text-gray-500">({product.numReviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6">
              <div className="flex items-baseline space-x-3 mb-2">
                <span className="text-4xl font-bold text-gray-900">${price}</span>
                {product.discountPrice && (
                  <>
                    <span className="text-xl text-gray-500 line-through">${product.price}</span>
                    <span className="px-3 py-1 bg-red-500 text-white text-sm font-bold rounded-full">
                      {discountPercent}% OFF
                    </span>
                  </>
                )}
              </div>
              {savings > 0 && (
                <p className="text-green-600 font-medium">You save ${savings}!</p>
              )}
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            </div>

            {/* Variants */}
            {product.variants && (
              <VariantSelector
                variants={product.variants}
                selectedVariant={selectedVariant}
                onVariantChange={setSelectedVariant}
              />
            )}

            {/* Quantity */}
            <QuantitySelector
              quantity={quantity}
              onQuantityChange={setQuantity}
              max={selectedVariant?.stock || product.stock}
            />

            {/* Stock Status */}
            <div className="flex items-center space-x-2">
              {product.stock > 0 ? (
                <>
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <span className="text-green-700 font-medium">In Stock ({product.stock} available)</span>
                </>
              ) : (
                <>
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <span className="text-red-700 font-medium">Out of Stock</span>
                </>
              )}
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              {showAddedToCart && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check size={16} className="text-white" />
                    </div>
                    <span className="text-green-800 font-medium">Added to cart!</span>
                  </div>
                  <button
                    onClick={() => navigate('/cart')}
                    className="text-green-700 font-medium hover:text-green-800 underline"
                  >
                    View Cart
                  </button>
                </div>
              )}
              
              <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg shadow-blue-500/30"
              >
                <ShoppingCart className="mr-2" size={20} />
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="flex-1 px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold rounded-xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
              >
                Buy Now
              </button>
            </div>
            </div>

            {/* Secondary Actions */}
            <div className="flex items-center space-x-4">
              <button
                onClick={handleWishlistToggle}
                className={`flex items-center space-x-2 px-6 py-3 border-2 rounded-lg font-medium transition-all ${
                  isWishlisted
                    ? 'border-red-500 text-red-500 bg-red-50'
                    : 'border-gray-300 text-gray-700 hover:border-red-500 hover:text-red-500'
                }`}
              >
                <Heart size={20} className={isWishlisted ? 'fill-red-500' : ''} />
                <span>{isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}</span>
              </button>
              <button className="p-3 border-2 border-gray-300 rounded-lg hover:border-blue-500 hover:text-blue-500 transition-colors">
                <Share2 size={20} />
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Truck className="text-blue-600" size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Free Delivery</p>
                  <p className="text-xs text-gray-600">On orders over $50</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Shield className="text-green-600" size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Secure Payment</p>
                  <p className="text-xs text-gray-600">100% Protected</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <RotateCcw className="text-purple-600" size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Easy Returns</p>
                  <p className="text-xs text-gray-600">30-day guarantee</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Details</h2>
            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">{product.description}</p>
              {product.specifications && (
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Specifications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {product.specifications.map((spec, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <Check className="text-green-500 mt-0.5" size={18} />
                        <div>
                          <span className="font-medium text-gray-900">{spec.key}:</span>{' '}
                          <span className="text-gray-700">{spec.value}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Reviews */}
        {reviews.length > 0 && (
          <div className="mb-12">
            <ProductReviews reviews={reviews} rating={product.rating} numReviews={product.numReviews} />
          </div>
        )}
      </div>

      {/* Related Products */}
      <RelatedProducts products={mockProducts} currentProductId={productId} />
    </div>
  );
};

export default ProductDetailPage;
