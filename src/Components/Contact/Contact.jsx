import React, { useState } from 'react';

const BMWContact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    interest: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: '',
        interest: ''
      });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      title: 'Customer Service',
      phone: '1-800-831-1117',
      hours: 'Mon-Fri: 9AM-9PM EST'
    },
    {
      title: 'Sales Inquiry',
      phone: '1-888-333-3111',
      hours: 'Mon-Sat: 8AM-8PM EST'
    },
    {
      title: 'Roadside Assistance',
      phone: '1-800-332-4269',
      hours: '24/7 Emergency Service'
    }
  ];
  

  return (
    <div className="bg-gray-900 text-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Contact <span className="text-blue-400">BMW</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Get in touch with BMW for sales, service, or any questions about our vehicles.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700">
            <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
            
            {isSubmitted ? (
              <div className="bg-green-900/20 border border-green-800/30 rounded-lg p-6 text-center">
                <div className="text-4xl mb-4">✓</div>
                <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                <p className="text-gray-300">We'll contact you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-300 mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500"
                    placeholder="Your name"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-300 mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500"
                      placeholder="(123) 456-7890"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Vehicle Interest</label>
                  <select
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500"
                  >
                    <option value="">Select a model</option>
                    <option value="electric">Electric Vehicles</option>
                    <option value="m">M Performance</option>
                    <option value="suv">SUVs</option>
                    <option value="sedan">Sedans</option>
                    <option value="convertible">Convertibles</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 resize-none"
                    placeholder="Your message..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-linear-to-r from-blue-600 to-blue-800 text-white font-bold rounded-lg hover:from-blue-700 hover:to-blue-900 transition"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Quick Contact */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold mb-6">Quick Contact</h2>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-10 h-10 bg-blue-900/30 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-blue-400 text-xl">📞</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-white">{info.title}</h3>
                      <p className="text-2xl font-bold text-blue-400 my-1">{info.phone}</p>
                      <p className="text-gray-400 text-sm">{info.hours}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Location Info */}
            <div className="bg-linear-to-br from-blue-900/20 to-gray-900/20 rounded-xl p-8 border border-gray-700">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-blue-900/30 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-blue-400 text-xl">📍</span>
                </div>
                <h3 className="text-xl font-bold">Find a Dealer</h3>
              </div>
              <p className="text-gray-300 mb-4">
                Visit one of our 350+ authorized BMW dealerships across all over the World.
              </p>
              <button className="w-full py-3 bg-transparent border-2 border-blue-500 text-blue-400 font-semibold rounded-lg hover:bg-blue-500/10 transition">
                Locate Nearest Dealer
              </button>
            </div>

            {/* Hours */}
            <div className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
              <h3 className="text-xl font-bold mb-4">General Hours</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-300">Monday - Friday</span>
                  <span className="text-white font-medium">9:00 AM - 9:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Saturday</span>
                  <span className="text-white font-medium">9:00 AM - 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Sunday</span>
                  <span className="text-white font-medium">11:00 AM - 6:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="bg-linear-to-r from-blue-900/20 to-gray-900/20 rounded-2xl p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Ready to experience BMW?</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Schedule a test drive or request more information about our models.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition">
                Schedule Test Drive
              </button>
              <button className="px-8 py-3 bg-gray-800 text-white font-bold rounded-lg hover:bg-gray-700 transition">
                Request Brochure
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BMWContact;