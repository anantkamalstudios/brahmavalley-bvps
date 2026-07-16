import React from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../common/components/HeroSection';
import { educationalTripsHero } from '../common/data/heroData';
import { useEvent } from '../../hooks/usePublicData';

const EducationalTrips = () => {
    const { data: event } = useEvent('educational-trips');
    const defaultImages = [
        '/activities/education/e1.jpeg',
        '/activities/education/e2.jpeg',
        '/activities/education/e3.jpg',
        '/activities/education/e4.jpeg',
        '/activities/education/e5.jpg',
        '/activities/education/e6.jpg',
        '/activities/education/e7.jpg',
        '/activities/education/e8.jpeg',
        '/activities/education/e9.jpg',
        '/activities/education/e10.jpg',
        '/activities/education/e11.jpeg',
        '/activities/education/e12.jpg',
        '/activities/education/e13.jpg',
        '/activities/education/e14.jpg',
        '/activities/education/e15.jpeg',
        '/activities/education/e16.jpg',
        '/activities/education/e17.jpg',
        '/activities/education/e18.jpg',
        '/activities/education/e19.jpg',
        '/activities/education/e20.jpg'
    ];
    const images = event?.images?.length ? event.images.map((im) => im.url) : defaultImages;

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <HeroSection {...educationalTripsHero} />

            <div className="max-w-7xl mx-auto px-6 pt-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
                >
                    {images.map((img, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ scale: 1.05 }}
                            className="rounded-xl overflow-hidden shadow-lg aspect-square"
                        >
                            <img
                                src={img}
                                alt={`Educational Trip - ${index + 1}`}
                                className="w-full h-full object-cover"
                            />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default EducationalTrips;
