import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import HeroSection from "../common/components/HeroSection";
import { sportsHero } from "../common/data/heroData";
import { usePage } from '../../hooks/usePublicData';

const Sports = () => {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
    const { data: page } = usePage('sports');
    const published = page?.status === 'PUBLISHED' ? page.sections : null;
    const html = published?.find((s) => s.type === 'richtext')?.data?.html;
    const images = published?.filter((s) => s.type === 'image').map((s) => s.data.url) || [];
    const [img1, img2] = images.length ? images : ["/posters/sports1.jpg", "/posters/sports2.jpg"];

    return (
        <div className="bg-gray-50 min-h-screen">
            <HeroSection {...sportsHero} />

            <section ref={sectionRef} className="max-w-7xl mx-auto px-6 py-16">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.6 }}
                    className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
                >
                    {/* Heading */}
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-2xl md:text-3xl font-bold text-red-600 underline underline-offset-8 mb-6"
                    >
                        Sports Facility :
                    </motion.h2>

                    {/* Full-width paragraph */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-gray-700 leading-relaxed text-justify mb-8 [&_p]:mb-4"
                    >
                        {html ? (
                            <div dangerouslySetInnerHTML={{ __html: html }} />
                        ) : (
                            <p>
                                Students are encouraged to participate in various sports events throughout the year. Our campus features a 400-meter running track along with well-developed indoor and outdoor sports facilities. The Annual Sports Week fosters competitive spirit and camaraderie through activities such as Chess, Carrom, Badminton, Cricket, Football, Kho-Kho, Volleyball, Dodgeball, and various athletic events.
                            </p>
                        )}
                    </motion.div>

                    {/* Two images side by side */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="rounded-xl overflow-hidden"
                        >
                            <img
                                src={img1}
                                alt="Sports Facility 1"
                                className="w-full h-full object-cover"
                            />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.5 }}
                            className="rounded-xl overflow-hidden"
                        >
                            <img
                                src={img2}
                                alt="Sports Facility 2"
                                className="w-full h-full object-cover"
                            />
                        </motion.div>
                    </div>

                </motion.div>
            </section>
        </div>
    );
};

export default Sports;
