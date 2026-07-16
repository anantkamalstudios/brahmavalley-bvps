import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import HeroSection from '../common/components/HeroSection';
import { feesHero } from '../common/data/heroData';
import { usePage } from '../../hooks/usePublicData';

const primaryFees = [
    { section: "PRE-PRIMAR", registrationFee: "500/-", tuitionFee: "15000/-" },
    { section: "1st TO 4th", registrationFee: "500/-", tuitionFee: "17000/-" },
    { section: "5th TO 8th", registrationFee: "500/-", tuitionFee: "24000/-" },
];

const hostelFees = [
    { section: "1st TO 8th", registrationFee: "500/-", totalFee: "84000/-" },
];

const tableHeaderClass = "px-6 py-4 text-center font-semibold text-sm uppercase tracking-wider text-white";
const tableCellClass = "px-6 py-4 text-center text-sm md:text-base text-gray-800 border border-gray-200";

const CmsTable = ({ heading, columns, rows, delay, isInView }) => (
    <motion.section
        className="mb-20"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay }}
    >
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8">
            {heading}
        </h2>
        <div className="overflow-x-auto border border-gray-200">
            <table className="w-full">
                <thead>
                    <tr style={{ backgroundColor: '#3a3f4b' }}>
                        {columns.map((col, i) => (
                            <th key={i} className={tableHeaderClass}>{col}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, ri) => (
                        <tr key={ri}>
                            {row.map((cell, ci) => (
                                <td key={ci} className={tableCellClass}>{cell}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </motion.section>
);

const FeesStructure = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-60px" });
    const { data: page } = usePage('fees-structure');
    const cmsTables = page?.status === 'PUBLISHED'
        ? page.sections?.filter((s) => s.type === 'table')
        : null;

    return (
        <div>
            <HeroSection {...feesHero} />

            <div ref={ref} className="bg-white py-16">
                <div className="max-w-5xl mx-auto px-6">

                    {cmsTables?.length ? (
                        cmsTables.map((s, i) => (
                            <CmsTable
                                key={s.id || i}
                                heading={s.data.heading}
                                columns={s.data.columns}
                                rows={s.data.rows}
                                delay={i * 0.15}
                                isInView={isInView}
                            />
                        ))
                    ) : (
                        <>
                            {/* ── Primary Section Fee Structure ── */}
                            <motion.section
                                className="mb-20"
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6 }}
                            >
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8">
                                    Primary Section Fee Structure
                                </h2>

                                <div className="overflow-x-auto border border-gray-200">
                                    <table className="w-full">
                                        <thead>
                                            <tr style={{ backgroundColor: '#3a3f4b' }}>
                                                <th className={tableHeaderClass}>Section</th>
                                                <th className={tableHeaderClass}>Registration Fee</th>
                                                <th className={tableHeaderClass}>Tution Fee</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {primaryFees.map((row, i) => (
                                                <motion.tr
                                                    key={i}
                                                    initial={{ opacity: 0 }}
                                                    animate={isInView ? { opacity: 1 } : {}}
                                                    transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                                                >
                                                    <td className={tableCellClass}>{row.section}</td>
                                                    <td className={tableCellClass}>{row.registrationFee}</td>
                                                    <td className={tableCellClass}>{row.tuitionFee}</td>
                                                </motion.tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </motion.section>

                            {/* ── Hostel Fee Structure ── */}
                            <motion.section
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.3 }}
                            >
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8">
                                    Hostel Fee Structure
                                </h2>

                                <div className="overflow-x-auto border border-gray-200">
                                    <table className="w-full">
                                        <thead>
                                            <tr style={{ backgroundColor: '#3a3f4b' }}>
                                                <th className={tableHeaderClass}>Section</th>
                                                <th className={tableHeaderClass}>Registration Fee</th>
                                                <th className={tableHeaderClass}>Total Fee</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {hostelFees.map((row, i) => (
                                                <motion.tr
                                                    key={i}
                                                    initial={{ opacity: 0 }}
                                                    animate={isInView ? { opacity: 1 } : {}}
                                                    transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
                                                >
                                                    <td className={tableCellClass}>{row.section}</td>
                                                    <td className={tableCellClass}>{row.registrationFee}</td>
                                                    <td className={tableCellClass}>{row.totalFee}</td>
                                                </motion.tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </motion.section>
                        </>
                    )}

                </div>
            </div>
        </div>
    );
};

export default FeesStructure;
