import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { killaMakingHero } from '../common/data/heroData';
import { useEvent } from '../../hooks/usePublicData';

const defaultImages = ['/activities/killa.jpeg'];

const KillaMaking = () => {
    const { data: event } = useEvent('killa-making');
    const images = event?.images?.length ? event.images.map((im) => im.url) : defaultImages;

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <HeroSection {...killaMakingHero} />

            <div className="max-w-7xl mx-auto px-6 pt-16">
                <ImageGallery images={images} title="Killa Making" />
            </div>
        </div>
    );
};

export default KillaMaking;
