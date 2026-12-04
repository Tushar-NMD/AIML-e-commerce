import { useEffect, useState } from 'react';

const SplashScreen = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Smooth progress animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    // Start fade out after 2.2 seconds
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 2200);

    // Remove from DOM after fade out completes
    const removeTimer = setTimeout(() => {
      setIsVisible(false);
    }, 2800);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div 
      className={`fixed inset-0 z-[9999] flex items-center justify-center transition-opacity duration-600 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
      style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      }}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-white/5 rounded-full blur-3xl -top-48 -left-48 animate-float-slow"></div>
        <div className="absolute w-96 h-96 bg-white/5 rounded-full blur-3xl -bottom-48 -right-48 animate-float-slow-delay"></div>
        <div className="absolute w-64 h-64 bg-blue-400/10 rounded-full blur-2xl top-1/4 right-1/4 animate-pulse-slow"></div>
      </div>

      <div className="relative text-center px-4 max-w-md w-full">
        {/* Premium Logo with layers */}
        <div className="mb-6 sm:mb-8 relative inline-block">
          {/* Outer ring */}
          <div className="absolute inset-0 w-24 h-24 sm:w-32 sm:h-32 mx-auto">
            <div className="w-full h-full rounded-full border-2 border-white/30 animate-spin-slow"></div>
          </div>
          
          {/* Middle ring */}
          <div className="absolute inset-2 w-20 h-20 sm:w-28 sm:h-28 mx-auto">
            <div className="w-full h-full rounded-full border border-white/20 animate-spin-reverse"></div>
          </div>
          
          {/* Logo container */}
          <div className="relative w-24 h-24 sm:w-32 sm:h-32 mx-auto bg-white/10 backdrop-blur-xl rounded-2xl sm:rounded-3xl flex items-center justify-center shadow-2xl animate-scale-pulse">
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-2xl sm:rounded-3xl"></div>
            
            {/* Geometric icon */}
            <svg className="w-12 h-12 sm:w-16 sm:h-16 relative z-10" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="32" cy="32" r="28" stroke="white" strokeWidth="2" opacity="0.3"/>
              <path d="M32 8L16 20L32 32L48 20L32 8Z" fill="white" fillOpacity="0.9"/>
              <path d="M16 44L32 56L48 44" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 32L32 44L48 32" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="32" cy="32" r="3" fill="white"/>
            </svg>
          </div>
        </div>

        {/* Brand name with refined typography */}
        <div className="mb-2 animate-fade-slide-up">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-2" style={{ 
            fontWeight: 700,
            letterSpacing: '-0.03em',
            textShadow: '0 2px 20px rgba(0,0,0,0.2)'
          }}>
            Uoeokiaya
          </h1>
          
          {/* Decorative line */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3">
            <div className="w-8 sm:w-12 h-0.5 bg-white/50 rounded-full"></div>
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-white/70"></div>
            <div className="w-8 sm:w-12 h-0.5 bg-white/50 rounded-full"></div>
          </div>
        </div>

        {/* Tagline with professional styling */}
        <p className="text-xs sm:text-base md:text-lg text-white/90 font-light mb-6 sm:mb-8 animate-fade-slide-up-delay px-4" style={{
          letterSpacing: '0.05em'
        }}>
          PREMIUM SHOPPING EXPERIENCE
        </p>

        {/* Modern progress bar */}
        <div className="relative w-48 sm:w-64 mx-auto animate-fade-slide-up-delay-2">
          <div className="h-1 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm">
            <div 
              className="h-full bg-gradient-to-r from-white via-blue-200 to-white rounded-full transition-all duration-300 ease-out shadow-lg"
              style={{ 
                width: `${progress}%`,
                boxShadow: '0 0 20px rgba(255,255,255,0.5)'
              }}
            ></div>
          </div>
          
          {/* Loading percentage */}
          <div className="mt-2 sm:mt-3 text-white/70 text-xs sm:text-sm font-medium tracking-wider">
            {progress}%
          </div>
        </div>

        {/* Subtle "Loading" text */}
        <div className="mt-4 sm:mt-6 text-white/50 text-[10px] sm:text-xs tracking-widest uppercase animate-pulse-subtle">
          Loading
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
