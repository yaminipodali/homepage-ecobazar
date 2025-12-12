import { ArrowRight, Leaf, Recycle, ShoppingBag } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-green-50 to-green-100 py-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block bg-green-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
              🌱 100% Organic & Sustainable
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Shop Green,
              <span className="text-green-600"> Live Clean</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Discover eco-friendly products that reduce your carbon footprint. Every purchase plants a tree and supports sustainable farming.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-all transform hover:scale-105 flex items-center gap-2 shadow-lg">
                Shop Now
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-all border-2 border-green-600">
                Calculate Your Footprint
              </button>
            </div>
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2 shadow-md">
                  <Leaf className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-sm font-semibold text-gray-700">100% Organic</p>
              </div>
              <div className="text-center">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2 shadow-md">
                  <Recycle className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-sm font-semibold text-gray-700">Zero Waste</p>
              </div>
              <div className="text-center">
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2 shadow-md">
                  <ShoppingBag className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-sm font-semibold text-gray-700">Free Delivery</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.pexels.com/photos/1435904/pexels-photo-1435904.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Fresh organic vegetables"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
            <div className="absolute top-8 -right-4 bg-white p-4 rounded-xl shadow-xl z-20">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-3 rounded-full">
                  <Leaf className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">50K+</p>
                  <p className="text-sm text-gray-600">Happy Customers</p>
                </div>
              </div>
            </div>
            <div className="absolute bottom-8 -left-4 bg-white p-4 rounded-xl shadow-xl z-20">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-3 rounded-full">
                  <Recycle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">2M+</p>
                  <p className="text-sm text-gray-600">Trees Planted</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
