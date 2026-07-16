import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { schoolFunFairHero } from '../common/data/heroData';
import { useEvent } from '../../hooks/usePublicData';

const SchoolFunFair = () => {
    const { data: event } = useEvent('school-fun-fair');
    const images = event?.images?.length ? event.images.map((im) => im.url) : [];

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <HeroSection {...schoolFunFairHero} />

            <div className="max-w-7xl mx-auto px-6 pt-16">
                <ImageGallery images={images} title="School Fun Fair" />
            </div>
        </div>
    );
};

export default SchoolFunFair;
