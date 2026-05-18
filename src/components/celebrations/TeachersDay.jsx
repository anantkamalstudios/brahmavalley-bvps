import React from 'react';
import HeroSection from '../common/components/HeroSection';
import ImageGallery from '../common/components/ImageGallery';
import { teachersDayHero } from '../common/data/heroData';

const TeachersDay = () => {
    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <HeroSection {...teachersDayHero} />

            <div className="max-w-7xl mx-auto px-6 pt-16">
                <ImageGallery images={[]} title="Teachers' Day" />
            </div>
        </div>
    );
};

export default TeachersDay;
