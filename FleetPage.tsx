import { Link } from 'react-router-dom';
import {
  Truck,
  Thermometer,
  MapPin,
  Shield,
  Zap,
  Navigation,
  Package,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';

const FleetPage = () => {
  const fleetStats = [
    { value: '40', label: 'Trucks', description: 'Heavy-duty transport & refrigerated units' },
    { value: '17', label: 'Pick-up Trucks', description: 'Rapid local delivery vehicles' },
    { value: '14', label: 'Tractors', description: 'Livestock and feedlot operations' },
    { value: '35+', label: 'Towns Served', description: 'Nationwide delivery coverage' },
  ];

  const coldChainFeatures = [
    {
      icon: Thermometer,
      title: 'Refrigerated Transport',
      description: 'All meat transport vehicles are equipped with refrigeration units maintaining the required cold chain temperature throughout delivery.',
    },
    {
      icon: Navigation,
      title: 'Live GPS Tracking',
      description: 'Every vehicle has been fitted with a live tracker, allowing us to pinpoint any vehicle within a few meters of its position at any time.',
    },
    {
      icon: Shield,
      title: 'Cold Chain Integrity',
      description: 'Our abattoirs maintain consistently chilled carcasses at an average temperature of -4°C, from processing through to dispatch.',
    },
    {
      icon: Zap,
      title: 'Emergency Backup',
      description: 'Emergency back-up generators on-site ensure cold chain continuity in the event of power outages.',
    },
  ];

  const deliveryTowns = [
    'Harare', 'Chiredzi', 'Rusape', 'Masvingo', 'Bulawayo',
    'Mutare', 'Gweru', 'Kwekwe', 'Kadoma', 'Chinhoyi',
    'Bindura', 'Zvishavane', 'Chipinge', 'Beitbridge', 'Victoria Falls',
  ];

  const vehicleCapabilities = [
    {
      type: 'Largest Truck & Trailer',
      capacity: '80 head of cattle',
      detail: 'Over two floors of trailer space',
      icon: '🚛',
    },
    {
      type: 'Average Trailer',
      capacity: '~25 head of cattle',
      detail: 'Standard livestock transport',
      icon: '🚚',
    },
    {
      type: 'Refrigerated Van',
      capacity: 'Processed carcasses',
      detail: 'Cold-chain maintained',
      icon: '❄️',
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-brand-900">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1797428/pexels-photo-1797428.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Transport fleet"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-brand-700/60 backdrop-blur-sm text-white rounded-full text-sm font-medium mb-6">
              <Truck className="w-4 h-4" />
              Logistics & Cold Chain
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Our Fleet
            </h1>
            <p className="text-xl text-brand-200 leading-relaxed max-w-xl">
              A fully equipped transport network covering 35+ towns across Zimbabwe,
              with GPS-tracked refrigerated vehicles ensuring your meat arrives fresh
              every time.
            </p>
          </div>
        </div>
      </section>

      {/* Fleet Stats */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {fleetStats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl md:text-5xl font-heading font-bold text-brand-800 mb-1">
                  {stat.value}
                </div>
                <div className="font-semibold text-brand-700 mb-1">{stat.label}</div>
                <div className="text-gray-500 text-sm">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-brand-600 font-semibold tracking-wide uppercase text-sm">
                Our Capability
              </span>
              <h2 className="section-title mt-2 mb-6">
                Built for Scale & Reliability
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our transport fleet services over 35 towns, which requires vehicles capable
                of managing orders of all sizes. Our refrigerated vans and trailers keep our
                meat as fresh as possible, ensuring orders reach our customers at the highest quality.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                With 40 trucks, 17 pick-up trucks, and 14 tractors each fulfilling an integral
                role in our day-to-day operations, we have the capacity and flexibility to
                accommodate any delivery requirement—large or small.
              </p>

              <div className="space-y-3">
                {vehicleCapabilities.map((v) => (
                  <div key={v.type} className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                    <span className="text-2xl">{v.icon}</span>
                    <div>
                      <p className="font-semibold text-brand-800">{v.type}</p>
                      <p className="text-brand-600 font-medium">{v.capacity}</p>
                      <p className="text-gray-500 text-sm">{v.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.pexels.com/photos/1797428/pexels-photo-1797428.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Fleet truck"
                  className="rounded-xl shadow-lg h-48 w-full object-cover"
                />
                <img
                  src="https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Refrigerated transport"
                  className="rounded-xl shadow-lg h-48 w-full object-cover mt-6"
                />
              </div>
              {/* GPS Tracking Feature Callout */}
              <div className="bg-brand-800 rounded-xl p-6 text-white">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-600 rounded-lg flex items-center justify-center shrink-0">
                    <Navigation className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg mb-2">Live Vehicle Tracking</h3>
                    <p className="text-brand-200 text-sm leading-relaxed">
                      Every vehicle in our fleet is fitted with an EzyTrack live GPS system.
                      We can pinpoint any vehicle within a few meters of its position at any
                      time—so you always know where your order is.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-brand-600 font-semibold tracking-wide uppercase text-sm">
              See Us In Action
            </span>
            <h2 className="section-title mt-2 mb-4">Fleet Operations</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              See how our logistics network operates across Zimbabwe, from feedlot
              to final delivery.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Facebook Video Embed 1 */}
            <div className="rounded-2xl overflow-hidden shadow-xl bg-gray-900">
              <div className="relative aspect-video bg-brand-900">
                {/* Video container with fallback */}
                <iframe
                  src="https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2FKoalaParkButcheryandAbattoir%2Fvideos%2F1598826477513736&show_text=0&mute=0"
                  className="w-full h-full"
                  style={{ border: 'none', overflow: 'hidden' }}
                  scrolling="no"
                  frameBorder="0"
                  allowFullScreen
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  title="Koala Park Operations Video"
                />
                {/* Fallback overlay for blocked iframes */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-brand-900/90 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4">
                    <Truck className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-white font-medium">Fleet Operations</p>
                  <a
                    href="https://www.facebook.com/KoalaParkButcheryandAbattoir/videos/1598826477513736"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 text-brand-300 text-sm underline pointer-events-auto"
                  >
                    Watch on Facebook
                  </a>
                </div>
              </div>
              <div className="p-4 bg-brand-900">
                <p className="text-white font-medium">Koala Park Fleet & Operations</p>
                <p className="text-brand-400 text-sm">Transport logistics across Zimbabwe</p>
              </div>
            </div>

            {/* Facebook Video Embed 2 */}
            <div className="rounded-2xl overflow-hidden shadow-xl bg-gray-900">
              <div className="relative aspect-video bg-brand-900">
                <iframe
                  src="https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2FKoalaParkButcheryandAbattoir%2Fvideos%2F1198604655549460&show_text=0&mute=0"
                  className="w-full h-full"
                  style={{ border: 'none', overflow: 'hidden' }}
                  scrolling="no"
                  frameBorder="0"
                  allowFullScreen
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  title="Koala Park Backgrounding Video"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-brand-900/90 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4">
                    <Package className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-white font-medium">Backgrounding Process</p>
                  <a
                    href="https://www.facebook.com/KoalaParkButcheryandAbattoir/videos/1198604655549460"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 text-brand-300 text-sm underline pointer-events-auto"
                  >
                    Watch on Facebook
                  </a>
                </div>
              </div>
              <div className="p-4 bg-brand-900">
                <p className="text-white font-medium">Feedlot Backgrounding</p>
                <p className="text-brand-400 text-sm">Before cattle enter the feedlot</p>
              </div>
            </div>
          </div>

          {/* Note about embedded videos */}
          <p className="text-center text-gray-400 text-sm mt-6">
            Videos may require Facebook login to play.{' '}
            <a
              href="https://www.facebook.com/KoalaParkButcheryandAbattoir"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-600 hover:underline"
            >
              Visit our Facebook page
            </a>{' '}
            for the full library.
          </p>
        </div>
      </section>

      {/* Cold Chain Section */}
      <section className="py-20 bg-brand-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-brand-300 font-semibold tracking-wide uppercase text-sm">
              Food Safety
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mt-2 mb-4">
              Cold Chain Guarantee
            </h2>
            <p className="text-brand-200 max-w-2xl mx-auto">
              From slaughter to delivery, we maintain rigorous temperature control
              at every step to ensure the freshness and safety of your meat.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coldChainFeatures.map((feature) => (
              <div
                key={feature.title}
                className="bg-brand-700/50 rounded-xl p-6 hover:bg-brand-700 transition-colors"
              >
                <div className="w-12 h-12 bg-brand-600 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-brand-200" />
                </div>
                <h3 className="font-heading font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-brand-300 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Temperature strip */}
          <div className="mt-12 bg-brand-700/40 rounded-xl p-6 flex flex-col md:flex-row items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-blue-500/20 border-2 border-blue-400/30 rounded-full flex items-center justify-center">
                <Thermometer className="w-8 h-8 text-blue-300" />
              </div>
              <div>
                <p className="text-2xl font-heading font-bold text-white">-4°C</p>
                <p className="text-brand-300 text-sm">Average carcass temperature at dispatch</p>
              </div>
            </div>
            <div className="hidden md:block w-px h-12 bg-brand-600" />
            <p className="text-brand-200 text-sm leading-relaxed flex-1">
              Our abattoirs have refrigeration technicians on site as well as emergency
              back-up generators. This enables us to maintain consistently chilled carcasses
              from processing to the moment they leave our facility.
            </p>
          </div>
        </div>
      </section>

      {/* Delivery Coverage */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-brand-600 font-semibold tracking-wide uppercase text-sm">
                Nationwide Reach
              </span>
              <h2 className="section-title mt-2 mb-6">Delivery Coverage</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our fleet services over 35 towns across Zimbabwe, ensuring that premium
                Koala Park beef and pork is available wherever you are. We are continuously
                expanding our delivery network.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  'Scheduled and on-demand deliveries',
                  'Refrigerated transport for all processed meat',
                  'Live-stock transport with purpose-built trailers',
                  'Real-time tracking for every delivery',
                  'Experienced drivers trained in cold-chain protocols',
                ].map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-forest-500 shrink-0" />
                    <span className="text-gray-700">{point}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact" className="btn-primary">
                Enquire About Delivery
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-xl text-brand-800 mb-4">
                Towns We Serve
              </h3>
              <div className="flex flex-wrap gap-2">
                {deliveryTowns.map((town) => (
                  <div
                    key={town}
                    className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg shadow-sm border border-brand-100"
                  >
                    <MapPin className="w-3.5 h-3.5 text-brand-500" />
                    <span className="text-gray-700 text-sm">{town}</span>
                  </div>
                ))}
                <div className="flex items-center gap-2 px-3 py-2 bg-brand-50 rounded-lg border border-brand-200">
                  <span className="text-brand-700 text-sm font-medium">+ 20 more towns</span>
                </div>
              </div>
              <p className="text-gray-500 text-sm mt-4">
                Contact us to confirm delivery availability in your area.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FleetPage;
