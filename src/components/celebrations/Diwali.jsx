import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { diwaliHero } from '../common/data/heroData';

const Diwali = () => {
    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <HeroSection {...diwaliHero} />

            <div className="max-w-7xl mx-auto px-6 pt-16">
                <ImageGallery images={[]} title="Diwali" />
            </div>
        </div>
    );
};

export default Diwali;
