import { Clock, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';

const DealsBanner = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 30,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 shadow-2xl">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2" />
          </div>

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-8 md:p-12">
            {/* Left Content */}
            <div className="text-white space-y-6">
              <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <Clock size={18} />
                <span className="text-sm font-semibold">Limited Time Offer</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Mega Sale
                <span className="block mt-2">Up to 70% Off!</span>
              </h2>

              <p className="text-lg text-white/90 max-w-md">
                Don't miss out on our biggest deals of the season. Shop now and save big on your favorite products.
              </p>

              {/* Countdown Timer */}
              <div className="flex items-center space-x-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center min-w-[80px]">
                  <div className="text-3xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</div>
                  <div className="text-xs uppercase tracking-wide mt-1">Hours</div>
                </div>
                <div className="text-2xl font-bold">:</div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center min-w-[80px]">
                  <div className="text-3xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</div>
                  <div className="text-xs uppercase tracking-wide mt-1">Minutes</div>
                </div>
                <div className="text-2xl font-bold">:</div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center min-w-[80px]">
                  <div className="text-3xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</div>
                  <div className="text-xs uppercase tracking-wide mt-1">Seconds</div>
                </div>
              </div>

              <div>
                <a
                  href="/deals"
                  className="inline-flex items-center px-8 py-4 bg-white text-red-600 font-bold rounded-xl hover:bg-gray-100 transform hover:scale-105 transition-all shadow-xl"
                >
                  Shop Deals Now
                  <ArrowRight className="ml-2" size={20} />
                </a>
              </div>
            </div>

            {/* Right Content - Featured Deal Products */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                <div className="aspect-square bg-white/20 rounded-xl mb-3 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&q=80"
                    alt="Deal Product"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-white">
                  <p className="text-sm font-semibold mb-1">Sunglasses</p>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-xl font-bold">$29</span>
                    <span className="text-sm line-through opacity-70">$89</span>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 mt-8">
                <div className="aspect-square bg-white/20 rounded-xl mb-3 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1560343090-f0409e92791a?w=300&q=80"
                    alt="Deal Product"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-white">
                  <p className="text-sm font-semibold mb-1">Smart Watch</p>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-xl font-bold">$149</span>
                    <span className="text-sm line-through opacity-70">$399</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DealsBanner;
