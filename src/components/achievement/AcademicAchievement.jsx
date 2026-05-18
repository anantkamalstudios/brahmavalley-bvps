import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { academicAchievementHero } from '../common/data/heroData';

const AcademicAchievement = () => {
    // Images i1.jpeg to i19.jpeg
    const images = Array.from({ length: 19 }, (_, i) => `/our-achievement/Academic-Achievement/i${i + 1}.jpeg`);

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
