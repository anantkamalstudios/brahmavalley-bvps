import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { brahmutsavHero } from '../common/data/heroData';

const Brahmutsav = () => {
    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <HeroSection {...brahmutsavHero} />

            <div className="max-w-7xl mx-auto px-6 pt-16">
                <ImageGallery images={[]} title="Brahmutsav" />
            </div>
        </div>
    );
};

export default Brahmutsav;
