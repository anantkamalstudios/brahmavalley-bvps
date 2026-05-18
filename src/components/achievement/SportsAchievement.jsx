import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { sportsAchievementHero } from '../common/data/heroData';

const SportsAchievement = () => {
    // Images s1.jpeg to s10.jpeg
    const images = Array.from({ length: 10 }, (_, i) => `/our-achievement/Sports-Achievement/s${i + 1}.jpeg`);

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <HeroSection {...sportsAchievementHero} />

            <div className="max-w-7xl mx-auto px-6 pt-16">
                <ImageGallery images={images} title="Sports Achievement" />
            </div>
        </div>
    );
};

export default SportsAchievement;
