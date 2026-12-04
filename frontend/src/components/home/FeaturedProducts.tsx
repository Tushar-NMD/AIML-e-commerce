import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../common/ProductCard';
import type { Product } from '../../types';
import { navigate } from '../../utils/navigation';
import { API_BASE_URL, API_ENDPOINTS } from '../../config/api.config';

// Fallback mock data for when API has no products
const mockFallbackProducts: Product[] = [
  {
    _id: 'mock-1',
    name: 'Premium Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation',
    price: 24999,
    discountPrice: 19999,
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80'],
    category: { _id: '1', name: 'Electronics', slug: 'electronics' },
    brand: 'TechPro',
    stock: 15,
    rating: 4.5,
    numReviews: 128,
    isFeatured: true,
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'mock-2',
    name: 'Smart Watch Pro',
    description: 'Latest smartwatch with fitness tracking and health monitoring',
    price: 32999,
    discountPrice: 28999,
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80'],
    category: { _id: '1', name: 'Electronics', slug: 'electronics' },
    brand: 'SmartTech',
    stock: 25,
    rating: 4.7,
    numReviews: 256,
    isNewArrival: true,
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'mock-3',
    name: 'Designer Leather Backpack',
    description: 'Stylish and durable leather backpack for everyday use',
    price: 12999,
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80'],
    category: { _id: '2', name: 'Fashion', slug: 'fashion' },
    brand: 'UrbanStyle',
    stock: 30,
    rating: 4.3,
    numReviews: 89,
    isBestSelling: true,
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'mock-4',
    name: 'Professional Camera Kit',
    description: 'Complete camera kit for professional photography',
    price: 109999,
    discountPrice: 84999,
    images: ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80'],
    category: { _id: '1', name: 'Electronics', slug: 'electronics' },
    brand: 'PhotoMaster',
    stock: 10,
    rating: 4.9,
    numReviews: 342,
    isFeatured: true,
    createdAt: new Date().toISOString(),
  },
];

const FeaturedProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.PRODUCTS.GET_FEATURED}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch featured products');
      }

      // Ensure we always set an array
      const productsData = data.data || [];
      const productsArray = Array.isArray(productsData) ? productsData : [];
      
      // If API returns empty, use fallback mock data
      setProducts(productsArray.length > 0 ? productsArray : mockFallbackProducts);
    } catch (err: any) {
      console.error('Featured products error:', err);
      // On error, use fallback mock data
      setProducts(mockFallbackProducts);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading featured products...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Featured Products
            </h2>
            <p className="text-gray-600">Handpicked favorites just for you</p>
          </div>
          <button
            onClick={() => navigate('/products')}
            className="hidden sm:flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors group"
          >
            View All
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-8 text-center sm:hidden">
          <button
            onClick={() => navigate('/products')}
            className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors"
          >
            View All Products
            <ArrowRight className="ml-2" size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
