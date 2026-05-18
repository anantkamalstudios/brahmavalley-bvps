import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { schoolFunFairHero } from '../common/data/heroData';

const SchoolFunFair = () => {
    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <HeroSection {...schoolFunFairHero} />

            <div className="max-w-7xl mx-auto px-6 pt-16">
                <ImageGallery images={[]} title="School Fun Fair" />
            </div>
        </div>
    );
};

export default SchoolFunFair;
