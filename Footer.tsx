import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-heading font-bold text-xl">KP</span>
              </div>
              <div>
                <h3 className="font-heading font-bold text-xl">Koala Park</h3>
                <p className="text-brand-400 text-sm">Butchery & Abattoir</p>
              </div>
            </div>
            <p className="text-brand-300 leading-relaxed mb-6">
              Premium Zimbabwean beef and pork from farm to fork. Established in 2002,
              we bring quality meat products to families across Zimbabwe.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/KoalaParkButcheryandAbattoir"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-brand-800 rounded-lg flex items-center justify-center hover:bg-brand-700 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/koalaparkzw"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-brand-800 rounded-lg flex items-center justify-center hover:bg-brand-700 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { path: '/', label: 'Home' },
                { path: '/about', label: 'About Us' },
                { path: '/products', label: 'Products & Services' },
                { path: '/beef-cuts', label: 'Beef Cuts Guide' },
                { path: '/fleet', label: 'Our Fleet' },
                { path: '/insights', label: 'Resources & Guides' },
                { path: '/contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-brand-300 hover:text-white transition-colors link-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Consumers */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">For Consumers</h4>
            <ul className="space-y-3 text-brand-300">
              <li>
                <Link to="/products" className="hover:text-white transition-colors">Retail Butchery</Link>
              </li>
              <li>
                <Link to="/beef-cuts" className="hover:text-white transition-colors">Beef Cuts Guide</Link>
              </li>
              <li>
                <Link to="/insights#temperature-guide" className="hover:text-white transition-colors">Cooking Temperature Guide</Link>
              </li>
              <li>
                <Link to="/insights#christmas-ham" className="hover:text-white transition-colors">Christmas Ham Recipe</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">Pork Section</Link>
              </li>
            </ul>
          </div>

          {/* For Business */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">For Business</h4>
            <ul className="space-y-3 text-brand-300">
              <li>
                <Link to="/products" className="hover:text-white transition-colors">Wholesale Distribution</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">Buying Stations</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">Feedlot Operations</Link>
              </li>
              <li>
                <Link to="/fleet" className="hover:text-white transition-colors">Logistics & Fleet</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">Our Vision & Mission</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Koala Feeds Banner */}
      <div className="bg-brand-800/50 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-700 rounded-lg flex items-center justify-center">
                <span className="text-brand-200 font-heading font-bold">KF</span>
              </div>
              <div>
                <span className="text-white font-heading font-semibold">Koala Feeds</span>
                <span className="text-brand-400 text-sm ml-2">— Our in-house feed production</span>
              </div>
            </div>
            <Link to="/contact" className="text-brand-300 hover:text-white text-sm flex items-center gap-2 transition-colors">
              Learn more about our feed operations
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Hours Bar */}
      <div className="bg-brand-950 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            <div className="flex items-center gap-2 text-brand-300">
              <Clock className="w-4 h-4 text-brand-500" />
              <span className="text-sm">Mon-Fri: 8am - 4:30pm</span>
            </div>
            <div className="flex items-center gap-2 text-brand-300">
              <Clock className="w-4 h-4 text-brand-500" />
              <span className="text-sm">Wed: 8am - 3pm</span>
            </div>
            <div className="flex items-center gap-2 text-brand-300">
              <Clock className="w-4 h-4 text-brand-500" />
              <span className="text-sm">Sat: 8am - 1pm</span>
            </div>
            <div className="flex items-center gap-2 text-brand-300">
              <Clock className="w-4 h-4 text-brand-500" />
              <span className="text-sm">Sun: Closed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-brand-800">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <p className="text-center text-brand-400 text-sm">
            &copy; {currentYear} Koala Park Butchery & Abattoir. All rights reserved. Established 2002.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
