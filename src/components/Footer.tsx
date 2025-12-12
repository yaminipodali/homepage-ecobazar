import { Leaf, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-8 h-8 text-green-500" />
              <div>
                <h3 className="text-white text-xl font-bold">EcoBazar</h3>
                <p className="text-xs text-green-500">Carbon Footprint Friendly</p>
              </div>
            </div>
            <p className="text-sm mb-4">
              Your trusted partner for eco-friendly products and sustainable living. Together, we make a difference.
            </p>
            <div className="flex gap-3">
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-green-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-green-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-green-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-green-600 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">About Us</a>
              </li>
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">Our Story</a>
              </li>
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">Carbon Calculator</a>
              </li>
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">Sustainability</a>
              </li>
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">Blog</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-lg mb-4">Customer Service</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">Contact Us</a>
              </li>
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">Track Order</a>
              </li>
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">Returns & Refunds</a>
              </li>
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">Shipping Info</a>
              </li>
              <li>
                <a href="#" className="hover:text-green-500 transition-colors">FAQs</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-lg mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                <span className="text-sm">123 Green Street, Eco City, EC 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-sm">hello@ecobazar.com</span>
              </li>
            </ul>
            <div className="mt-4">
              <h5 className="text-white font-semibold mb-2">Newsletter</h5>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 rounded-l-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-green-500"
                />
                <button className="bg-green-600 px-4 py-2 rounded-r-lg hover:bg-green-700 transition-colors">
                  <Mail className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>&copy; 2024 EcoBazar. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-green-500 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-green-500 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-green-500 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
