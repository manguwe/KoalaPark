import { Link } from 'react-router-dom';
import {
  ShoppingCart,
  Building2,
  Factory,
  Truck,
  MapPin,
  Phone,
  Mail,
  CheckCircle,
  Clock,
  Thermometer,
  Award,
  ArrowRight,
} from 'lucide-react';

const ProductsPage = () => {
  const retailProducts = [
    {
      name: 'Premium Beef Cuts',
      description: 'From tenderloin to brisket, fresh cuts for every cooking need.',
      popular: ['Steaks', 'Roasts', 'Stewing Beef', 'Mince'],
    },
    {
      name: 'Pork Products',
      description: 'Fresh pork processed at our state-of-the-art abattoir.',
      popular: ['Pork Chops', 'Ribs', 'Sausages', 'Bacon'],
    },
    {
      name: 'Offal & Specialty',
      description: 'Traditional favorites packed with nutrition and flavor.',
      popular: ['Liver', 'Kidneys', 'Tripe', 'Oxtail'],
    },
  ];

  const wholesaleBenefits = [
    'Custom cuts tailored to your needs',
    'Competitive bulk pricing',
    'Consistent quality and supply',
    'Cold chain guaranteed',
    'Flexible delivery options',
    'Dedicated account management',
  ];

  const locations = [
    {
      name: 'Harare',
      type: 'Abattoir & Retail',
      address: 'Fort Concrete Premises, Seke Road, Waterfalls',
      phone: '+263 787 154 399',
      hours: 'Mon-Fri 8am-4:30pm, Wed 8am-3pm, Sat 8am-1pm',
    },
    {
      name: 'Chiredzi',
      type: 'Abattoir & Buying Station',
      address: 'Chiredzi, Masvingo Province',
      phone: 'Contact for details',
      hours: 'Mon-Fri 8am-4:30pm',
    },
  ];

  const buyingStations = [
    { name: 'Harare', province: 'Harare' },
    { name: 'Chiredzi', province: 'Masvingo' },
    { name: 'Rusape', province: 'Manicaland' },
    { name: 'Masvingo', province: 'Masvingo' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-brand-800">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/1601145/pexels-photo-1601145.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Meat products"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-brand-700 text-white rounded-full text-sm font-medium mb-6">
              <ShoppingCart className="w-4 h-4" />
              Products & Services
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              From Our Farm to Your Table
            </h1>
            <p className="text-xl text-brand-200 leading-relaxed">
              Premium beef and pork products for retail customers and wholesale partners.
              Quality guaranteed at every step.
            </p>
          </div>
        </div>
      </section>

      {/* Retail Section */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center">
                  <ShoppingCart className="w-6 h-6 text-brand-700" />
                </div>
                <span className="text-brand-600 font-semibold tracking-wide uppercase text-sm">
                  For Families
                </span>
              </div>
              <h2 className="section-title mb-6">Retail Butchery</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Visit our retail outlet on Seke Road for fresh, premium cuts of beef and
                pork. Our experienced butchers are ready to help you select the perfect
                cuts for your family meals.
              </p>

              <div className="bg-white rounded-xl p-6 shadow-lg mb-8">
                <h4 className="font-heading font-semibold text-lg text-brand-800 mb-4">
                  Our Retail Products
                </h4>
                <div className="space-y-6">
                  {retailProducts.map((product) => (
                    <div key={product.name}>
                      <h5 className="font-semibold text-brand-700 mb-2">{product.name}</h5>
                      <p className="text-gray-600 text-sm mb-2">{product.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {product.popular.map((item) => (
                          <span
                            key={item}
                            className="px-3 py-1 bg-brand-50 text-brand-600 rounded-full text-sm"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-forest-50 rounded-lg">
                <Clock className="w-6 h-6 text-forest-600 shrink-0" />
                <div>
                  <p className="font-semibold text-forest-800">Trading Hours</p>
                  <p className="text-forest-700 text-sm">
                    Mon-Fri: 8am-4:30pm | Wed: 8am-3pm | Sat: 8am-1pm | Sun: Closed
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <img
                src="https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Retail butchery"
                className="rounded-2xl shadow-xl w-full h-64 object-cover"
              />
              <div className="bg-brand-800 rounded-xl p-6 text-white">
                <h4 className="font-heading font-semibold text-xl mb-4">
                  Visit Our Retail Outlet
                </h4>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Fort Concrete Premises</p>
                      <p className="text-brand-300 text-sm">Seke Road, Waterfalls, Harare</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-brand-400 shrink-0" />
                    <a href="tel:+263787154399" className="hover:text-brand-300 transition-colors">
                      +263 787 154 399
                    </a>
                  </div>
                </div>
                <a
                  href="https://maps.app.goo.gl/6HZvJT1uFTfkv2wj8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary border-brand-400 text-white hover:bg-brand-400 mt-6 w-full"
                >
                  <MapPin className="w-5 h-5" />
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wholesale Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="order-2 lg:order-1 space-y-6">
              <img
                src="https://images.pexels.com/photos/35358/colorful-colors-confetti-meat.jpg?auto=compress&cs=tinysrgb&w=800"
                alt="Wholesale beef"
                className="rounded-2xl shadow-xl w-full h-64 object-cover"
              />
              <div className="bg-meat-600 rounded-xl p-6 text-white">
                <h4 className="font-heading font-semibold text-xl mb-4">
                  Wholesale Enquiries
                </h4>
                <p className="text-meat-100 mb-4">
                  Contact our wholesale team for custom cuts, bulk orders, and competitive pricing.
                </p>
                <div className="flex items-center gap-3 mb-4">
                  <Phone className="w-5 h-5 text-meat-200 shrink-0" />
                  <a href="tel:+263772958452" className="text-xl font-semibold hover:text-meat-200 transition-colors">
                    +263 772 958 452
                  </a>
                </div>
                <a
                  href="mailto:info@koalapark.co.zw"
                  className="flex items-center gap-2 text-meat-200 hover:text-white transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  <span>info@koalapark.co.zw</span>
                </a>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-meat-100 rounded-xl flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-meat-700" />
                </div>
                <span className="text-meat-600 font-semibold tracking-wide uppercase text-sm">
                  For Business
                </span>
              </div>
              <h2 className="section-title mb-6">Wholesale Distribution</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We supply restaurants, hotels, supermarkets, and caterers with premium
                beef and pork products. Custom cuts, bulk orders, and competitive pricing
                tailored to your business needs.
              </p>

              <div className="bg-gray-50 rounded-xl p-6 mb-8">
                <h4 className="font-heading font-semibold text-lg text-brand-800 mb-4">
                  Why Partner With Us
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {wholesaleBenefits.map((benefit) => (
                    <div key={benefit} className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-forest-500 shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-brand-100 text-brand-700 rounded-lg">
                  <Thermometer className="w-5 h-5" />
                  <span className="font-medium">Cold Chain Maintained</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-brand-100 text-brand-700 rounded-lg">
                  <Award className="w-5 h-5" />
                  <span className="font-medium">Veterinary Inspected</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Abattoir Operations */}
      <section className="py-20 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center">
                <Factory className="w-6 h-6 text-brand-700" />
              </div>
            </div>
            <span className="text-brand-600 font-semibold tracking-wide uppercase text-sm">
              Our Facilities
            </span>
            <h2 className="section-title mt-2 mb-4">Abattoir Operations</h2>
            <p className="section-subtitle">
              Two modern abattoirs operating in Harare and Chiredzi, developed with both
              cattle producers and customers in mind.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {locations.map((location) => (
              <div key={location.name} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="h-48 bg-brand-700 relative">
                  <img
                    src="https://images.pexels.com/photos/1601145/pexels-photo-1601145.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt={location.name}
                    className="w-full h-full object-cover opacity-50"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <h3 className="text-3xl font-heading font-bold">{location.name}</h3>
                      <p className="text-brand-200">{location.type}</p>
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                    <span className="text-gray-700">{location.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-brand-600 shrink-0" />
                    <span className="text-gray-700">{location.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-brand-600 shrink-0" />
                    <span className="text-gray-700">{location.hours}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feedlot Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-brand-600 font-semibold tracking-wide uppercase text-sm">
                Our Operations
              </span>
              <h2 className="section-title mt-2 mb-6">Feedlot Facilities</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Koala Park began feeding animals in 2003, expanding until 2006 to develop
                our feedlot. We are constantly improving our facilities to benefit the
                animals while maintaining the highest degree of animal well-being.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-brand-50 rounded-xl p-4 text-center">
                  <div className="text-3xl font-heading font-bold text-brand-800 mb-1">10,000</div>
                  <p className="text-brand-600 text-sm">Backgrounding Capacity</p>
                </div>
                <div className="bg-brand-50 rounded-xl p-4 text-center">
                  <div className="text-3xl font-heading font-bold text-brand-800 mb-1">6,500</div>
                  <p className="text-brand-600 text-sm">Feedlot Capacity</p>
                </div>
                <div className="bg-brand-50 rounded-xl p-4 text-center">
                  <div className="text-3xl font-heading font-bold text-brand-800 mb-1">54%</div>
                  <p className="text-brand-600 text-sm">Dressing Percentage</p>
                </div>
                <div className="bg-brand-50 rounded-xl p-4 text-center">
                  <div className="text-3xl font-heading font-bold text-brand-800 mb-1">200</div>
                  <p className="text-brand-600 text-sm">Days to Slaughter</p>
                </div>
              </div>

              <p className="text-gray-600 leading-relaxed">
                Our carefully monitored system provides two distinct stages, allowing us
                to better match variations in market demands throughout the year.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/1832327/pexels-photo-1832327.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Feedlot"
                className="rounded-xl shadow-lg h-48 w-full object-cover"
              />
              <img
                src="https://images.pexels.com/photos/35358/colorful-colors-confetti-meat.jpg?auto=compress&cs=tinysrgb&w=600"
                alt="Cattle"
                className="rounded-xl shadow-lg h-48 w-full object-cover mt-8"
              />
              <img
                src="https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Beef processing"
                className="rounded-xl shadow-lg h-48 w-full object-cover"
              />
              <img
                src="https://images.pexels.com/photos/265393/pexels-photo-265393.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Quality meat"
                className="rounded-xl shadow-lg h-48 w-full object-cover mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Buying Stations */}
      <section className="py-20 bg-brand-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-brand-700 rounded-xl flex items-center justify-center">
                  <Truck className="w-6 h-6 text-brand-300" />
                </div>
                <span className="text-brand-300 font-semibold tracking-wide uppercase text-sm">
                  For Producers
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
                Cattle Buying Stations
              </h2>
              <p className="text-brand-200 mb-6 leading-relaxed">
                At Koala Park Butchery and Abattoir, we strive to provide our producers
                with the best price for their cattle. Our buying stations bring competitive
                prices directly to producers.
              </p>
              <p className="text-brand-300 mb-8 leading-relaxed">
                We buy all types of cattle: cull cows, feed steers, weaners, and bulls.
                All cattle are weighed on government sized scales with the producer present,
                ensuring a transparent and fair service.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {buyingStations.map((station) => (
                  <div
                    key={station.name}
                    className="bg-brand-700/50 rounded-lg p-4 flex items-center gap-3"
                  >
                    <MapPin className="w-5 h-5 text-brand-400" />
                    <div>
                      <p className="font-semibold text-white">{station.name}</p>
                      <p className="text-brand-300 text-sm">{station.province}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/contact" className="btn-primary">
                Contact for Pricing
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <div>
              <img
                src="https://images.pexels.com/photos/1832327/pexels-photo-1832327.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Cattle buying"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pork Section */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img
                src="https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Pork products"
                className="rounded-2xl shadow-xl w-full"
              />
            </div>

            <div className="order-1 lg:order-2">
              <span className="text-brand-600 font-semibold tracking-wide uppercase text-sm">
                Since 2009
              </span>
              <h2 className="section-title mt-2 mb-6">Pork Processing</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Due to a cattle shortage country-wide in 2009, we opened our pork section
                to bridge the meat gap. What started as a small operation has grown
                significantly over the years.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-white rounded-xl p-4 shadow-md text-center">
                  <div className="text-3xl font-heading font-bold text-brand-800 mb-1">150</div>
                  <p className="text-brand-600 text-sm">Head Per Day Capacity</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-md text-center">
                  <div className="text-3xl font-heading font-bold text-brand-800 mb-1">120</div>
                  <p className="text-brand-600 text-sm">Blast Freezer Capacity</p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <h4 className="font-heading font-semibold text-brand-800 mb-3">
                  Humane Processing
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  We take great care in ensuring our pigs are well looked after. We use
                  electric currents to stun, followed by immediate bleeding—the most humane
                  method that guarantees meat quality of the highest standard.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Koala Feeds */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-r from-brand-700 to-brand-800 rounded-2xl p-8 md:p-12 text-white">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">
                  Koala Feeds
                </h2>
                <p className="text-brand-200 leading-relaxed">
                  We produce our own high-quality feed for our feedlot operations,
                  ensuring consistent nutrition and growth rates for our cattle.
                  This vertical integration allows us to maintain quality at every
                  step of the process.
                </p>
              </div>
              <div className="flex justify-center md:justify-end">
                <Link to="/contact" className="btn-secondary border-white text-white hover:bg-white hover:text-brand-800">
                  Learn More
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
