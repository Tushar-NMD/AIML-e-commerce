const BrandLabel = () => {
  return (
    <div className="relative inline-flex items-center">
      {/* Modern geometric logo icon */}
      <div className="relative">
        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform duration-200">
          <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="white" fillOpacity="0.9"/>
            <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        {/* Subtle glow effect */}
        <div className="absolute inset-0 w-8 h-8 sm:w-10 sm:h-10 bg-blue-500 rounded-lg sm:rounded-xl blur-md opacity-30 -z-10"></div>
      </div>
      
      {/* Brand name with professional typography */}
      <div className="ml-2 sm:ml-3 flex flex-col justify-center">
        <span className="text-lg sm:text-xl md:text-2xl font-bold leading-none tracking-tight bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
          Uoeokiaya
        </span>
        <span className="text-[8px] sm:text-[9px] font-medium text-gray-500 tracking-wider uppercase mt-0.5 hidden xs:block">
          Premium Shop
        </span>
      </div>
    </div>
  );
};

export default BrandLabel;
