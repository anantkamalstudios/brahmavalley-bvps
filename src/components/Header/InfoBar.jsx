import React from 'react';
import { useSettings } from "../../hooks/usePublicData";

const InfoBar = () => {
    const { data: settings } = useSettings();
    const general = settings?.general;

    const orgName = general?.orgName || "Nashik Gramin Shikshan Prasarak Mandal's";
    const collegeName = general?.collegeName || "Brahma Valley";
    const collegeNameSub = general?.collegeNameSub || "Public School & Junior College";
    const approvalLine = general?.approvalLine || "Approved By Maharashtra State Board Secondary & Higher secondary Nashik(Pune).";
    const udiseNo = general?.udiseNo || "27201400608";
    const indexNo = general?.indexNo || "S.13.14.032 & J.13.14.004";

    return (
        <div className="bg-white py-4">
            <div className="container mx-auto px-4 text-center">

                {/* Line 1: Mandal name — small uppercase bold */}
                <p className="text-xs md:text-sm font-bold tracking-widest uppercase text-gray-900 mb-0.5">
                    {orgName}
                </p>

                {/* Line 2: BRAHMA VALLEY — medium-large green bold */}
                <h1 className="font-extrabold text-2xl md:text-3xl text-[#4B8E3F] tracking-wide uppercase leading-tight mb-0.5">
                    {collegeName}
                </h1>

                {/* Line 3: PUBLIC SCHOOL & JUNIOR COLLEGE — red bold, slightly smaller */}
                <h2 className="font-extrabold text-lg md:text-xl text-red-600 uppercase tracking-wide leading-tight mb-2">
                    {collegeNameSub}
                </h2>

                {/* Line 4: Approved by */}
                <p className="text-xs md:text-sm text-gray-700 mb-0.5">
                    {approvalLine}
                </p>

                {/* Line 5: UDISE & INDEX */}
                <p className="text-xs md:text-sm text-gray-800">
                    <strong>UDISE No:</strong> {udiseNo} &nbsp;|&nbsp; <strong>INDEX No:</strong> {indexNo}
                </p>

            </div>
        </div>
    );
};

export default InfoBar;