import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { ashadhiEkadashiHero } from '../common/data/heroData';
import { useEvent } from '../../hooks/usePublicData';

const defaultImages = [
    '/clebrations/ashadhi-ekadashi/a1.jpeg',
];

const AshadhiEkadashi = () => {
    const { data: event } = useEvent('ashadhi-ekadashi');
    const images = event?.images?.length ? event.images.map((im) => im.url) : defaultImages;

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <HeroSection {...ashadhiEkadashiHero} />

            <div className="max-w-7xl mx-auto px-6 pt-16">
                <ImageGallery images={images} title="Ashadhi Ekadashi" />
            </div>
        </div>
    );
};

export default AshadhiEkadashi;
