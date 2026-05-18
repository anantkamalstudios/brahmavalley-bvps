import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { aakashKandilMakingHero } from '../common/data/heroData';

const AakashKandil = () => {
    const images = [
        '/activities/kandil1.jpeg',
        '/activities/kandil2.jpeg',
    ];

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <HeroSection {...aakashKandilMakingHero} />

            <div className="max-w-7xl mx-auto px-6 pt-16">
                <ImageGallery images={images} title="Aakash Kandil Making" />
            </div>
        </div>
    );
};

export default AakashKandil;
