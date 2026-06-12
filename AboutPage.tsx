import { Link } from 'react-router-dom';
import {
  Award,
  Target,
  Heart,
  Leaf,
  CheckCircle,
  TrendingUp,
  Users,
  Globe,
  ArrowRight,
} from 'lucide-react';

const AboutPage = () => {
  const timeline = [
    {
      year: '2002',
      title: 'Founded',
      description: 'Koala Park Butchery & Abattoir was established with the opening of our first abattoir just outside Harare on Seke Road.',
    },
    {
      year: '2003',
      title: 'Feedlot Development',
      description: 'Began feeding animals and expanding our feedlot operations to ensure consistent quality.',
    },
    {
      year: '2009',
      title: 'Pork Section Opened',
      description: 'Due to cattle shortage, we opened our pork section to bridge the meat gap.',
    },
    {
      year: '2014',
      title: 'Pork Abattoir Expansion',
      description: 'Expanded our pork abattoir with license to slaughter 150 head per day.',
    },
    {
      year: 'Today',
      title: 'Industry Leader',
      description: 'Strong household brand across Zimbabwe with fully integrated operations.',
    },
  ];

  const values = [
    {
      icon: Award,
      title: 'Quality Assurance',
      description: 'Four-stage quality control process ensures every carcass meets our high standards before reaching customers.',
    },
    {
      icon: Heart,
      title: 'Humane Practices',
      description: 'We prioritize animal welfare with ethical handling and humane processing methods throughout our operations.',
    },
    {
      icon: Users,
      title: 'Community Support',
      description: 'Supporting marginalized farmers and producers with fair prices and genetic restocking programs.',
    },
    {
      icon: Globe,
      title: 'Sustainability',
      description: 'Long-term leases respected by government, ensuring sustainable operations for generations.',
    },
  ];

  const achievements = [
    'All production facilities owned in strategic areas',
    'Abattoir and retail operations fully integrated',
    'Feedlots and farms developed with long-term leases',
    'Strong market share in formal and informal markets',
    'Genetic restocking programs across all provinces',
    'Transport networks fully developed',
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-brand-800">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/1832327/pexels-photo-1832327.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Cattle farming"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-brand-700 text-white rounded-full text-sm font-medium mb-6">
              <Target className="w-4 h-4" />
              Our Story
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              About Koala Park
            </h1>
            <p className="text-xl text-brand-200 leading-relaxed">
              Passionate people, premium products. Since 2002, we've been committed
              to delivering quality meat while supporting Zimbabwe's farming community.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-brand-600 font-semibold tracking-wide uppercase text-sm">
                Our Vision
              </span>
              <h2 className="section-title mt-2 mb-6">
                Building a Better Industry
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our vision is that with the current land order, production modules have
                changed and exciting marketing initiatives have opened new opportunities
                to serve the small scale productive sector. This under-funded sector will
                benefit from new technologies and better production methods.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                With the current National Herd at 4.5 million cattle—the same as when CSC
                were exporting in 2000—it proves that cattle numbers are still healthy
                nearly two decades later.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Koala Park's vision is to reform this industry as our social responsibility
                to marginalized farmers in the agricultural and livestock sectors.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 border border-brand-100">
              <h3 className="font-heading font-bold text-2xl text-brand-800 mb-6">
                What We've Achieved
              </h3>
              <ul className="space-y-4">
                {achievements.map((achievement) => (
                  <li key={achievement} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-forest-500 shrink-0 mt-0.5" />
                    <span className="text-gray-700">{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-brand-600 font-semibold tracking-wide uppercase text-sm">
              Our Journey
            </span>
            <h2 className="section-title mt-2">History & Milestones</h2>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-brand-200 hidden md:block" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div
                  key={item.year}
                  className={`flex flex-col md:flex-row items-center gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="bg-white rounded-xl shadow-lg p-6 border border-brand-100">
                      <span className="inline-block px-3 py-1 bg-brand-100 text-brand-700 rounded-full text-sm font-semibold mb-2">
                        {item.year}
                      </span>
                      <h3 className="font-heading font-bold text-xl text-brand-800 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>

                  <div className="w-4 h-4 bg-brand-600 rounded-full border-4 border-brand-100 z-10 shrink-0 hidden md:block" />

                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-brand-600 font-semibold tracking-wide uppercase text-sm">
              What Drives Us
            </span>
            <h2 className="section-title mt-2 mb-4">Our Core Values</h2>
            <p className="section-subtitle">
              The principles that guide every decision we make and every product we deliver.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-brand-100 rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="w-7 h-7 text-brand-700" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-brand-800 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Control */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-brand-600 font-semibold tracking-wide uppercase text-sm">
                Quality Assurance
              </span>
              <h2 className="section-title mt-2 mb-6">
                Four-Stage Quality Control
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Quality control occurs in four stages throughout our process, ensuring
                every product meets the highest standards before reaching our customers.
              </p>

              <div className="space-y-6">
                {[
                  {
                    step: '1',
                    title: 'Live Arrival Inspection',
                    description: 'As live cattle are brought in, any irregularities visible are closely monitored further along the process.',
                  },
                  {
                    step: '2',
                    title: 'Processing Inspection',
                    description: 'Once the animal has been humanely slaughtered, the cleaning and processing begins. Irregularities are detected and health procedures adhered to.',
                  },
                  {
                    step: '3',
                    title: 'Grading Process',
                    description: 'During the grading process, carcasses are further examined by government registered inspectors.',
                  },
                  {
                    step: '4',
                    title: 'Final Verification',
                    description: 'Before any carcass leaves the abattoir it is examined a final time to ensure the grade is accurate and quality can be assured.',
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="w-10 h-10 bg-brand-700 rounded-full flex items-center justify-center text-white font-bold shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-semibold text-brand-800 mb-1">{item.title}</h4>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.pexels.com/photos/35358/colorful-colors-confetti-meat.jpg?auto=compress&cs=tinysrgb&w=800"
                alt="Quality beef"
                className="rounded-2xl shadow-xl w-full"
              />
              <div className="absolute -bottom-6 -right-6 bg-forest-600 text-white p-6 rounded-xl shadow-lg max-w-xs hidden md:block">
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="w-5 h-5" />
                  <span className="font-semibold">Consistent Quality</span>
                </div>
                <p className="text-forest-100 text-sm">Average dressing percentage of 54% for supers in our feedlot.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Responsibility */}
      <section className="py-20 bg-brand-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Leaf className="w-12 h-12 text-brand-400 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
              Social Responsibility
            </h2>
            <p className="text-brand-200 text-lg leading-relaxed mb-8">
              We aim to pay our producers 10% more than the slaughter price for low-grade
              cattle. We believe in building lasting relationships with our suppliers and
              customers, ensuring both ends of the market benefit from our operations.
            </p>
            <p className="text-brand-300 leading-relaxed">
              Despite our achievements, there are still areas we continue to improve.
              Currently our total capacity utilization for our infrastructure is at 50%,
              and we're working to increase efficiency for the benefit of both producers
              and consumers.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-brand-800 mb-4">
              Ready to Work With Us?
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Whether you're a producer looking to sell cattle or a customer seeking
              quality meat products, we're here to help.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/products" className="btn-primary">
                View Products
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/contact" className="btn-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
