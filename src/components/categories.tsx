import { Apple, Shirt, Home, Sparkles } from 'lucide-react';

const categories = [
  {
    id: 1,
    name: 'Organic Food',
    icon: Apple,
    description: 'Fresh & Natural',
    image: 'https://images.pexels.com/photos/1656663/pexels-photo-1656663.jpeg?auto=compress&cs=tinysrgb&w=400',
    color: 'bg-green-100',
    iconColor: 'text-green-600',
  },
  {
    id: 2,
    name: 'Eco Fashion',
    icon: Shirt,
    description: 'Sustainable Style',
    image: 'https://images.pexels.com/photos/5698849/pexels-photo-5698849.jpeg?auto=compress&cs=tinysrgb&w=400',
    color: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    id: 3,
    name: 'Green Home',
    icon: Home,
    description: 'Eco-Friendly Living',
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400',
    color: 'bg-amber-100',
    iconColor: 'text-amber-600',
  },
  {
    id: 4,
    name: 'Zero Waste',
    icon: Sparkles,
    description: 'Plastic-Free Life',
    image: 'https://images.pexels.com/photos/4210860/pexels-photo-4210860.jpeg?auto=compress&cs=tinysrgb&w=400',
    color: 'bg-teal-100',
    iconColor: 'text-teal-600',
  },
];

export default function Categories() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
          <p className="text-gray-600 text-lg">Explore our eco-friendly collection</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.id}
                className="group relative overflow-hidden rounded-2xl cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className="aspect-square relative">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
                    <div className={`${category.color} p-4 rounded-full mb-4 transition-transform duration-300 group-hover:scale-110`}>
                      <Icon className={`w-8 h-8 ${category.iconColor}`} />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                    <p className="text-sm opacity-90">{category.description}</p>
                    <button className="mt-4 bg-white text-gray-900 px-6 py-2 rounded-full font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Explore
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
