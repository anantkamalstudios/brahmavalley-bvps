import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { rakshabandhanHero } from '../common/data/heroData';
import { useEvent } from '../../hooks/usePublicData';

const rakshabandhanImages = [
    '/activities/rakhi1.jpeg',
    '/activities/rakhi2.jpeg',
];

const Rakshabandhan = () => {
    const { data: event } = useEvent('rakshabandhan');
    const images = event?.images?.length ? event.images.map((im) => im.url) : rakshabandhanImages;

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <HeroSection {...rakshabandhanHero} />

            <div className="max-w-7xl mx-auto px-6 pt-16">
                <ImageGallery images={images} title="Rakshabandhan" />
            </div>
        </div>
    );
};

export default Rakshabandhan;
