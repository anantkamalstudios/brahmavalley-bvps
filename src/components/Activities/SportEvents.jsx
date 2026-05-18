import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { sportEventsHero } from '../common/data/heroData';

const SportEvents = () => {
    const images = [
        '/activities/sport1.jpeg',
        '/activities/sport2.jpeg',
        '/activities/sport3.jpeg',
        '/activities/sport4.jpeg',
    ];

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <HeroSection {...sportEventsHero} />

            <div className="max-w-7xl mx-auto px-6 pt-16">
                <ImageGallery images={images} title="Sport Events" />
            </div>
        </div>
    );
};

export default SportEvents;
