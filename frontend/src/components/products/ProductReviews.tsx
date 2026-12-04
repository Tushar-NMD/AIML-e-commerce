import { Star, ThumbsUp, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import type { Review } from '../../types';

interface ProductReviewsProps {
  reviews: Review[];
  rating: number;
  numReviews: number;
}

const ProductReviews = ({ reviews, rating, numReviews }: ProductReviewsProps) => {
  const [showAll, setShowAll] = useState(false);
  const [filter, setFilter] = useState<number>(0);

  const displayedReviews = showAll ? reviews : reviews.slice(0, 3);
  const filteredReviews = filter > 0 ? displayedReviews.filter((r) => r.rating === filter) : displayedReviews;

  const ratingDistribution = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((r) => r.rating === star).length;
    const percentage = numReviews > 0 ? (count / numReviews) * 100 : 0;
    return { star, count, percentage };
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Reviews</h2>

      {/* Rating Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 pb-8 border-b border-gray-200">
        {/* Average Rating */}
        <div className="text-center">
          <div className="text-5xl font-bold text-gray-900 mb-2">{rating.toFixed(1)}</div>
          <div className="flex items-center justify-center mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={20}
                className={i < Math.floor(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
              />
            ))}
          </div>
          <div className="text-sm text-gray-600">{numReviews} reviews</div>
        </div>

        {/* Rating Distribution */}
        <div className="space-y-2">
          {ratingDistribution.map(({ star, count, percentage }) => (
            <button
              key={star}
              onClick={() => setFilter(filter === star ? 0 : star)}
              className={`w-full flex items-center space-x-3 group ${
                filter === star ? 'opacity-100' : 'opacity-70 hover:opacity-100'
              }`}
            >
              <span className="text-sm font-medium text-gray-700 w-8">{star}★</span>
              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${filter === star ? 'bg-blue-600' : 'bg-yellow-400'} transition-all`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <span className="text-sm text-gray-600 w-12 text-right">{count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Review List */}
      {filteredReviews.length > 0 ? (
        <div className="space-y-6">
          {filteredReviews.map((review) => (
            <div key={review._id} className="border-b border-gray-200 last:border-0 pb-6 last:pb-0">
              {/* Reviewer Info */}
              <div className="flex items-start space-x-4 mb-3">
                <img
                  src={review.user.avatar || `https://i.pravatar.cc/80?u=${review.user._id}`}
                  alt={`${review.user.firstName} ${review.user.lastName}`}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-gray-900">{review.user.firstName} {review.user.lastName}</h4>
                    <span className="text-sm text-gray-500">{formatDate(review.createdAt)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Review Content */}
              <p className="text-gray-700 leading-relaxed mb-3">{review.comment}</p>

              {/* Review Actions */}
              <div className="flex items-center space-x-4">
                <button className="flex items-center space-x-1 text-sm text-gray-600 hover:text-blue-600 transition-colors">
                  <ThumbsUp size={16} />
                  <span>Helpful (0)</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-gray-500">No reviews match your filter.</p>
          <button
            onClick={() => setFilter(0)}
            className="mt-2 text-blue-600 hover:text-blue-700 font-medium"
          >
            Clear filter
          </button>
        </div>
      )}

      {/* Show More Button */}
      {reviews.length > 3 && !showAll && filter === 0 && (
        <div className="mt-6 text-center">
          <button
            onClick={() => setShowAll(true)}
            className="inline-flex items-center px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold rounded-lg transition-colors"
          >
            Show All {reviews.length} Reviews
            <ChevronDown className="ml-2" size={18} />
          </button>
        </div>
      )}

      {/* Write Review Button */}
      <div className="mt-8 pt-8 border-t border-gray-200">
        <button className="w-full md:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors">
          Write a Review
        </button>
      </div>
    </div>
  );
};

export default ProductReviews;
