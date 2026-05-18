import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { shivJayantiHero } from '../common/data/heroData';

const ShivJayanti = () => {
    const images = [
        '/clebrations/shiv-jayanti/s1.jpeg',
    ];

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <HeroSection {...shivJayantiHero} />

            <div className="max-w-7xl mx-auto px-6 pt-16">
                <ImageGallery images={images} title="Shiv Jayanti" />
            </div>
        </div>
    );
};

export default ShivJayanti;
