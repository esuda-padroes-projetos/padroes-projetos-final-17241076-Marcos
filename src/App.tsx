import { AppProvider, useApp } from './contexts/AppContext';
import { Header } from './components/layout/Header';
import { HomePage } from './components/pages/HomePage';
import { ProductsPage } from './components/pages/ProductsPage';
import { CartPage } from './components/pages/CartPage';
import { LoginPage } from './components/pages/LoginPage';
import { RegisterPage } from './components/pages/RegisterPage';
import { ProductDetail } from './components/pages/ProductDetail';
import { UserProfile } from './components/pages/UserProfile';
import { OrderHistory } from './components/pages/OrderHistory';
import { Wishlist } from './components/pages/Wishlist';
import { Toaster } from './components/ui/sonner';

function AppContent() {
  const { currentPage } = useApp();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'products':
        return <ProductsPage />;
      case 'cart':
        return <CartPage />;
      case 'login':
        return <LoginPage />;
      case 'cadastro':
        return <RegisterPage />;
      case 'product-detail':
        return <ProductDetail />;
      case 'profile':
        return <UserProfile />;
      case 'orders':
        return <OrderHistory />;
      case 'wishlist':
        return <Wishlist />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb] flex flex-col">
      <Header />
      {renderPage()}
      <footer className="bg-[#002244] text-white text-center py-6 mt-auto">
        <div className="container mx-auto px-4">
          <p className="mb-2">&copy; {new Date().getFullYear()} Compra Livre — Todos os direitos reservados.</p>
          <p className="text-sm text-gray-400">E-commerce profissional com React + TypeScript</p>
        </div>
      </footer>
      <Toaster position="bottom-right" richColors />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
