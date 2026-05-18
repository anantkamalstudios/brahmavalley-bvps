import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { independenceDayHero } from '../common/data/heroData';

const IndependenceDay = () => {
    const images = [
        '/clebrations/independance-day/i1.jpeg',
    ];

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <HeroSection {...independenceDayHero} />

            <div className="max-w-7xl mx-auto px-6 pt-16">
                <ImageGallery images={images} title="Independence Day" />
            </div>
        </div>
    );
};

export default IndependenceDay;
