import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { teachersDayHero } from '../common/data/heroData';
import { useEvent } from '../../hooks/usePublicData';

const TeachersDay = () => {
    const { data: event } = useEvent('teachers-day');
    const images = event?.images?.length ? event.images.map((im) => im.url) : [];

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <HeroSection {...teachersDayHero} />

            <div className="max-w-7xl mx-auto px-6 pt-16">
                <ImageGallery images={images} title="Teachers' Day" />
            </div>
        </div>
    );
};

export default TeachersDay;
