import { useState } from 'react';
import { ShoppingCart, User, Search, Menu, ChevronDown, Leaf, LogOut, Settings, Heart, Package } from 'lucide-react';

interface HeaderProps {
  isLoggedIn: boolean;
  onLoginClick: () => void;
  onLogout?: () => void;
  cartItemCount: number;
}

export default function Header({ isLoggedIn, onLoginClick, onLogout, cartItemCount }: HeaderProps) {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const toggleDropdown = (menu: string) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  const categories = [
    { name: 'Organic Food', items: ['Fruits', 'Vegetables', 'Grains', 'Dairy'] },
    { name: 'Eco Products', items: ['Reusable Bags', 'Bamboo Items', 'Solar Gadgets', 'Zero Waste'] },
    { name: 'Sustainable Fashion', items: ['Clothing', 'Accessories', 'Footwear', 'Bags'] },
    { name: 'Green Home', items: ['Cleaning', 'Kitchenware', 'Furniture', 'Decor'] },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="bg-green-700 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <p>Free shipping on orders over $50 | Carbon-neutral delivery</p>
          <div className="flex gap-4">
            <button className="hover:underline">Help</button>
            <button className="hover:underline">Track Order</button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-green-600" />
            <div>
              <h1 className="text-2xl font-bold text-green-700">EcoBazar</h1>
              <p className="text-xs text-gray-600">Carbon Footprint Friendly</p>
            </div>
          </div>

          <div className="hidden lg:flex flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search for organic products, eco-friendly items..."
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors">
                <Search className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative hover:text-green-600 transition-colors">
              <ShoppingCart className="w-6 h-6" />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>

            {isLoggedIn ? (
              <div className="relative hidden lg:block">
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center gap-2 hover:text-green-600 transition-colors"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-semibold shadow-md">
                    J
                  </div>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isProfileDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                <div
                  className={`absolute top-full right-0 mt-2 bg-white shadow-lg rounded-lg overflow-hidden transition-all duration-300 ease-in-out ${
                    isProfileDropdownOpen
                      ? 'opacity-100 translate-y-0 visible'
                      : 'opacity-0 -translate-y-2 invisible'
                  }`}
                  style={{ minWidth: '200px' }}
                >
                  <div className="py-2">
                    <a
                      href="#"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-green-50 hover:text-green-600 transition-colors"
                    >
                      <User className="w-4 h-4" />
                      <span className="text-sm">My Account</span>
                    </a>
                    <a
                      href="#"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-green-50 hover:text-green-600 transition-colors"
                    >
                      <Package className="w-4 h-4" />
                      <span className="text-sm">My Orders</span>
                    </a>
                    <a
                      href="#"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-green-50 hover:text-green-600 transition-colors"
                    >
                      <Heart className="w-4 h-4" />
                      <span className="text-sm">Wishlist</span>
                    </a>
                    <a
                      href="#"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-green-50 hover:text-green-600 transition-colors"
                    >
                      <Settings className="w-4 h-4" />
                      <span className="text-sm">Settings</span>
                    </a>
                    <div className="border-t border-gray-200 mt-2 pt-2">
                      <button
                        onClick={() => {
                          setIsProfileDropdownOpen(false);
                          onLogout?.();
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 hover:text-red-600 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        <span className="text-sm">Logout</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <button
                onClick={onLoginClick}
                className="hidden lg:flex items-center gap-2 hover:text-green-600 transition-colors font-medium"
              >
                <User className="w-6 h-6" />
                <span>Login</span>
              </button>
            )}

            <button
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      <nav className="border-t border-gray-200 hidden lg:block">
        <div className="container mx-auto px-4">
          <ul className="flex items-center gap-8 py-4">
            {categories.map((category) => (
              <li key={category.name} className="relative">
                <button
                  className="flex items-center gap-1 hover:text-green-600 transition-colors font-medium"
                  onClick={() => toggleDropdown(category.name)}
                >
                  {category.name}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      activeDropdown === category.name ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg overflow-hidden transition-all duration-300 ease-in-out ${
                    activeDropdown === category.name
                      ? 'opacity-100 translate-y-0 visible'
                      : 'opacity-0 -translate-y-2 invisible'
                  }`}
                  style={{ minWidth: '200px' }}
                >
                  <ul className="py-2">
                    {category.items.map((item) => (
                      <li key={item}>
                        <a
                          href="#"
                          className="block px-4 py-2 hover:bg-green-50 hover:text-green-600 transition-colors"
                        >
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
            <li>
              <a href="#" className="hover:text-green-600 transition-colors font-medium">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-green-600 transition-colors font-medium">
                Carbon Calculator
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <div className="container mx-auto px-4 py-4">
            {isLoggedIn && (
              <div className="mb-4 pb-4 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-semibold">
                    J
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">John Doe</p>
                    <p className="text-xs text-gray-600">john@ecobazar.com</p>
                  </div>
                </div>
                <div className="mt-3 space-y-2">
                  <a href="#" className="block py-2 text-gray-600 hover:text-green-600">
                    My Account
                  </a>
                  <a href="#" className="block py-2 text-gray-600 hover:text-green-600">
                    My Orders
                  </a>
                  <a href="#" className="block py-2 text-gray-600 hover:text-green-600">
                    Wishlist
                  </a>
                  <a href="#" className="block py-2 text-gray-600 hover:text-green-600">
                    Settings
                  </a>
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onLogout?.();
                    }}
                    className="w-full text-left py-2 text-red-600 hover:text-red-700 font-medium"
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
            <div className="mb-4">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
              />
            </div>
            {categories.map((category) => (
              <div key={category.name} className="border-b border-gray-200 py-2">
                <button
                  className="w-full flex items-center justify-between py-2 font-medium"
                  onClick={() => toggleDropdown(category.name)}
                >
                  {category.name}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      activeDropdown === category.name ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    activeDropdown === category.name ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <ul className="pl-4 py-2">
                    {category.items.map((item) => (
                      <li key={item}>
                        <a href="#" className="block py-2 text-gray-600 hover:text-green-600">
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
            {!isLoggedIn && (
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onLoginClick();
                }}
                className="w-full mt-4 bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                Login / Sign Up
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
