import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { guruPournimaHero } from '../common/data/heroData';

const GuruPournima = () => {
    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <HeroSection {...guruPournimaHero} />

            <div className="max-w-7xl mx-auto px-6 pt-16">
                <ImageGallery images={[]} title="Guru Pournima" />
            </div>
        </div>
    );
};

export default GuruPournima;
