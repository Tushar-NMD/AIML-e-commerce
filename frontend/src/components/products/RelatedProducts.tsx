import { ArrowRight } from 'lucide-react';
import ProductCard from '../common/ProductCard';
import type { Product } from '../../types';

interface RelatedProductsProps {
  products: Product[];
  currentProductId: string;
}

const RelatedProducts = ({ products, currentProductId }: RelatedProductsProps) => {
  const relatedProducts = products.filter((p) => p._id !== currentProductId).slice(0, 4);

  if (relatedProducts.length === 0) return null;

  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">You May Also Like</h2>
          <button className="hidden md:flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors group">
            View All
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RelatedProducts;
