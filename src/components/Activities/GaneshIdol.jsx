import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { ganeshIdolMakingHero } from '../common/data/heroData';
import { useEvent } from '../../hooks/usePublicData';

const defaultImages = [
    '/activities/ganpati1.jpeg',
    '/activities/ganpati2.jpeg',
];

const GaneshIdol = () => {
    const { data: event } = useEvent('ganesh-idol-making-activity');
    const images = event?.images?.length ? event.images.map((im) => im.url) : defaultImages;

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <HeroSection {...ganeshIdolMakingHero} />

            <div className="max-w-7xl mx-auto px-6 pt-16">
                <ImageGallery images={images} title="Ganesh Idol Making" />
            </div>
        </div>
    );
};

export default GaneshIdol;
