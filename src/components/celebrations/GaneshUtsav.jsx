import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { ganeshUtsavHero } from '../common/data/heroData';
import { useEvent } from '../../hooks/usePublicData';

const defaultImages = [
    '/clebrations/ganesh-utsav/g1.jpg',
    '/clebrations/ganesh-utsav/g2.jpg',
    '/clebrations/ganesh-utsav/g3.jpg',
    '/clebrations/ganesh-utsav/g4.jpg',
];

const GaneshUtsav = () => {
    const { data: event } = useEvent('ganesh-utsav');
    const images = event?.images?.length ? event.images.map((im) => im.url) : defaultImages;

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
