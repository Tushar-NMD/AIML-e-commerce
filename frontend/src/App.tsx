import { useState, useEffect } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import SplashScreen from './components/common/SplashScreen';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [productId, setProductId] = useState<string | null>(null);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Check if splash has been shown in this session
    const splashShown = sessionStorage.getItem('splashShown');
    
    if (splashShown) {
      setShowSplash(false);
    } else {
      // Hide splash after 2.5 seconds and mark as shown
      const timer = setTimeout(() => {
        setShowSplash(false);
        sessionStorage.setItem('splashShown', 'true');
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const handleNavigation = () => {
      const path = window.location.pathname;
      
      if (path === '/products') {
        setCurrentPage('products');
        setProductId(null);
      } else if (path.startsWith('/product/')) {
        setCurrentPage('product-detail');
        setProductId(path.split('/')[2]);
      } else if (path === '/cart') {
        setCurrentPage('cart');
        setProductId(null);
      } else if (path === '/wishlist') {
        setCurrentPage('wishlist');
        setProductId(null);
      } else if (path === '/checkout') {
        setCurrentPage('checkout');
        setProductId(null);
      } else if (path === '/order-success') {
        setCurrentPage('order-success');
        setProductId(null);
      } else if (path === '/login') {
        setCurrentPage('login');
        setProductId(null);
      } else if (path === '/register') {
        setCurrentPage('register');
        setProductId(null);
      } else if (path === '/dashboard') {
        setCurrentPage('dashboard');
        setProductId(null);
      } else {
        setCurrentPage('home');
        setProductId(null);
      }
    };

    handleNavigation();
    window.addEventListener('popstate', handleNavigation);
    window.addEventListener('pushstate', handleNavigation);
    
    return () => {
      window.removeEventListener('popstate', handleNavigation);
      window.removeEventListener('pushstate', handleNavigation);
    };
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'products':
        return <ProductsPage />;
      case 'product-detail':
        return productId ? <ProductDetailPage productId={productId} /> : <HomePage />;
      case 'cart':
        return <CartPage />;
      case 'wishlist':
        return <WishlistPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'order-success':
        return <OrderSuccessPage />;
      case 'login':
        return <LoginPage />;
      case 'register':
        return <RegisterPage />;
      case 'dashboard':
        return <DashboardPage />;
      default:
        return <HomePage />;
    }
  };

  const showHeaderFooter = !['login', 'register'].includes(currentPage);

  return (
    <CartProvider>
      <WishlistProvider>
        {/* Splash Screen */}
        {showSplash && <SplashScreen />}
        
        <div className="min-h-screen flex flex-col">
          {showHeaderFooter && <Header />}
          <main className="flex-1">
            {renderPage()}
          </main>
          {showHeaderFooter && <Footer />}
        </div>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;
