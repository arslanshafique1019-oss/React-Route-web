import React, { useState } from 'react';
import bg from '../../Images/bg.jpg';

const BMWCompanyPage = () => {
  const [activeTab, setActiveTab] = useState('about');

  // Links from your component
  const links = [
    { name: 'Open roles', href: '#' },
    { name: 'Internship program', href: '#' },
    { name: 'Our values', href: '#' },
    { name: 'Meet our leadership', href: '#' },
  ];

  // Updated stats to match BMW theme
  const stats = [
    { name: 'Offices worldwide', value: '150+' },
    { name: 'Full-time colleagues', value: '120,000+' },
    { name: 'Production Facilities', value: '31' },
    { name: 'Countries', value: '140+' },
  ];

  const companyStats = [
    { number: '2.5M+', label: 'Vehicles' },
    { number: '100+', label: 'Countries' },
    { number: '120K+', label: 'Employees' },
    { number: '1916', label: 'Founded' },
  ];

  const companyValues = [
    {
      title: 'Innovation',
      description: 'Pioneering electric mobility and autonomous driving technologies',
      icon: '🚀'
    },
    {
      title: 'Sustainability',
      description: 'Committed to carbon neutrality and circular economy principles',
      icon: '🌱'
    },
    {
      title: 'Heritage',
      description: 'Over a century of automotive engineering excellence',
      icon: '🏆'
    },
    {
      title: 'Performance',
      description: 'The ultimate driving experience in every vehicle',
      icon: '⚡'
    },
  ];

  const leadershipTeam = [
    { name: 'Oliver Zipse', role: 'Chairman of the Board of Management', imgColor: 'bg-blue-100' },
    { name: 'Ilka Horstmeier', role: 'Board Member for Human Resources', imgColor: 'bg-gray-100' },
    { name: 'Frank Weber', role: 'Board Member for Development', imgColor: 'bg-blue-50' },
    { name: 'Pieter Nota', role: 'Board Member for Customer, Brands, Sales', imgColor: 'bg-gray-50' },
  ];

  const tabs = [
    { id: 'about', label: 'About BMW' },
    { id: 'history', label: 'History' },
    { id: 'leadership', label: 'Leadership' },
    { id: 'sustainability', label: 'Sustainability' },
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section with background image */}
      <div className="relative isolate overflow-hidden bg-gray-900 py-24 sm:py-32">
        {/* Background Image */}
        <img
          src={bg}
          alt="BMW Background"
          className="absolute inset-0 -z-10 h-full w-full object-cover blur-md scale-110 brightness-85"
        />

        {/* Gradient Effects - Fixed from class to className */}
        <div
          aria-hidden="true"
          className="hidden sm:absolute sm:-top-10 sm:right-1/2 sm:-z-10 sm:mr-10 sm:block sm:transform-gpu sm:blur-3xl"
        >
          <div
            style={{
              clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)'
            }}
            className="aspect-1097/845 w-274.25 bg-linear-to-tr from-blue-600 to-indigo-600 opacity-20"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute -top-52 left-1/2 -z-10 -translate-x-1/2 transform-gpu blur-3xl sm:-top-112 sm:ml-16 sm:translate-x-0 sm:transform-gpu"
        >
          <div
            style={{
              clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)'
            }}
            className="aspect-1097/845 w-274.25 bg-linear-to-tr from-blue-600 to-indigo-600 opacity-20"
          />
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0">
            {/* BMW Logo and Title */}
            

            <h2 className="text-5xl font-semibold tracking-tight text-white sm:text-7xl">
              Drive Into The <span className="text-blue-400">Future</span>
            </h2>
            <p className="mt-8 text-lg font-medium text-pretty text-gray-300 sm:text-xl/8">
              For over a century, BMW has been at the forefront of automotive innovation,
              combining cutting-edge technology with timeless design to create the ultimate driving experience.
            </p>

            {/* Links section */}
            <div className="mx-auto mt-10 max-w-2xl lg:mx-0 lg:max-w-none">
              <div className="grid grid-cols-1 gap-x-8 gap-y-6 text-base/7 font-semibold text-white sm:grid-cols-2 md:flex lg:gap-x-10">
                {links.map((link, index) => (
                  <a key={index} href={link.href} className="hover:text-blue-400 transition-colors">
                    {link.name} <span aria-hidden="true">&rarr;</span>
                  </a>
                ))}
              </div>


              <div className="container mx-auto px-0 py-12">
                <section className="mb-16">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {companyStats.map((stat, index) => (
                      <div key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-gray-800 transition border border-gray-700">
                        <div className="text-4xl font-bold text-blue-400 mb-2">{stat.number}</div>
                        <div className="text-gray-300">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              {/* Stats section */}

            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="bg-gray-900">
        {/* Tabs Navigation */}
        <div className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  className={`px-6 py-4 font-medium text-lg transition ${activeTab === tab.id ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-300 hover:text-blue-300'}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          {/* BMW by the Numbers Section */}


          {/* Tab Content */}
          <section className="mb-16">
            {activeTab === 'about' && (
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700">
                <h2 className="text-3xl font-bold text-white mb-6">About BMW Group</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <p className="text-gray-300 mb-4">
                      The BMW Group is one of the world's leading manufacturers of premium automobiles and motorcycles,
                      and also provides premium financial and mobility services.
                    </p>
                    <p className="text-gray-300 mb-4">
                      With its four brands BMW, MINI, Rolls-Royce, and BMW Motorrad, the BMW Group is the world's leading
                      premium manufacturer of automobiles and motorcycles.
                    </p>
                    <p className="text-gray-300">
                      The company operates 31 production and assembly facilities in 15 countries and has a global sales
                      network in more than 140 countries.
                    </p>
                  </div>
                  <div className="bg-gray-800/70 rounded-xl p-6 border border-gray-600">
                    <h3 className="text-xl font-bold text-white mb-4">Our Brands</h3>
                    <div className="space-y-4">
                      <div className="flex items-center p-3 bg-gray-700/50 rounded-lg backdrop-blur-sm">
                        <div className="w-10 h-10 rounded-full bg-blue-900/30 flex items-center justify-center mr-4 font-bold text-blue-400">BMW</div>
                        <div>
                          <div className="font-medium text-white">BMW</div>
                          <div className="text-sm text-gray-400">Premium Automotive Excellence</div>
                        </div>
                      </div>
                      <div className="flex items-center p-3 bg-gray-700/50 rounded-lg backdrop-blur-sm">
                        <div className="w-10 h-10 rounded-full bg-red-900/30 flex items-center justify-center mr-4 font-bold text-red-400">M</div>
                        <div>
                          <div className="font-medium text-white">MINI</div>
                          <div className="text-sm text-gray-400">Urban Driving Character</div>
                        </div>
                      </div>
                      <div className="flex items-center p-3 bg-gray-700/50 rounded-lg backdrop-blur-sm">
                        <div className="w-10 h-10 rounded-full bg-purple-900/30 flex items-center justify-center mr-4 font-bold text-purple-400">RR</div>
                        <div>
                          <div className="font-medium text-white">Rolls-Royce</div>
                          <div className="text-sm text-gray-400">Luxury Beyond Compare</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'history' && (
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700">
                <h2 className="text-3xl font-bold text-white mb-6">A Rich History of Innovation</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <p className="text-gray-300 mb-4">
                      Founded in 1916, BMW initially produced aircraft engines before transitioning to motorcycle
                      production in 1923 and automobiles in 1928.
                    </p>
                    <p className="text-gray-300 mb-4">
                      The iconic BMW logo, often said to represent a spinning propeller against a blue sky,
                      reflects the company's origins in aviation.
                    </p>
                    <p className="text-gray-300">
                      Throughout its history, BMW has been defined by engineering excellence, from the legendary
                      328 Roadster of the 1930s to today's groundbreaking iSeries electric vehicles.
                    </p>
                  </div>
                  <div>
                    <div className="bg-linear-to-r from-blue-900/50 to-gray-900/50 text-white rounded-xl p-6 border border-gray-600">
                      <h3 className="text-xl font-bold mb-4">Historical Milestones</h3>
                      <ul className="space-y-3">
                        <li className="flex items-center">
                          <div className="w-3 h-3 bg-blue-400 rounded-full mr-3"></div>
                          <span>1916: Company founded as Bayerische Flugzeugwerke</span>
                        </li>
                        <li className="flex items-center">
                          <div className="w-3 h-3 bg-blue-400 rounded-full mr-3"></div>
                          <span>1923: First motorcycle, the R32</span>
                        </li>
                        <li className="flex items-center">
                          <div className="w-3 h-3 bg-blue-400 rounded-full mr-3"></div>
                          <span>1928: First automobile, the Dixi</span>
                        </li>
                        <li className="flex items-center">
                          <div className="w-3 h-3 bg-blue-400 rounded-full mr-3"></div>
                          <span>1972: BMW Motorsport division founded</span>
                        </li>
                        <li className="flex items-center">
                          <div className="w-3 h-3 bg-blue-400 rounded-full mr-3"></div>
                          <span>2013: Launch of BMW i brand for electric vehicles</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'leadership' && (
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700">
                <h2 className="text-3xl font-bold text-white mb-6">Leadership Team</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  {leadershipTeam.map((leader, index) => (
                    <div key={index} className="bg-gray-800/70 rounded-xl p-6 text-center hover:bg-gray-800 transition border border-gray-600">
                      <div className={`w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center ${leader.imgColor} backdrop-blur-sm`}>
                        <div className="text-2xl font-bold text-gray-800">
                          {leader.name.split(' ').map(n => n[0]).join('')}
                        </div>
                      </div>
                      <h3 className="font-bold text-white">{leader.name}</h3>
                      <p className="text-gray-400 text-sm mt-1">{leader.role}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-gray-800/70 rounded-xl p-6 border border-gray-600">
                  <h3 className="text-xl font-bold text-white mb-4">Our Vision</h3>
                  <p className="text-gray-300">
                    "We are committed to shaping the future of individual mobility, making it more sustainable,
                    connected, and exciting than ever before. Our leadership team is dedicated to steering BMW
                    toward a future where premium mobility and sustainability go hand in hand."
                  </p>
                  <div className="mt-4 text-right font-medium text-blue-400">- Oliver Zipse, Chairman</div>
                </div>
              </div>
            )}

            {activeTab === 'sustainability' && (
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700">
                <h2 className="text-3xl font-bold text-white mb-6">Sustainability & Innovation</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <p className="text-gray-300 mb-4">
                      BMW is committed to leading the automotive industry in sustainability, with ambitious
                      goals to reduce carbon emissions across the entire value chain.
                    </p>
                    <div className="bg-green-900/20 border border-green-800/30 rounded-xl p-6 mb-6">
                      <h3 className="text-xl font-bold text-white mb-2">Our Sustainability Goals</h3>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <div className="text-green-400 mr-2">✓</div>
                          <span className="text-gray-300">Reduce CO2 emissions per vehicle by at least 40% by 2030</span>
                        </li>
                        <li className="flex items-start">
                          <div className="text-green-400 mr-2">✓</div>
                          <span className="text-gray-300">50% of global sales from electric vehicles by 2030</span>
                        </li>
                        <li className="flex items-start">
                          <div className="text-green-400 mr-2">✓</div>
                          <span className="text-gray-300">Carbon neutral production by 2025</span>
                        </li>
                        <li className="flex items-start">
                          <div className="text-green-400 mr-2">✓</div>
                          <span className="text-gray-300">Use of 50% recycled materials in new vehicle fleet</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div>
                    <div className="bg-linear-to-br from-blue-900/20 to-green-900/20 rounded-xl p-6 h-full border border-gray-600">
                      <h3 className="text-xl font-bold text-white mb-4">BMW i Vision</h3>
                      <p className="text-gray-300 mb-4">
                        The BMW i brand represents our commitment to sustainable mobility, combining visionary
                        design with innovative technology.
                      </p>
                      <div className="flex items-center justify-center mt-4">
                        <div className="text-center p-4">
                          <div className="text-5xl mb-2">⚡</div>
                          <div className="font-bold text-white">Electric</div>
                          <div className="text-sm text-gray-400">Zero-emission driving</div>
                        </div>
                        <div className="text-center p-4">
                          <div className="text-5xl mb-2">🔄</div>
                          <div className="font-bold text-white">Circular</div>
                          <div className="text-sm text-gray-400">Closed material loops</div>
                        </div>
                        <div className="text-center p-4">
                          <div className="text-5xl mb-2">🌍</div>
                          <div className="font-bold text-white">Responsible</div>
                          <div className="text-sm text-gray-400">Ethical sourcing</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Company Values */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {companyValues.map((value, index) => (
                <div key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 hover:bg-gray-800 transition border border-gray-700">
                  <div className="text-4xl mb-4">{value.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                  <p className="text-gray-300">{value.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Contact CTA */}
          <section className="bg-linear-to-r from-blue-900/50 to-indigo-900/50 text-white rounded-2xl p-8 md:p-12 border border-gray-700">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Work With Us</h2>
              <p className="text-xl mb-8 text-gray-300">
                Join the team that's shaping the future of mobility. Explore career opportunities and become part of our legacy.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition">
                  View Open Roles
                </button>
                <button className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition">
                  Internship Program
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default BMWCompanyPage;