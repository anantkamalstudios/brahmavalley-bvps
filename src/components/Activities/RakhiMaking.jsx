import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { rakhiMakingHero } from '../common/data/heroData';
import { useEvent } from '../../hooks/usePublicData';

const defaultImages = [
    '/activities/rakhi1.jpeg',
    '/activities/rakhi2.jpeg',
];

const RakhiMaking = () => {
    const { data: event } = useEvent('rakhi-making');
    const images = event?.images?.length ? event.images.map((im) => im.url) : defaultImages;

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <HeroSection {...rakhiMakingHero} />

            <div className="max-w-7xl mx-auto px-6 pt-16">
                <ImageGallery images={images} title="Rakhi Making" />
            </div>
        </div>
    );
};

export default RakhiMaking;
