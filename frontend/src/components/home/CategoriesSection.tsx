import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { API_BASE_URL, API_ENDPOINTS } from '../../config/api.config';
import type { Category } from '../../types';

// Fallback mock data for when API has no categories
const mockFallbackCategories: Category[] = [
  {
    _id: 'cat-1',
    name: 'Electronics',
    slug: 'electronics',
    description: 'Latest tech gadgets and devices',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500&q=80',
  },
  {
    _id: 'cat-2',
    name: 'Fashion',
    slug: 'fashion',
    description: 'Trending styles and apparel',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&q=80',
  },
  {
    _id: 'cat-3',
    name: 'Home & Living',
    slug: 'home-living',
    description: 'Furniture and home decor',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500&q=80',
  },
  {
    _id: 'cat-4',
    name: 'Sports',
    slug: 'sports',
    description: 'Fitness and sports equipment',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&q=80',
  },
  {
    _id: 'cat-5',
    name: 'Beauty',
    slug: 'beauty',
    description: 'Cosmetics and skincare',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&q=80',
  },
  {
    _id: 'cat-6',
    name: 'Books',
    slug: 'books',
    description: 'Books and stationery',
    image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500&q=80',
  },
];

const CategoriesSection = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.CATEGORIES.GET_ALL}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch categories');
      }

      // Ensure we always set an array
      const categoriesData = data.data || [];
      const categoriesArray = Array.isArray(categoriesData) ? categoriesData : [];
      
      // If API returns empty, use fallback mock data
      setCategories(categoriesArray.length > 0 ? categoriesArray : mockFallbackCategories);
    } catch (err) {
      console.error('Categories error:', err);
      // On error, use fallback mock data
      setCategories(mockFallbackCategories);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading categories...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Shop by Category
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our wide range of categories and find exactly what you're looking for
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.slice(0, 6).map((category) => (
            <a
              key={category._id}
              href={`/categories/${category.slug}`}
              className="group relative overflow-hidden rounded-2xl bg-white border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="aspect-square overflow-hidden bg-gray-100">
                <img
                  src={category.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80'}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Content */}
              <div className="p-4 text-center">
                <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs text-gray-500">
                  {category.description || 'View products'}
                </p>
              </div>

              {/* Hover Arrow */}
              <div className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                <ArrowRight size={16} className="text-blue-600" />
              </div>
            </a>
          ))}
        </div>

        {/* View All Categories Button */}
        <div className="text-center mt-10">
          <a
            href="/categories"
            className="inline-flex items-center px-8 py-3 bg-white text-gray-900 font-semibold rounded-xl border-2 border-gray-200 hover:border-blue-600 hover:text-blue-600 transition-all"
          >
            View All Categories
            <ArrowRight className="ml-2" size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
