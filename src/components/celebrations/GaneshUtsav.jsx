import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { ganeshUtsavHero } from '../common/data/heroData';

const GaneshUtsav = () => {
    const images = [
        '/clebrations/ganesh-utsav/g1.jpg',
        '/clebrations/ganesh-utsav/g2.jpg',
        '/clebrations/ganesh-utsav/g3.jpg',
        '/clebrations/ganesh-utsav/g4.jpg',
    ];

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <HeroSection {...ganeshUtsavHero} />

            <div className="max-w-7xl mx-auto px-6 pt-16">
                <ImageGallery images={images} title="Ganesh Utsav" />
            </div>
        </div>
    );
};

export default GaneshUtsav;
