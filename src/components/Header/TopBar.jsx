import React from 'react';
import { Link } from 'react-router-dom';
import whatsapp from "/social-icons/wp.jpg";
import three from "/social-icons/360.jpg";
import fb from "/social-icons/fb.jpg";
import insta from "/social-icons/ig.jpg";
import linkedin from "/social-icons/id.jpg";
import youtube from "/social-icons/yt.jpg";
import { useSettings } from "../../hooks/usePublicData";

const socialIcons = [
    { src: whatsapp, alt: "WhatsApp" },
    { src: three, alt: "360" },
    { src: fb, alt: "Facebook" },
    { src: insta, alt: "Instagram" },
    { src: linkedin, alt: "LinkedIn" },
    { src: youtube, alt: "YouTube" },
];

const TopBar = () => {
    const { data: settings } = useSettings();
    const topBar = settings?.topBar;

    const brochureLabel = topBar?.brochureLabel || "Download E-Brochures";
    const brochureLink = topBar?.brochureLink || "#";
    const admissionLabel = topBar?.admissionLabel || "Admission";
    const admissionLink = topBar?.admissionLink || "/admission/admission-form";
    const connectLabel = topBar?.connectLabel || "Get Connected";
    const icons = topBar?.socials?.length
        ? topBar.socials.map((s, i) => ({ src: s.icon || socialIcons[i]?.src, alt: s.label, url: s.url }))
        : socialIcons.map((s) => ({ ...s, url: "#" }));

    return (
        <div className="w-full bg-[#4B8E3F] text-white text-[13px]">

            {/* ── Desktop ── */}
            <div className="hidden md:flex container mx-auto px-4 lg:px-8 py-1.5 justify-between items-center">
                <ul className="flex items-center gap-6 list-none m-0 p-0">
                    <li>
                        <Link
                            to={brochureLink}
                            target="_blank"
                            className="hover:text-green-200 transition-colors font-medium flex items-center gap-1.5"
                        >
                            <span className="w-1 h-1 rounded-full bg-white inline-block" />
                            {brochureLabel}
                        </Link>
                    </li>
                    <li>
                        <Link
                            to={admissionLink}
                            className="hover:text-green-200 transition-colors font-medium flex items-center gap-1.5"
                        >
                            <span className="w-1 h-1 rounded-full bg-white inline-block" />
                            {admissionLabel}
                        </Link>
                    </li>
                </ul>

                <ul className="flex items-center gap-3 list-none m-0 p-0">
                    <li>
                        <span className="font-bold uppercase tracking-wider text-white text-[13px]">
                            {connectLabel}
                        </span>
                    </li>
                    {icons.map((item, idx) => (
                        <li key={idx}>
                            <a href={item.url || "#"} target="_blank" rel="noopener noreferrer"
                                className="block w-5 h-5 rounded overflow-hidden hover:scale-125 transition-transform">
                                <img src={item.src} alt={item.alt} className="w-full h-full object-cover" />
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            {/* ── Mobile ── */}
            <div className="flex md:hidden items-center justify-between px-3 py-1.5 gap-2">
                {/* Left: two links stacked */}
                <div className="flex flex-col gap-0.5 text-[11px] font-medium leading-tight">
                    <Link to={brochureLink} target="_blank"
                        className="hover:text-green-200 transition-colors whitespace-nowrap">
                        {brochureLabel}
                    </Link>
                    <Link to={admissionLink}
                        className="hover:text-green-200 transition-colors whitespace-nowrap">
                        {admissionLabel}
                    </Link>
                </div>

                {/* Right: GET CONNECTED + icons */}
                <div className="flex items-center gap-1.5 flex-shrink-0">
                    <span className="font-bold uppercase text-[10px] tracking-wide whitespace-nowrap">
                        {connectLabel}
                    </span>
                    {/* Show only WhatsApp and 360 on mobile to avoid overflow */}
                    {icons.slice(0, 2).map((item, idx) => (
                        <a key={idx} href={item.url || "#"} target="_blank" rel="noopener noreferrer"
                            className="block w-5 h-5 rounded overflow-hidden flex-shrink-0">
                            <img src={item.src} alt={item.alt} className="w-full h-full object-cover" />
                        </a>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default TopBar;