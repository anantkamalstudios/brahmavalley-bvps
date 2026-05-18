import React from 'react';

const InfoBar = () => {
    return (
        <div className="bg-white py-4">
            <div className="container mx-auto px-4 text-center">

                {/* Line 1: Mandal name — small uppercase bold */}
                <p className="text-xs md:text-sm font-bold tracking-widest uppercase text-gray-900 mb-0.5">
                    Nashik Gramin Shikshan Prasarak Mandal's
                </p>

                {/* Line 2: BRAHMA VALLEY — medium-large green bold */}
                <h1 className="font-extrabold text-2xl md:text-3xl text-[#4B8E3F] tracking-wide uppercase leading-tight mb-0.5">
                    Brahma Valley
                </h1>

                {/* Line 3: PUBLIC SCHOOL & JUNIOR COLLEGE — red bold, slightly smaller */}
                <h2 className="font-extrabold text-lg md:text-xl text-red-600 uppercase tracking-wide leading-tight mb-2">
                    Public School &amp; Junior College
                </h2>

                {/* Line 4: Approved by */}
                <p className="text-xs md:text-sm text-gray-700 mb-0.5">
                    Approved By Maharashtra State Board Secondary &amp; Higher secondary Nashik(Pune).
                </p>

                {/* Line 5: UDISE & INDEX */}
                <p className="text-xs md:text-sm text-gray-800">
                    <strong>UDISE No:</strong> 27201400608 &nbsp;|&nbsp; <strong>INDEX No:</strong> S.13.14.032 &amp; J.13.14.004
                </p>

            </div>
        </div>
    );
};

export default InfoBar;