import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { aakashKandilMakingHero } from '../common/data/heroData';
import { useEvent } from '../../hooks/usePublicData';

const defaultImages = [
    '/activities/kandil1.jpeg',
    '/activities/kandil2.jpeg',
];

const AakashKandil = () => {
    const { data: event } = useEvent('aakash-kandil-making');
    const images = event?.images?.length ? event.images.map((im) => im.url) : defaultImages;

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
