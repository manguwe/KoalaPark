import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Truck,
  Heart,
  Leaf,
  Scale,
  Factory,
  ShoppingBag,
  CheckCircle,
  Phone,
  MapPin,
  Building2,
  Sprout,
  Users,
} from 'lucide-react';

const HomePage = () => {
  const features = [
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'From breeding to processing, we control every step.',
    },
    {
      icon: Truck,
      title: 'Farm to Fork',
      description: 'Fully integrated operations from feedlots to your table.',
    },
    {
      icon: Heart,
      title: 'Humane Practices',
      description: 'Ethical handling and humane processing methods.',
    },
    {
      icon: Scale,
      title: 'Fair Pricing',
      description: 'Competitive prices for producers and customers.',
    },
  ];

  const audienceCards = {
    consumer: {
      title: 'For Consumers',
      subtitle: 'Quality Meat for Your Family',
      description: 'Fresh, premium beef and pork cuts. Our retail butchery on Seke Road offers the finest quality meat at competitive prices.',
      links: [
        { path: '/products', label: 'Retail Butchery', description: 'Visit our Seke Road outlet' },
        { path: '/beef-cuts', label: 'Beef Cuts Guide', description: 'Know your cuts' },
        { path: '/insights#temperature-guide', label: 'Cooking Guide', description: 'Perfect results every time' },
      ],
      cta: { path: '/products', label: 'Shop Now' },
      accent: 'brand',
    },
    b2b: {
      title: 'For Business',
      subtitle: 'Supply Chain Solutions',
      description: 'Wholesale distribution, cattle buying stations, and feedlot operations. Partner with us for reliable quality.',
      links: [
        { path: '/products', label: 'Wholesale Distribution', description: 'Bulk orders & custom cuts' },
        { path: '/products', label: 'Buying Stations', description: 'Sell your cattle to us' },
        { path: '/fleet', label: 'Logistics & Fleet', description: '35+ towns served' },
      ],
      cta: { path: '/contact', label: 'Partner With Us' },
      accent: 'meat',
    },
  };

  const dualEntities = [
    {
      name: 'Koala Park Butchery & Abattoir',
      tagline: 'Premium Zimbabwean Beef You Can Trust',
      description: 'Since 2002, we have been delivering quality beef and pork from our integrated operations—breeding, feedlot, abattoir, and retail.',
      cta: 'Explore Products',
      ctaPath: '/products',
      image: 'https://images.pexels.com/photos/265393/pexels-photo-265393.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      name: 'Koala Feeds',
      tagline: 'Nutrition for Quality',
      description: 'Our in-house feed production ensures consistent, nutritious feed for our cattle—helping us deliver the premium quality you expect.',
      cta: 'Learn More',
      ctaPath: '/contact',
      image: 'https://images.pexels.com/photos/1832327/pexels-photo-1832327.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  const stats = [
    { value: '2002', label: 'Year Established' },
    { value: '50,000+', label: 'Annual Through-put' },
    { value: '2', label: 'Abattoirs' },
    { value: '20+', label: 'Years Experience' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/265393/pexels-photo-265393.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Premium beef"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-900/90 via-brand-900/70 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 py-32 md:py-48">
          <div className="max-w-2xl">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-brand-600/30 backdrop-blur-sm text-white rounded-full text-sm font-medium mb-6">
                <Award className="w-4 h-4" />
                Premium Zimbabwean Beef Since 2002
              </span>
            </div>

            <h1 className="animate-slide-up text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6">
              Quality Meat from{' '}
              <span className="text-brand-400">Farm to Fork</span>
            </h1>

            <p className="animate-slide-up animate-delay-100 text-lg md:text-xl text-brand-100 mb-8 max-w-xl">
              Koala Park Butchery & Abattoir delivers premium beef and pork products with
              a fully integrated approach—breeding, feedlot, abattoir, and retail.
            </p>

            <div className="animate-slide-up animate-delay-200 flex flex-wrap gap-4">
              <Link to="/products" className="btn-primary">
                View Products
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a href="tel:+263787154399" className="btn-secondary border-white text-white hover:bg-white hover:text-brand-800">
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Dual Entity Gateway */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-brand-600 font-semibold tracking-wide uppercase text-sm">
              Our Companies
            </span>
            <h2 className="section-title mt-2 mb-4">Two Brands, One Mission</h2>
            <p className="section-subtitle">
              Quality in every step. From feed to finished product, we control the entire process.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {dualEntities.map((entity, idx) => (
              <div
                key={entity.name}
                className={`card group ${idx === 0 ? 'md:-translate-y-4' : ''}`}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={entity.image}
                    alt={entity.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg?auto=compress&cs=tinysrgb&w=800';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-heading font-bold text-xl text-white">{entity.name}</h3>
                    <p className="text-brand-200 text-sm">{entity.tagline}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-6">{entity.description}</p>
                  <Link
                    to={entity.ctaPath}
                    className="btn-primary w-full group-hover:shadow-lg transition-shadow"
                  >
                    {entity.cta}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Audience Segmentation */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-brand-600 font-semibold tracking-wide uppercase text-sm">
              Tailored For You
            </span>
            <h2 className="section-title mt-2 mb-4">What Are You Looking For?</h2>
            <p className="section-subtitle">
              Whether you're a family shopping for dinner or a business needing wholesale supply,
              we have the right solution for you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Consumer Card */}
            <div className="bg-gradient-to-br from-brand-50 to-cream-100 rounded-2xl p-8 border border-brand-200 hover:shadow-xl transition-all">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-brand-600 rounded-xl flex items-center justify-center">
                  <ShoppingBag className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xl text-brand-800">{audienceCards.consumer.title}</h3>
                  <p className="text-brand-600">{audienceCards.consumer.subtitle}</p>
                </div>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {audienceCards.consumer.description}
              </p>
              <div className="space-y-3 mb-6">
                {audienceCards.consumer.links.map((link) => (
                  <Link
                    key={link.label}
                    to={link.path}
                    className="flex items-center justify-between p-3 bg-white rounded-lg hover:shadow-md transition-all group"
                  >
                    <div>
                      <span className="font-medium text-brand-800">{link.label}</span>
                      <span className="text-gray-500 text-sm block">{link.description}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-brand-400 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ))}
              </div>
              <Link to={audienceCards.consumer.cta.path} className="btn-primary w-full">
                {audienceCards.consumer.cta.label}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            {/* B2B Card */}
            <div className="bg-gradient-to-br from-meat-50 to-cream-100 rounded-2xl p-8 border border-meat-200 hover:shadow-xl transition-all">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-meat-600 rounded-xl flex items-center justify-center">
                  <Building2 className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xl text-meat-800">{audienceCards.b2b.title}</h3>
                  <p className="text-meat-600">{audienceCards.b2b.subtitle}</p>
                </div>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {audienceCards.b2b.description}
              </p>
              <div className="space-y-3 mb-6">
                {audienceCards.b2b.links.map((link, idx) => (
                  <Link
                    key={idx}
                    to={link.path}
                    className="flex items-center justify-between p-3 bg-white rounded-lg hover:shadow-md transition-all group"
                  >
                    <div>
                      <span className="font-medium text-meat-800">{link.label}</span>
                      <span className="text-gray-500 text-sm block">{link.description}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-meat-400 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ))}
              </div>
              <Link to={audienceCards.b2b.cta.path} className="btn-accent w-full">
                {audienceCards.b2b.cta.label}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-brand-800 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="flex items-center gap-3 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 bg-brand-700 rounded-lg flex items-center justify-center shrink-0">
                  <feature.icon className="w-6 h-6 text-brand-300" />
                </div>
                <div className="hidden md:block">
                  <h3 className="font-semibold text-white">{feature.title}</h3>
                  <p className="text-brand-300 text-sm">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 md:py-32 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.pexels.com/photos/35358/colorful-colors-confetti-meat.jpg?auto=compress&cs=tinysrgb&w=600"
                  alt="Premium beef cuts"
                  className="rounded-2xl shadow-lg w-full h-48 md:h-64 object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://images.pexels.com/photos/265393/pexels-photo-265393.jpeg?auto=compress&cs=tinysrgb&w=600';
                  }}
                />
                <img
                  src="https://images.pexels.com/photos/35358/colorful-colors-confetti-meat.jpg?auto=compress&cs=tinysrgb&w=600"
                  alt="Cattle farming"
                  className="rounded-2xl shadow-lg w-full h-48 md:h-64 object-cover mt-8"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://images.pexels.com/photos/1832327/pexels-photo-1832327.jpeg?auto=compress&cs=tinysrgb&w=600';
                  }}
                />
                <img
                  src="https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Quality meat"
                  className="rounded-2xl shadow-lg w-full h-48 md:h-64 object-cover"
                />
                <img
                  src="https://images.pexels.com/photos/1601145/pexels-photo-1601145.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Abattoir facility"
                  className="rounded-2xl shadow-lg w-full h-48 md:h-64 object-cover mt-8"
                />
              </div>
            </div>

            <div className="animate-slide-in-right">
              <span className="text-brand-600 font-semibold tracking-wide uppercase text-sm">
                Established 2002
              </span>
              <h2 className="section-title mt-2 mb-6">
                Passionate About Quality Meat
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Koala Park was established in 2002 with the opening of our first abattoir
                just outside of Harare on Seke Road. We are comprised of passionate people—cattle
                men and women—with over two centuries of combined experience in livestock and
                meat processing.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                This passion was incorporated into the ethos of the abattoir right from the
                beginning and is still very much the foundation of our daily operating procedures.
                We have developed a strong household brand across Zimbabwe.
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                {[
                  'Veterinary Inspected',
                  'Humane Processing',
                  'Cold Chain Maintained',
                  'Quality Guaranteed',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-brand-700">
                    <CheckCircle className="w-5 h-5 text-forest-500" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <Link to="/about" className="btn-primary">
                Learn More About Us
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-brand-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-brand-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supply Chain Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-brand-600 font-semibold tracking-wide uppercase text-sm">
              Fully Integrated
            </span>
            <h2 className="section-title mt-2 mb-4">From Breeding to Retail</h2>
            <p className="section-subtitle">
              We control every step of the process, ensuring quality from farm to fork.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: 1, title: 'Breeding & Backgrounding', icon: Sprout, description: 'Carefully selected genetics and early development' },
              { step: 2, title: 'Feedlot Finishing', icon: Leaf, description: 'Nutritionally balanced feed for optimal growth' },
              { step: 3, title: 'Abattoir Processing', icon: Factory, description: 'Humane slaughter with strict quality control' },
              { step: 4, title: 'Retail & Wholesale', icon: Users, description: 'Fresh, quality meat to customers nationwide' },
            ].map((phase) => (
              <div key={phase.step} className="relative">
                <div className="bg-cream-50 rounded-xl p-6 text-center hover:shadow-lg transition-all h-full">
                  <div className="w-12 h-12 bg-brand-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg">
                    {phase.step}
                  </div>
                  <phase.icon className="w-8 h-8 text-brand-600 mx-auto mb-3" />
                  <h3 className="font-heading font-semibold text-brand-800 mb-2">{phase.title}</h3>
                  <p className="text-gray-600 text-sm">{phase.description}</p>
                </div>
                {phase.step < 4 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 text-brand-300">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beef Cuts Preview */}
      <section className="py-20 md:py-32 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-brand-600 font-semibold tracking-wide uppercase text-sm">
                Beef Cuts Guide
              </span>
              <h2 className="section-title mt-2 mb-6">
                Know Your Beef Cuts
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Ever wondered what part of the cow a certain cut comes from? Our comprehensive
                beef cuts guide breaks down the animal and explains where various cuts originate,
                helping you make informed choices for your cooking needs.
              </p>
              <ul className="grid grid-cols-2 gap-3 mb-8">
                {[
                  'Chuck & Brisket',
                  'Rib & Short Loin',
                  'Sirloin & Round',
                  'Flank & Shank',
                ].map((cut) => (
                  <li key={cut} className="flex items-center gap-2 text-gray-700">
                    <CheckCircle className="w-4 h-4 text-forest-500 shrink-0" />
                    <span>{cut}</span>
                  </li>
                ))}
              </ul>
              <Link to="/beef-cuts" className="btn-primary">
                View Beef Cuts Guide
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1152241/pexels-photo-1152241.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Beef cuts diagram"
                className="rounded-2xl shadow-xl w-full"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://images.pexels.com/photos/265393/pexels-photo-265393.jpeg?auto=compress&cs=tinysrgb&w=800';
                }}
              />
              <div className="absolute -bottom-6 -left-6 bg-brand-700 text-white p-6 rounded-xl shadow-lg max-w-xs hidden md:block">
                <h4 className="font-heading font-semibold mb-2">Premium Cuts</h4>
                <p className="text-brand-200 text-sm">From tenderloin to brisket, we offer the full range of quality beef cuts.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Quality meat"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-brand-900/85" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
            Ready to Experience Premium Quality?
          </h2>
          <p className="text-brand-200 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Visit our retail outlet or contact us for wholesale inquiries. Fresh,
            quality beef and pork at competitive prices.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:+263787154399" className="btn-primary">
              <Phone className="w-5 h-5" />
              Retail: +263 787 154 399
            </a>
            <a href="tel:+263772958452" className="btn-secondary border-white text-white hover:bg-white hover:text-brand-800">
              <Phone className="w-5 h-5" />
              Wholesale: +263 772 958 452
            </a>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 mt-8 text-brand-300 hover:text-white transition-colors"
          >
            <MapPin className="w-5 h-5" />
            <span>Get Directions to Our Location</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
