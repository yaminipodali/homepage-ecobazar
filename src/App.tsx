import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/categories';
import FeaturedProducts from './components/FeaturedProducts';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [cartItemCount] = useState(3);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLoginClick = () => {
    if (isLoggedIn) {
      return;
    }
    setIsLoginModalOpen(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header
        isLoggedIn={isLoggedIn}
        onLoginClick={handleLoginClick}
        onLogout={handleLogout}
        cartItemCount={cartItemCount}
      />
      <Hero />
      <Categories />
      <FeaturedProducts />
      <Footer />
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLogin={handleLogin}
      />
    </div>
  );
}

export default App;
