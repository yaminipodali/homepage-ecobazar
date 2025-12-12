import { Star, ShoppingCart, Heart, Leaf } from 'lucide-react';
import { useState } from 'react';

const products = [
  {
    id: 1,
    name: 'Organic Avocados',
    price: 12.99,
    originalPrice: 15.99,
    rating: 4.8,
    reviews: 234,
    image: 'https://images.pexels.com/photos/2228553/pexels-photo-2228553.jpeg?auto=compress&cs=tinysrgb&w=400',
    carbonSaved: '2.5 kg',
    badge: 'Bestseller',
  },
  {
    id: 2,
    name: 'Bamboo Toothbrush Set',
    price: 8.99,
    originalPrice: null,
    rating: 4.9,
    reviews: 512,
    image: 'https://images.pexels.com/photos/4735918/pexels-photo-4735918.jpeg?auto=compress&cs=tinysrgb&w=400',
    carbonSaved: '0.8 kg',
    badge: 'New',
  },
  {
    id: 3,
    name: 'Organic Cotton T-Shirt',
    price: 24.99,
    originalPrice: 34.99,
    rating: 4.7,
    reviews: 189,
    image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=400',
    carbonSaved: '3.2 kg',
    badge: 'Sale',
  },
  {
    id: 4,
    name: 'Reusable Shopping Bags',
    price: 15.99,
    originalPrice: null,
    rating: 4.6,
    reviews: 421,
    image: 'https://images.pexels.com/photos/6168061/pexels-photo-6168061.jpeg?auto=compress&cs=tinysrgb&w=400',
    carbonSaved: '1.5 kg',
    badge: null,
  },
  {
    id: 5,
    name: 'Natural Honey',
    price: 18.99,
    originalPrice: 22.99,
    rating: 4.9,
    reviews: 678,
    image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=400',
    carbonSaved: '1.8 kg',
    badge: 'Bestseller',
  },
  {
    id: 6,
    name: 'Eco Water Bottle',
    price: 19.99,
    originalPrice: null,
    rating: 4.8,
    reviews: 345,
    image: 'https://images.pexels.com/photos/4226881/pexels-photo-4226881.jpeg?auto=compress&cs=tinysrgb&w=400',
    carbonSaved: '4.5 kg',
    badge: 'Hot',
  },
  {
    id: 7,
    name: 'Organic Quinoa',
    price: 14.99,
    originalPrice: null,
    rating: 4.7,
    reviews: 267,
    image: 'https://images.pexels.com/photos/1395319/pexels-photo-1395319.jpeg?auto=compress&cs=tinysrgb&w=400',
    carbonSaved: '2.1 kg',
    badge: null,
  },
  {
    id: 8,
    name: 'Solar Power Bank',
    price: 39.99,
    originalPrice: 49.99,
    rating: 4.5,
    reviews: 156,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400',
    carbonSaved: '5.6 kg',
    badge: 'Sale',
  },
];

export default function FeaturedProducts() {
  const [favorites, setFavorites] = useState<Set<number>>(new Set());

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
      } else {
        newFavorites.add(id);
      }
      return newFavorites;
    });
  };

  const getBadgeColor = (badge: string | null) => {
    switch (badge) {
      case 'Bestseller':
        return 'bg-yellow-500';
      case 'New':
        return 'bg-blue-500';
      case 'Sale':
        return 'bg-red-500';
      case 'Hot':
        return 'bg-orange-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Products</h2>
          <p className="text-gray-600 text-lg">Handpicked eco-friendly products for you</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {product.badge && (
                  <div className={`absolute top-4 left-4 ${getBadgeColor(product.badge)} text-white px-3 py-1 rounded-full text-xs font-bold`}>
                    {product.badge}
                  </div>
                )}
                <button
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md hover:scale-110 transition-transform"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      favorites.has(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'
                    }`}
                  />
                </button>
                <div className="absolute bottom-4 left-4 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                  <Leaf className="w-3 h-3" />
                  Saves {product.carbonSaved} CO₂
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2 text-lg">{product.name}</h3>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold text-gray-700 ml-1">{product.rating}</span>
                  </div>
                  <span className="text-sm text-gray-500">({product.reviews})</span>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-green-600">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
                    )}
                  </div>
                </div>
                <button className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center gap-2 group">
                  <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <button className="bg-white text-green-600 border-2 border-green-600 px-8 py-4 rounded-lg font-semibold hover:bg-green-600 hover:text-white transition-all">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}
