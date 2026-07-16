import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import HeroSection from '../common/components/HeroSection';
import { eligibilityHero } from '../common/data/heroData';
import { usePage } from '../../hooks/usePublicData';

const EligibilityCard = ({ title, points, numbered, delay }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-60px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay }}
            className="bg-white rounded-lg shadow-md border border-gray-200 px-10 py-8 mb-6"
        >
            <h2 className="text-2xl font-bold text-gray-900 mb-5">{title}</h2>

            {numbered ? (
                <ol className="space-y-3">
                    {points.map((point, index) => (
                        <li key={index} className="text-gray-700 text-sm md:text-base pl-4">
                            {index + 1})&nbsp;&nbsp;{point}
                        </li>
                    ))}
                </ol>
            ) : (
                <ul className="space-y-3">
                    {points.map((point, index) => (
                        <li key={index} className="flex items-start text-gray-700 text-sm md:text-base">
                            <span className="mr-3 mt-0.5 text-gray-700 flex-shrink-0">•</span>
                            <span dangerouslySetInnerHTML={{ __html: point }} />
                        </li>
                    ))}
                </ul>
            )}
        </motion.div>
    );
};

const CmsCard = ({ heading, html, delay }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-60px" });
    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay }}
            className="bg-white rounded-lg shadow-md border border-gray-200 px-10 py-8 mb-6"
        >
            <h2 className="text-2xl font-bold text-gray-900 mb-5">{heading}</h2>
            <div
                className="space-y-3 text-gray-700 text-sm md:text-base [&_ol]:list-decimal [&_ol]:list-inside [&_ol]:space-y-2 [&_ul]:space-y-2"
                dangerouslySetInnerHTML={{ __html: html }}
            />
        </motion.div>
    );
};

const Eligibility = () => {
    const { data: page } = usePage('eligibility');
    const cmsSections = page?.status === 'PUBLISHED'
        ? page.sections?.filter((s) => s.type === 'richtext')
        : null;

    const eligibilityData = [
        {
            title: "Eligibility Criteria For 1st Standard",
            numbered: false,
            points: [
                "<strong>Age:</strong><br/>The child must have completed 6 years of age by December 31st of the year of admission.",
                "<strong>Birthdate:</strong><br/>For the 2026-27 academic year, a child born between December 31, 2019, and December 31, 2020, would be eligible for Class 1.",

            ],
        },
        {
            title: "For 2nd and Onwards Require Documents",
            numbered: true,
            points: [
                "School Leaving Certificate.",
                "Cumulative Record & Mark Sheet.",
                "Updated Aadhar Card of Child and Parents.",
                "2 Photo Graph of Child & Parents.",
                "Medical Fitness Certificate. (Residential Student)",
            ],
        },
    ];

    return (
        <div className="min-h-screen bg-gray-100">
            <HeroSection {...eligibilityHero} />

            <div className="max-w-5xl mx-auto px-4 py-12">
                {cmsSections?.length ? (
                    cmsSections.map((s, index) => (
                        <CmsCard key={s.id || index} heading={s.data.heading} html={s.data.html} delay={index * 0.1} />
                    ))
                ) : (
                    eligibilityData.map((item, index) => (
                        <EligibilityCard
                            key={index}
                            title={item.title}
                            points={item.points}
                            numbered={item.numbered}
                            delay={index * 0.1}
                        />
                    ))
                )}
            </div>
        </div>
    );
};

export default Eligibility;
