import { useState, FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  Building2,
  Truck,
  MessageSquare,
} from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['Fort Concrete Premises', 'Seke Road, Waterfalls', 'Harare, Zimbabwe'],
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['Retail: +263 787 154 399', 'Wholesale: +263 772 958 452', 'Admin: 08677 009808'],
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['info@koalapark.co.zw', 'We respond within 24 hours'],
    },
    {
      icon: Clock,
      title: 'Trading Hours',
      details: ['Mon-Tue, Thu-Fri: 8am - 4:30pm', 'Wed: 8am - 3:00pm', 'Sat: 8am - 1pm', 'Sun: Closed'],
    },
  ];

  const departments = [
    {
      icon: Building2,
      name: 'Wholesale Enquiries',
      phone: '+263 772 958 452',
      description: 'Bulk orders, custom cuts, and business partnerships',
    },
    {
      icon: Truck,
      name: 'Retail Orders',
      phone: '+263 787 154 399',
      description: 'Fresh cuts and retail purchases',
    },
    {
      icon: MessageSquare,
      name: 'General Enquiries',
      phone: 'info@koalapark.co.zw',
      description: 'Questions, feedback, and information',
    },
  ];

  const locations = [
    {
      name: 'Harare - Main Office',
      address: 'Fort Concrete Premises, Seke Road, Waterfalls',
      mapUrl: 'https://maps.app.goo.gl/6HZvJT1uFTfkv2wj8',
      coords: { lat: -17.8647, lng: 31.0691 },
    },
    {
      name: 'Chiredzi',
      address: 'Chiredzi, Masvingo Province',
      mapUrl: '#',
      coords: { lat: -21.0333, lng: 31.6667 },
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-brand-800">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/265393/pexels-photo-265393.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Premium beef"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-brand-700 text-white rounded-full text-sm font-medium mb-6">
              <MessageSquare className="w-4 h-4" />
              Get in Touch
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-brand-200 leading-relaxed">
              We'd love to hear from you. Whether you're a producer looking to sell cattle
              or a customer seeking quality meat, we're here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {contactInfo.map((info) => (
              <div
                key={info.title}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center mb-4">
                  <info.icon className="w-6 h-6 text-brand-700" />
                </div>
                <h3 className="font-heading font-semibold text-brand-800 mb-2">
                  {info.title}
                </h3>
                <div className="space-y-1">
                  {info.details.map((detail, index) => (
                    <p key={index} className="text-gray-600 text-sm">
                      {detail}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="section-title mb-4">Send Us a Message</h2>
              <p className="text-gray-600 mb-8">
                Have a question or want to place an order? Fill out the form below
                and we'll get back to you within 24 hours.
              </p>

              {isSubmitted ? (
                <div className="bg-forest-50 rounded-xl p-8 text-center">
                  <CheckCircle className="w-16 h-16 text-forest-500 mx-auto mb-4" />
                  <h3 className="font-heading font-bold text-xl text-forest-800 mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-forest-600">
                    Thank you for contacting us. We'll respond shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-colors"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-colors"
                        placeholder="+263 XX XXX XXXX"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                      Subject *
                    </label>
                    <select
                      id="subject"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-colors"
                    >
                      <option value="">Select a subject</option>
                      <option value="retail">Retail Order</option>
                      <option value="wholesale">Wholesale Enquiry</option>
                      <option value="cattle">Cattle Sales</option>
                      <option value="general">General Question</option>
                      <option value="feedback">Feedback</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-colors resize-none"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Contact Departments */}
            <div>
              <h2 className="section-title mb-4">Direct Contacts</h2>
              <p className="text-gray-600 mb-8">
                Need immediate assistance? Contact the right department directly.
              </p>

              <div className="space-y-4">
                {departments.map((dept) => (
                  <div
                    key={dept.name}
                    className="bg-cream-50 rounded-xl p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-brand-700 rounded-xl flex items-center justify-center shrink-0">
                        <dept.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-heading font-semibold text-brand-800 mb-1">
                          {dept.name}
                        </h3>
                        <p className="text-gray-600 text-sm mb-2">{dept.description}</p>
                        <a
                          href={dept.phone.includes('+') ? `tel:${dept.phone}` : `mailto:${dept.phone}`}
                          className="text-brand-700 font-semibold hover:text-brand-800 transition-colors"
                        >
                          {dept.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Links */}
              <div className="mt-8 bg-brand-700 rounded-xl p-6 text-white">
                <h3 className="font-heading font-semibold text-xl mb-4">
                  Quick Actions
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <a
                    href="tel:+263787154399"
                    className="bg-brand-600/50 hover:bg-brand-600 rounded-lg p-4 transition-colors flex items-center gap-3"
                  >
                    <Phone className="w-5 h-5" />
                    <span className="font-medium">Call Now</span>
                  </a>
                  <a
                    href="https://maps.app.goo.gl/6HZvJT1uFTfkv2wj8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-brand-600/50 hover:bg-brand-600 rounded-lg p-4 transition-colors flex items-center gap-3"
                  >
                    <MapPin className="w-5 h-5" />
                    <span className="font-medium">Get Directions</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Map Section */}
      <section className="py-20 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-brand-600 font-semibold tracking-wide uppercase text-sm">
              Find Us
            </span>
            <h2 className="section-title mt-2 mb-4">Our Locations</h2>
            <p className="section-subtitle">
              We operate abattoirs and buying stations across Zimbabwe to serve
              producers and customers nationwide.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Locations List */}
            <div className="lg:col-span-1 space-y-4">
              {locations.map((location) => (
                <div
                  key={location.name}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 bg-brand-100 rounded-lg flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-brand-700" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-brand-800">
                        {location.name}
                      </h3>
                      <p className="text-gray-600 text-sm">{location.address}</p>
                    </div>
                  </div>
                  {location.mapUrl !== '#' && (
                    <a
                      href={location.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary w-full text-sm"
                    >
                      <MapPin className="w-4 h-4" />
                      Open in Maps
                    </a>
                  )}
                </div>
              ))}

              {/* Additional Buying Stations */}
              <div className="bg-brand-50 rounded-xl p-6">
                <h3 className="font-heading font-semibold text-brand-800 mb-4">
                  Buying Stations
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {['Harare', 'Chiredzi', 'Rusape', 'Masvingo'].map((station) => (
                    <div
                      key={station}
                      className="flex items-center gap-2 text-brand-700"
                    >
                      <div className="w-2 h-2 bg-brand-500 rounded-full" />
                      <span className="text-sm">{station}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden h-full min-h-[400px]">
                {/* Embedded Map */}
                <div className="relative w-full h-full min-h-[400px]">
                  <iframe
                    title="Koala Park Butchery Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3778.3930347196426!2d31.06707!3d-17.8647!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDUxJzUzLjAiUyAzMcKwMDQnMDEuNCJF!5e0!3m2!1sen!2szw!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: '400px' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="grayscale-[30%] hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trading Hours */}
      <section className="py-16 bg-brand-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <Clock className="w-10 h-10 text-brand-400 mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2">
              Trading Hours
            </h2>
            <p className="text-brand-300">
              We're open six days a week to serve you
            </p>
          </div>

          <div className="max-w-lg mx-auto">
            <div className="grid grid-cols-7 gap-2 text-center">
              {[
                { day: 'Mon', hours: '8am-4:30pm', open: true },
                { day: 'Tue', hours: '8am-4:30pm', open: true },
                { day: 'Wed', hours: '8am-3pm', open: true },
                { day: 'Thu', hours: '8am-4:30pm', open: true },
                { day: 'Fri', hours: '8am-4:30pm', open: true },
                { day: 'Sat', hours: '8am-1pm', open: true },
                { day: 'Sun', hours: 'Closed', open: false },
              ].map((schedule) => (
                <div
                  key={schedule.day}
                  className={`p-3 rounded-lg ${
                    schedule.open ? 'bg-brand-700' : 'bg-brand-900'
                  }`}
                >
                  <div className="text-white font-semibold text-sm">{schedule.day}</div>
                  <div
                    className={`text-xs mt-1 ${
                      schedule.open ? 'text-brand-300' : 'text-brand-500'
                    }`}
                  >
                    {schedule.hours}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
