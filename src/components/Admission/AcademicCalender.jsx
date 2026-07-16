import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import HeroSection from '../common/components/HeroSection';
import { academicCalendarHero } from '../common/data/heroData';
import { usePage } from '../../hooks/usePublicData';

const AcademicCalender = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-60px" });
    const { data: page } = usePage('academic-calendar');
    const table = page?.status === 'PUBLISHED'
        ? page.sections?.find((s) => s.type === 'table')?.data
        : null;

    return (
        <div className="min-h-screen bg-white">
            <HeroSection {...academicCalendarHero} />

            <motion.section
                ref={ref}
                className="py-16"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
            >
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="overflow-hidden border border-gray-300 rounded-lg shadow-lg"
                    >
                        <div className="overflow-x-auto">
                            {table ? (
                                <table className="w-full border-collapse">
                                    <thead style={{ backgroundColor: '#333b46' }} className="text-white">
                                        <tr>
                                            {table.columns.map((col, i) => (
                                                <th key={i} className="px-4 py-4 text-center font-bold text-sm uppercase tracking-wider border-r border-gray-600 last:border-r-0">{col}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody className="text-gray-800">
                                        {table.rows.map((row, ri) => (
                                            <tr key={ri} className="border-t border-gray-300">
                                                {row.map((cell, ci) => (
                                                    <td key={ci} className="px-4 py-4 text-center border-r border-gray-300 last:border-r-0 whitespace-nowrap">{cell}</td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                            <table className="w-full border-collapse">
                                <thead style={{ backgroundColor: '#333b46' }} className="text-white">
                                    <tr>
                                        <th className="px-4 py-4 text-center font-bold text-sm uppercase tracking-wider border-r border-gray-600">SR. NO</th>
                                        <th className="px-4 py-4 text-center font-bold text-sm uppercase tracking-wider border-r border-gray-600">ACADEMIC YEAR</th>
                                        <th className="px-4 py-4 text-center font-bold text-sm uppercase tracking-wider border-r border-gray-600">SEMESTER</th>
                                        <th className="px-4 py-4 text-center font-bold text-sm uppercase tracking-wider border-r border-gray-600">ACTIVITY</th>
                                        <th className="px-4 py-4 text-center font-bold text-sm uppercase tracking-wider">DURATION</th>
                                    </tr>
                                </thead>
                                <tbody className="text-gray-800">
                                    {/* Entry 1 */}
                                    <tr className="border-t border-gray-300">
                                        <td rowSpan="3" className="px-4 py-4 text-center border-r border-gray-300 font-medium">1</td>
                                        <td rowSpan="3" className="px-4 py-4 text-center border-r border-gray-300 font-medium text-blue-800">2026-27</td>
                                        <td rowSpan="3" className="px-4 py-4 text-center border-r border-gray-300 font-medium">Even Semester <br /> (1st/3rd/5th Semester)</td>
                                        <td className="px-4 py-4 text-center border-r border-gray-300">Academic Term</td>
                                        <td className="px-4 py-4 text-center whitespace-nowrap">15 Dec 2025 - 04 Apr 2026</td>
                                    </tr>
                                    <tr className="border-t border-gray-300">
                                        <td className="px-4 py-4 text-center border-r border-gray-300">First Class Test</td>
                                        <td className="px-4 py-4 text-center whitespace-nowrap">27 Jan 2026 - 29 Jan 2026</td>
                                    </tr>
                                    <tr className="border-t border-gray-300">
                                        <td className="px-4 py-4 text-center border-r border-gray-300">Second Class Test</td>
                                        <td className="px-4 py-4 text-center whitespace-nowrap">30 Mar 2026 - 02 Apr 2026</td>
                                    </tr>

                                    {/* Entry 2 */}
                                    <tr className="border-t border-gray-300">
                                        <td rowSpan="3" className="px-4 py-4 text-center border-r border-gray-300 font-medium">2</td>
                                        <td rowSpan="3" className="px-4 py-4 text-center border-r border-gray-300 font-medium text-blue-800">2026-27</td>
                                        <td rowSpan="3" className="px-4 py-4 text-center border-r border-gray-300 font-medium">Odd Semester <br /> (1st Semester)</td>
                                        <td className="px-4 py-4 text-center border-r border-gray-300">Academic Term</td>
                                        <td className="px-4 py-4 text-center whitespace-nowrap">17 Jul 2025 - 17 Oct 2025</td>
                                    </tr>
                                    <tr className="border-t border-gray-300">
                                        <td className="px-4 py-4 text-center border-r border-gray-300">Second Class Test</td>
                                        <td className="px-4 py-4 text-center whitespace-nowrap">13 Oct 2025 - 15 Oct 2025</td>
                                    </tr>
                                    <tr className="border-t border-gray-300">
                                        <td className="px-4 py-4 text-center border-r border-gray-300">First Class Test</td>
                                        <td className="px-4 py-4 text-center whitespace-nowrap">08 Sep 2025 - 10 Sep 2025</td>
                                    </tr>

                                    {/* Entry 3 */}
                                    <tr className="border-t border-gray-300">
                                        <td rowSpan="3" className="px-4 py-4 text-center border-r border-gray-300 font-medium">3</td>
                                        <td rowSpan="3" className="px-4 py-4 text-center border-r border-gray-300 font-medium text-blue-800">2026-27</td>
                                        <td rowSpan="3" className="px-4 py-4 text-center border-r border-gray-300 font-medium">Odd Semester <br /> (3rd/5th Semester)</td>
                                        <td className="px-4 py-4 text-center border-r border-gray-300">Academic Term</td>
                                        <td className="px-4 py-4 text-center whitespace-nowrap">01 Jul 2025 - 17 Oct 2025</td>
                                    </tr>
                                    <tr className="border-t border-gray-300">
                                        <td className="px-4 py-4 text-center border-r border-gray-300">First Class Test</td>
                                        <td className="px-4 py-4 text-center whitespace-nowrap">11 Aug 2025 - 13 Aug 2025</td>
                                    </tr>
                                    <tr className="border-t border-gray-300">
                                        <td className="px-4 py-4 text-center border-r border-gray-300">Second Class Test</td>
                                        <td className="px-4 py-4 text-center whitespace-nowrap">13 Oct 2025 - 15 Oct 2025</td>
                                    </tr>
                                </tbody>
                            </table>
                            )}
                        </div>
                    </motion.div>
                </div>
            </motion.section>
        </div>
    );
};

export default AcademicCalender;
