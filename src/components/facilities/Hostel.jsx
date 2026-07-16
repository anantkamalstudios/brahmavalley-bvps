import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import HeroSection from "../common/components/HeroSection";
import { hostelHero } from "../common/data/heroData";
import { usePage } from '../../hooks/usePublicData';

const Hostel = () => {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
    const { data: page } = usePage('hostel');
    const published = page?.status === 'PUBLISHED' ? page.sections : null;
    const html = published?.find((s) => s.type === 'richtext')?.data?.html;
    const imageUrl = published?.find((s) => s.type === 'image')?.data?.url || "/facilities/Hostel2.jpg";

    return (
        <div className="bg-gray-50 min-h-screen">
            <HeroSection {...hostelHero} />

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
                        Hostel Facility :
                    </motion.h2>

                    {html ? (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="text-gray-700 leading-relaxed mb-6 [&_p]:text-justify [&_p]:mb-4 [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-gray-900 [&_h3]:mb-2 [&_ul]:list-disc [&_ul]:list-outside [&_ul]:pl-5 [&_ul]:mb-4"
                            dangerouslySetInnerHTML={{ __html: html }}
                        />
                    ) : (
                        <>
                            {/* Intro paragraph */}
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.3 }}
                                className="text-gray-700 leading-relaxed text-justify mb-6"
                            >
                                Well-furnished, ventilated hostels are provided separately for girls and boys within the campus. Trained staff ensures the safety, health, and hygiene of students. Each student is provided with a separate bed and cupboard to ensure a comfortable stay.
                            </motion.p>

                            {/* Girls Hostel */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.4 }}
                                className="mb-6"
                            >
                                <h3 className="text-base font-bold text-gray-900 mb-2">Girls Hostel</h3>
                                <ul className="list-disc list-outside pl-5">
                                    <li className="text-gray-700 text-sm">Capacity – 400 Girls</li>
                                </ul>
                            </motion.div>

                            {/* Boys Hostel */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.5 }}
                                className="mb-8"
                            >
                                <h3 className="text-base font-bold text-gray-900 mb-2">Boys Hostel</h3>
                                <ul className="list-disc list-outside pl-5">
                                    <li className="text-gray-700 text-sm">Capacity – 600 Boys</li>
                                </ul>
                            </motion.div>
                        </>
                    )}

                    {/* Single image — half width, left-aligned */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="w-full md:w-1/2 rounded-xl overflow-hidden"
                    >
                        <img
                            src={imageUrl}
                            alt="Hostel Facility"
                            className="w-full h-full object-cover"
                        />
                    </motion.div>

                </motion.div>
            </section>
        </div>
    );
};

export default Hostel;
