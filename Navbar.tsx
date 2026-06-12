import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, ChevronDown, ShoppingBag, Building2, Truck, BookOpen } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/products', label: 'Products & Services' },
    { path: '/beef-cuts', label: 'Beef Cuts' },
    { path: '/fleet', label: 'Our Fleet' },
    { path: '/insights', label: 'Resources' },
    { path: '/contact', label: 'Contact' },
  ];

  // Dropdown menus for audience segmentation
  const consumerLinks = [
    { path: '/products', label: 'Retail Butchery', description: 'Fresh cuts for families' },
    { path: '/beef-cuts', label: 'Beef Cuts Guide', description: 'Know your cuts' },
    { path: '/insights#temperature-guide', label: 'Temperature Guide', description: 'Cook meat to perfection' },
    { path: '/insights#christmas-ham', label: 'Christmas Ham Recipe', description: 'Holiday centrepiece' },
  ];

  const b2bLinks = [
    { path: '/products', label: 'Wholesale Distribution', description: 'Bulk pricing & custom cuts' },
    { path: '/products', label: 'Buying Stations', description: 'Sell your cattle to us' },
    { path: '/products', label: 'Feedlot Operations', description: '6,500 head capacity' },
    { path: '/fleet', label: 'Logistics & Fleet', description: '35+ towns served' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Top Bar */}
      <div className="bg-brand-800 text-white text-sm py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="tel:+263787154399" className="flex items-center gap-2 hover:text-brand-300 transition-colors">
              <Phone className="w-4 h-4" />
              <span>Retail: +263 787 154 399</span>
            </a>
            <a href="tel:+263772958452" className="flex items-center gap-2 hover:text-brand-300 transition-colors">
              <Phone className="w-4 h-4" />
              <span>Wholesale: +263 772 958 452</span>
            </a>
          </div>
          <a href="mailto:info@koalapark.co.zw" className="flex items-center gap-2 hover:text-brand-300 transition-colors">
            <Mail className="w-4 h-4" />
            <span>info@koalapark.co.zw</span>
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-brand-600 to-brand-800 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <span className="text-white font-heading font-bold text-xl">KP</span>
              </div>
              <div className="flex flex-col">
                <span className={`font-heading font-bold text-xl leading-tight transition-colors ${isScrolled ? 'text-brand-800' : 'text-white'}`}>
                  Koala Park
                </span>
                <span className={`text-xs font-medium tracking-wider uppercase transition-colors ${isScrolled ? 'text-brand-600' : 'text-brand-200'}`}>
                  Butchery & Abattoir
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    isActive(link.path)
                      ? isScrolled
                        ? 'bg-brand-100 text-brand-800'
                        : 'bg-white/10 text-white'
                      : isScrolled
                        ? 'text-gray-700 hover:bg-brand-50 hover:text-brand-700'
                        : 'text-white/90 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {/* Consumer Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setActiveDropdown('consumer')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center gap-1 ${
                    isScrolled
                      ? 'text-gray-700 hover:bg-brand-50 hover:text-brand-700'
                      : 'text-white/90 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  Shop
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                {activeDropdown === 'consumer' && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-fade-in">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <span className="text-xs font-semibold text-brand-600 uppercase tracking-wide">For Consumers</span>
                    </div>
                    {consumerLinks.map((link) => (
                      <Link
                        key={link.path}
                        to={link.path}
                        className="block px-4 py-2.5 hover:bg-brand-50 transition-colors"
                      >
                        <span className="font-medium text-gray-800 block">{link.label}</span>
                        <span className="text-xs text-gray-500">{link.description}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* B2B Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setActiveDropdown('b2b')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center gap-1 ${
                    isScrolled
                      ? 'text-gray-700 hover:bg-brand-50 hover:text-brand-700'
                      : 'text-white/90 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Building2 className="w-4 h-4" />
                  Business
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                {activeDropdown === 'b2b' && (
                  <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-fade-in">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <span className="text-xs font-semibold text-meat-600 uppercase tracking-wide">For Business</span>
                    </div>
                    {b2bLinks.map((link) => (
                      <Link
                        key={link.path + link.label}
                        to={link.path}
                        className="block px-4 py-2.5 hover:bg-brand-50 transition-colors"
                      >
                        <span className="font-medium text-gray-800 block">{link.label}</span>
                        <span className="text-xs text-gray-500">{link.description}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <Link to="/contact" className="btn-primary">
                Get in Touch
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                isScrolled ? 'text-brand-800 hover:bg-brand-100' : 'text-white hover:bg-white/10'
              }`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl transition-all duration-300 overflow-hidden ${
            isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="p-4 space-y-6">
            {/* Main Links */}
            <div className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block w-full px-4 py-3 rounded-lg font-medium transition-all ${
                    isActive(link.path)
                      ? 'bg-brand-100 text-brand-800'
                      : 'text-gray-700 hover:bg-brand-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Consumer Section */}
            <div className="border-t border-gray-100 pt-4">
              <div className="flex items-center gap-2 px-4 mb-2">
                <ShoppingBag className="w-4 h-4 text-brand-600" />
                <span className="text-xs font-semibold text-brand-600 uppercase tracking-wide">For Consumers</span>
              </div>
              {consumerLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block px-4 py-2 text-gray-600 hover:text-brand-700 hover:bg-brand-50 rounded-lg transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* B2B Section */}
            <div className="border-t border-gray-100 pt-4">
              <div className="flex items-center gap-2 px-4 mb-2">
                <Building2 className="w-4 h-4 text-meat-600" />
                <span className="text-xs font-semibold text-meat-600 uppercase tracking-wide">For Business</span>
              </div>
              {b2bLinks.map((link) => (
                <Link
                  key={link.path + link.label}
                  to={link.path}
                  className="block px-4 py-2 text-gray-600 hover:text-brand-700 hover:bg-brand-50 rounded-lg transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA */}
            <div className="border-t border-gray-100 pt-4">
              <a href="tel:+263787154399" className="flex items-center gap-3 px-4 py-3 text-brand-700 hover:bg-brand-50 rounded-lg">
                <Phone className="w-5 h-5" />
                <span>Call Now</span>
              </a>
              <Link to="/contact" className="btn-primary w-full mt-3">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
