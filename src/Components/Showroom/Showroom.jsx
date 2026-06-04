import React, { useState } from 'react';
import bmwI7 from '../../Images/BMWi7.jpg'
import bgi7 from '../../Images/bgi7.webp'
import bgm8 from '../../Images/bgm8.png'
import bmwm8 from '../../Images/bmwm8.webp'
import bgx5 from '../../Images/bgx5.jpg'
import bmwx5 from '../../Images/bmwx5.webp'
import bgoi from '../../Images/bgoi.webp'
import bmwix from '../../Images/bmwix.avif'
import bmwz4 from '../../Images/bmwz4.webp'
import bgz4 from '../../Images/bgz4.png'
import bmwx7 from '../../Images/bmwx7.webp'
import bmwm4 from '../../Images/bmwm4.png'

const Showroom = () => {
    const [activeCategory, setActiveCategory] = useState('all');
    const [selectedCar, setSelectedCar] = useState(null);
    const [activeFeatureTab, setActiveFeatureTab] = useState('overview');

    // BMW Car Models Data
    const bmwModels = [
        {
            id: 1,
            name: 'BMW i7',
            category: 'electric',
            price: '$119,300',
            description: 'The all-electric luxury sedan that redefines sustainable mobility',
            image: bmwI7, // ✅ IMAGE ADDED
            bgImage: bgi7,
            // imageColor: 'from-blue-900 to-blue-700',
            specs: {
                power: '536 hp',
                acceleration: '0-60 mph in 4.5s',
                range: '318 miles',
                topSpeed: '155 mph'
            },
            features: [
                'Fully electric powertrain',
                'BMW Theatre Screen',
                'Automatic Doors',
                'Crystal Headlights'
            ]
        },
        {
            id: 2,
            name: 'BMW M8 Competition',
            category: 'performance',
            price: '$133,995',
            description: 'The ultimate expression of BMW M performance and luxury',
            image: bmwm8, // ✅ IMAGE ADDED
            bgImage: bgm8,
            specs: {
                power: '617 hp',
                acceleration: '0-60 mph in 3.0s',
                range: 'N/A',
                topSpeed: '190 mph'
            },
            features: [
                'M TwinPower Turbo V8',
                'M xDrive all-wheel drive',
                'Carbon fiber roof',
                'M Sport exhaust'
            ]
        },
        {
            id: 3,
            name: 'BMW X5 xDrive45e',
            category: 'hybrid',
            price: '$65,400',
            description: 'The perfect blend of SUV versatility and plug-in hybrid efficiency',
            image: bmwx5, // ✅ IMAGE ADDED
            bgImage: bgx5,
            specs: {
                power: '389 hp',
                acceleration: '0-60 mph in 5.3s',
                range: '30 miles electric',
                topSpeed: '146 mph'
            },
            features: [
                'Plug-in hybrid system',
                'Air suspension',
                'Panoramic sunroof',
                'Driving Assistant Pro'
            ]
        },
        {
            id: 4,
            name: 'BMW 330i',
            category: 'sedan',
            price: '$41,450',
            description: 'The iconic sports sedan that sets the benchmark in its class',
            image: bgoi, // ✅ IMAGE ADDED
            bgImage: bgoi,
            specs: {
                power: '255 hp',
                acceleration: '0-60 mph in 5.6s',
                range: 'N/A',
                topSpeed: '155 mph'
            },
            features: [
                '2.0L TwinPower Turbo',
                'M Sport Package',
                'Live Cockpit Professional',
                'Parking Assistant'
            ]
        },
        {
            id: 5,
            name: 'BMW iX',
            category: 'electric',
            price: '$84,100',
            description: 'The groundbreaking electric SAV that shapes the future of mobility',
            image: bmwix, // ✅ IMAGE ADDED
            bgImage: bmwix,
            specs: {
                power: '516 hp',
                acceleration: '0-60 mph in 4.4s',
                range: '324 miles',
                topSpeed: '155 mph'
            },
            features: [
                'Shy Tech interior',
                'Hexagonal steering wheel',
                'Sky Lounge panoramic roof',
                'BMW Natural Interaction'
            ]
        },
        {
            id: 6,
            name: 'BMW Z4 M40i',
            category: 'convertible',
            price: '$64,695',
            description: 'The pure roadster experience with breathtaking performance',
            image: bmwz4, // ✅ IMAGE ADDED
            bgImage: bgz4,
            specs: {
                power: '382 hp',
                acceleration: '0-60 mph in 3.9s',
                range: 'N/A',
                topSpeed: '155 mph'
            },
            features: [
                'Soft-top convertible',
                'M Sport differential',
                'Vernasca leather',
                'Head-Up Display'
            ]
        },
        {
            id: 7,
            name: 'BMW X7 M60i',
            category: 'suv',
            price: '$104,095',
            description: 'The most luxurious and powerful BMW SUV ever created',
            image: bmwx7, // ✅ IMAGE ADDED
            bgImage: bmwx7,
            specs: {
                power: '523 hp',
                acceleration: '0-60 mph in 4.5s',
                range: 'N/A',
                topSpeed: '155 mph'
            },
            features: [
                'Executive Lounge Seating',
                'BMW Laserlight',
                'Bowers & Wilkins Diamond',
                'Panoramic Sky Lounge'
            ]
        },
        {
            id: 8,
            name: 'BMW M4 Competition',
            category: 'performance',
            price: '$74,700',
            description: 'Track-bred performance meets everyday usability',
            image: bmwm4, // ✅ IMAGE ADDED
            bgImage: bmwm4,
            specs: {
                power: '503 hp',
                acceleration: '0-60 mph in 3.8s',
                range: 'N/A',
                topSpeed: '180 mph'
            },
            features: [
                'M TwinPower Turbo inline-6',
                'Carbon fiber bucket seats',
                'M Drive Professional',
                'M Carbon exterior package'
            ]
        }
    ];

    const categories = [
        { id: 'all', name: 'All Models' },
        { id: 'electric', name: 'Electric Vehicles' },
        { id: 'performance', name: 'M Performance' },
        { id: 'hybrid', name: 'Plug-in Hybrid' },
        { id: 'suv', name: 'SUVs' },
        { id: 'sedan', name: 'Sedans' },
        { id: 'convertible', name: 'Convertibles' }
    ];

    const filteredCars = activeCategory === 'all'
        ? bmwModels
        : bmwModels.filter(car => car.category === activeCategory);

    const CarCard = ({ car }) => (
        <div
            className="bg-gray-800/50 rounded-2xl overflow-hidden hover:scale-[1.02] transition-all duration-300 cursor-pointer border border-gray-700 hover:border-blue-500"
            onClick={() => setSelectedCar(car)}
        >
            {/* IMAGE SECTION */}
            <div className="relative h-48">

                {/* Background Image */}
                <img
                    src={car.image}
                    alt={car.name}
                    className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Gradient Overlay (from data) */}
                <div
                    className={`absolute inset-0 bg-linear-to-br ${car.imageColor} opacity-80`}
                />

                {/* Category Badge */}
                <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-white text-sm">
                        {car.category.toUpperCase()}
                    </span>
                </div>

                {/* Price */}
                <div className="absolute bottom-4 right-4 text-white z-10">
                    <div className="px-4 py-2 rounded-xl bg-black/50 backdrop-blur-md border border-white/10 hover:bg-black/60 hover:scale-105 transition-all duration-300">{car.price}<div className="text-sm opacity-80">Starting MSRP</div></div>

                </div>

            </div>

            {/* CONTENT */}
            <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-white">{car.name}</h3>
                    <span className="text-blue-400 font-semibold">NEW</span>
                </div>

                <p className="text-gray-300 mb-6">{car.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center">
                        <div className="text-blue-400 font-bold text-lg">
                            {car.specs.power}
                        </div>
                        <div className="text-gray-400 text-sm">Power</div>
                    </div>

                    <div className="text-center">
                        <div className="text-blue-400 font-bold text-lg">
                            {car.specs.acceleration}
                        </div>
                        <div className="text-gray-400 text-sm">Acceleration</div>
                    </div>
                </div>

                <button className="w-full py-3 bg-linear-to-r from-blue-600 to-blue-800 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-900 transition">
                    Explore Model
                </button>
            </div>
        </div>

    );

    const CarDetailModal = () => {
        if (!selectedCar) return null;

        const featureTabs = [
            { id: 'overview', label: 'Overview' },
            { id: 'specs', label: 'Specifications' },
            { id: 'features', label: 'Features' },
        ];

        return (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-gray-900 rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
                    {/* Header */}
                    <div className="h-64 relative rounded-t-2xl overflow-hidden">
                        {/* Background Image */}
                        <img
                            src={selectedCar.bgImage}
                            alt={selectedCar.name}
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                        {/* Gradient Overlay */}
                        <div
                            className={`absolute inset-0 bg-linear-to-r from-black/70 via-black/30 to-transparent`}
                        />
                        {/* Close Button */}
                        <button
                            onClick={() => setSelectedCar(null)}
                            className="absolute top-6 right-6 z-20 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition"
                        >
                            ✕
                        </button>

                        {/* Text Content (Glass Box) */}
                        <div className="absolute bottom-6 left-6 z-20 max-w-xl p-5 rounded-xl
                  bg-black/45 backdrop-blur-md border border-white/10 text-white">
                            <h2 className="text-4xl font-bold mb-2 drop-shadow-lg">
                                {selectedCar.name}
                            </h2>
                            <p className="text-xl text-gray-200">
                                {selectedCar.description}
                            </p>
                        </div>
                    </div>


                    {/* Content */}
                    <div className="p-8">
                        {/* Price and Category */}
                        <div className="flex justify-between items-center mb-8">
                            <div>
                                <span className="px-4 py-2 bg-blue-900/30 text-blue-400 rounded-full font-semibold">
                                    {selectedCar.category.toUpperCase()}
                                </span>
                                <div className="text-3xl font-bold text-white mt-2">{selectedCar.price}</div>
                                <div className="text-gray-400">Starting MSRP</div>
                            </div>
                            <button className="px-8 py-3 bg-linear-to-r from-blue-600 to-blue-800 text-white font-bold rounded-lg hover:from-blue-700 hover:to-blue-900 transition">
                                Configure & Price
                            </button>
                        </div>

                        {/* Feature Tabs */}
                        <div className="border-b border-gray-700 mb-8">
                            <div className="flex flex-wrap gap-2">
                                {featureTabs.map(tab => (
                                    <button
                                        key={tab.id}
                                        className={`px-6 py-3 font-medium text-lg transition ${activeFeatureTab === tab.id ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-300 hover:text-blue-300'}`}
                                        onClick={() => setActiveFeatureTab(tab.id)}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Tab Content */}
                        <div className="mb-8">
                            {activeFeatureTab === 'overview' && (
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white mb-4">Model Overview</h3>
                                        <p className="text-gray-300 mb-6">
                                            The {selectedCar.name} represents the pinnacle of BMW engineering, combining cutting-edge technology with unparalleled driving dynamics.
                                            Every aspect of this vehicle has been meticulously designed to deliver an exceptional driving experience.
                                        </p>
                                        <div className="space-y-4">
                                            {selectedCar.features.map((feature, index) => (
                                                <div key={index} className="flex items-center">
                                                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                                                    <span className="text-gray-300">{feature}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="bg-gray-800/50 rounded-xl p-6">
                                        <h3 className="text-2xl font-bold text-white mb-4">Quick Specs</h3>
                                        <div className="space-y-6">
                                            {Object.entries(selectedCar.specs).map(([key, value]) => (
                                                <div key={key} className="flex justify-between items-center pb-4 border-b border-gray-700">
                                                    <span className="text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                                                    <span className="text-white font-semibold text-lg">{value}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeFeatureTab === 'specs' && (
                                <div className="bg-gray-800/30 rounded-xl p-6">
                                    <h3 className="text-2xl font-bold text-white mb-6">Technical Specifications</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                        <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                                            <div className="text-3xl font-bold text-blue-400 mb-2">{selectedCar.specs.power}</div>
                                            <div className="text-gray-300">Engine Power</div>
                                        </div>
                                        <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                                            <div className="text-3xl font-bold text-blue-400 mb-2">{selectedCar.specs.acceleration}</div>
                                            <div className="text-gray-300">0-60 mph</div>
                                        </div>
                                        <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                                            <div className="text-3xl font-bold text-blue-400 mb-2">{selectedCar.specs.topSpeed}</div>
                                            <div className="text-gray-300">Top Speed</div>
                                        </div>
                                        <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                                            <div className="text-3xl font-bold text-blue-400 mb-2">
                                                {selectedCar.specs.range || 'Premium'}
                                            </div>
                                            <div className="text-gray-300">Electric Range</div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeFeatureTab === 'features' && (
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-6">Key Features</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {selectedCar.features.map((feature, index) => (
                                            <div key={index} className="bg-gray-800/30 rounded-xl p-6 hover:bg-gray-800/50 transition">
                                                <div className="text-blue-400 text-2xl mb-3">
                                                    {index === 0 && '⚡'}
                                                    {index === 1 && '🚀'}
                                                    {index === 2 && '🌟'}
                                                    {index === 3 && '🎯'}
                                                </div>
                                                <h4 className="text-xl font-semibold text-white mb-2">Advanced {feature.split(' ')[0]}</h4>
                                                <p className="text-gray-300">{feature}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* CTA */}
                        <div className="bg-linear-to-r from-blue-900/30 to-blue-800/30 rounded-xl p-6 text-center">
                            <h3 className="text-2xl font-bold text-white mb-4">Ready to Experience the {selectedCar.name}?</h3>
                            <p className="text-gray-300 mb-6">Schedule a test drive or contact your local BMW dealership.</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition">
                                    Book Test Drive
                                </button>
                                <button className="px-8 py-3 bg-gray-800 text-white font-bold rounded-lg hover:bg-gray-700 transition">
                                    Contact Dealer
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gray-900">
            {/* Hero Section */}
            <div className="relative overflow-hidden bg-linear-to-b from-gray-900 to-black py-20">
                <div className="absolute inset-0 bg-linear-to-r from-blue-900/20 to-transparent"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl">
                        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                            BMW <span className="text-blue-400">Showroom</span>
                        </h1>
                        <p className="text-xl text-gray-300 mb-8">
                            Explore the complete BMW lineup. From electrifying performance to luxurious comfort,
                            discover the perfect BMW for every journey.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition">
                                Build Your BMW
                            </button>
                            <button className="px-8 py-3 bg-gray-800 text-white font-bold rounded-lg hover:bg-gray-700 transition">
                                Find a Dealer
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filter Section */}
            <div className="sticky top-0 z-40 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 py-4">
                <div className="container mx-auto px-4">
                    <div className="flex flex-wrap gap-2 justify-center">
                        {categories.map(category => (
                            <button
                                key={category.id}
                                onClick={() => setActiveCategory(category.id)}
                                className={`px-6 py-3 rounded-full font-medium transition ${activeCategory === category.id ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
                            >
                                {category.name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Cars Grid */}
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredCars.map(car => (
                        <CarCard key={car.id} car={car} />
                    ))}
                </div>

                {/* No Results */}
                {filteredCars.length === 0 && (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-4">🚗</div>
                        <h3 className="text-2xl font-bold text-white mb-2">No Models Found</h3>
                        <p className="text-gray-400">Try selecting a different category or check back soon for new arrivals.</p>
                    </div>
                )}
            </div>

            {/* Featured Technology Section */}
            <div className="bg-linear-to-r from-blue-900/20 to-gray-900/20 py-16">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-white text-center mb-12">BMW Innovation</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 text-center hover:bg-gray-800/50 transition">
                            <div className="text-5xl mb-4">⚡</div>
                            <h3 className="text-2xl font-bold text-white mb-4">Electric Mobility</h3>
                            <p className="text-gray-300">Experience the future with BMW's fully electric vehicles, combining sustainable performance with luxury.</p>
                        </div>
                        <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 text-center hover:bg-gray-800/50 transition">
                            <div className="text-5xl mb-4">🤖</div>
                            <h3 className="text-2xl font-bold text-white mb-4">Autonomous Driving</h3>
                            <p className="text-gray-300">Advanced driver assistance systems that make every journey safer and more relaxing.</p>
                        </div>
                        <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 text-center hover:bg-gray-800/50 transition">
                            <div className="text-5xl mb-4">🎨</div>
                            <h3 className="text-2xl font-bold text-white mb-4">Digital Experience</h3>
                            <p className="text-gray-300">Revolutionary interfaces and connectivity that transform the way you interact with your BMW.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="container mx-auto px-4 py-16">
                <div className="bg-linear-to-r from-blue-900/30 to-gray-900/30 rounded-3xl p-12 text-center">
                    <h2 className="text-4xl font-bold text-white mb-6">Find Your Perfect BMW</h2>
                    <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                        With over 50 models to choose from, there's a BMW for every lifestyle and driving preference.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="px-8 py-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition text-lg">
                            Schedule Test Drive
                        </button>
                        <button className="px-8 py-4 bg-gray-800 text-white font-bold rounded-lg hover:bg-gray-700 transition text-lg">
                            Request Quote
                        </button>
                        <button className="px-8 py-4 bg-transparent border-2 border-blue-500 text-blue-400 font-bold rounded-lg hover:bg-blue-500/10 transition text-lg">
                            Virtual Tour
                        </button>
                    </div>
                </div>
            </div>

            {/* Car Detail Modal */}
            <CarDetailModal />
        </div>
    );
};

export default Showroom;