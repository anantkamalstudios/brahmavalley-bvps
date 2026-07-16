import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { dahiHandiHero } from '../common/data/heroData';
import { useEvent } from '../../hooks/usePublicData';

const DahiHandi = () => {
    const { data: event } = useEvent('dahi-handi');
    const images = event?.images?.length ? event.images.map((im) => im.url) : [];

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <HeroSection {...dahiHandiHero} />

            <div className="max-w-7xl mx-auto px-6 pt-16">
                <ImageGallery images={images} title="Dahi Handi" />
            </div>
        </div>
    );
};

export default DahiHandi;
