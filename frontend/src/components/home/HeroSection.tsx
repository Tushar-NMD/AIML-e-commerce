import { ArrowRight, TrendingUp, Shield, Truck } from 'lucide-react';
import { navigate } from '../../utils/navigation';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
              <TrendingUp size={16} />
              <span>Trending Now</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Discover Your
              <span className="block mt-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Perfect Style
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl">
              Shop the latest trends with exclusive deals. Experience premium quality products delivered right to your doorstep.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate('/products')}
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all shadow-lg shadow-blue-500/30"
              >
                Shop Now
                <ArrowRight className="ml-2" size={20} />
              </button>
              <a
                href="/deals"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 font-semibold rounded-xl border-2 border-gray-200 hover:border-blue-600 hover:text-blue-600 transition-all"
              >
                View Deals
              </a>
            </div>
            
            {/* Features */}
            <div className="grid grid-cols-1 xs:grid-cols-3 gap-4 sm:gap-6 pt-6 sm:pt-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg sm:rounded-xl mb-2">
                  <Truck className="text-blue-600" size={20} />
                </div>
                <p className="text-xs sm:text-sm font-medium text-gray-900">Free Shipping</p>
                <p className="text-[10px] sm:text-xs text-gray-500 mt-1">On orders over ₹2,000</p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-lg sm:rounded-xl mb-2">
                  <Shield className="text-purple-600" size={20} />
                </div>
                <p className="text-xs sm:text-sm font-medium text-gray-900">Secure Payment</p>
                <p className="text-[10px] sm:text-xs text-gray-500 mt-1">100% Protected</p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-lg sm:rounded-xl mb-2">
                  <svg
                    className="text-green-600"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M9 11l3 3L22 4" />
                    <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
                  </svg>
                </div>
                <p className="text-xs sm:text-sm font-medium text-gray-900">Easy Returns</p>
                <p className="text-[10px] sm:text-xs text-gray-500 mt-1">30-day guarantee</p>
              </div>
            </div>
          </div>
          
          {/* Right Content - Image Placeholder */}
          <div className="relative">
            <div className="relative z-10">
              {/* Main Image Container */}
              <div className="relative bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-8 shadow-2xl">
                <div className="aspect-square bg-white rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80"
                    alt="Featured Products"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Floating Cards */}
              <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-4 animate-bounce">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">%</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Hot Deal</p>
                    <p className="text-xs text-gray-500">Save up to 50%</p>
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">★</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">4.9 Rating</p>
                    <p className="text-xs text-gray-500">10K+ Reviews</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Background Decorations */}
            <div className="absolute top-1/4 -right-12 w-32 h-32 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
            <div className="absolute bottom-1/4 -left-12 w-32 h-32 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
