import { ArrowUpDown } from 'lucide-react';

interface ProductSortProps {
  onSortChange: (sortBy: string) => void;
  currentSort: string;
}

const sortOptions = [
  { value: 'popularity', label: 'Popularity' },
  { value: 'price-low-high', label: 'Price: Low to High' },
  { value: 'price-high-low', label: 'Price: High to Low' },
  { value: 'rating', label: 'Customer Rating' },
  { value: 'newest', label: 'Newest First' },
];

const ProductSort = ({ onSortChange, currentSort }: ProductSortProps) => {
  return (
    <div className="flex items-center space-x-3">
      <div className="flex items-center text-gray-700">
        <ArrowUpDown size={18} className="mr-2" />
        <span className="text-sm font-medium">Sort by:</span>
      </div>
      <select
        value={currentSort}
        onChange={(e) => onSortChange(e.target.value)}
        className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ProductSort;
