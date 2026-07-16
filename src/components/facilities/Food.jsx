import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import HeroSection from "../common/components/HeroSection";
import { foodHero } from "../common/data/heroData";
import { usePage } from '../../hooks/usePublicData';

const Food = () => {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
    const { data: page } = usePage('food');
    const published = page?.status === 'PUBLISHED' ? page.sections : null;
    const html = published?.find((s) => s.type === 'richtext')?.data?.html;
    const images = published?.filter((s) => s.type === 'image').map((s) => s.data.url) || [];
    const [img1, img2] = images.length ? images : ["/posters/food1.jpg", "/posters/food2.jpg"];

    return (
        <div className="bg-gray-50 min-h-screen">
            <HeroSection {...foodHero} />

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
                        Food Facilities :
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
                                Our school provides nutritious and hygienic meals to support the health and growth of students. The cafeteria offers a variety of healthy options prepared under strict cleanliness standards. Fresh drinking water is available throughout the day. We ensure a safe and comfortable dining environment for all students.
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
                                alt="Food Facility 1"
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
                                alt="Food Facility 2"
                                className="w-full h-full object-cover"
                            />
                        </motion.div>
                    </div>

                </motion.div>
            </section>
        </div>
    );
};

export default Food;
