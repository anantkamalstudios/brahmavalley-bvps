import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { academicAchievementHero } from '../common/data/heroData';
import { useEvent } from '../../hooks/usePublicData';

const AcademicAchievement = () => {
    const { data: event } = useEvent('academics-achievements');
    // Images i1.jpeg to i19.jpeg
    const defaultImages = Array.from({ length: 19 }, (_, i) => `/our-achievement/Academic-Achievement/i${i + 1}.jpeg`);
    const images = event?.images?.length ? event.images.map((im) => im.url) : defaultImages;

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <HeroSection {...academicAchievementHero} />

            <div className="max-w-7xl mx-auto px-6 pt-16">
                <ImageGallery images={images} title="Academic Achievement" />
            </div>
        </div>
    );
};

export default AcademicAchievement;
