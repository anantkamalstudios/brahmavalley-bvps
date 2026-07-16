import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FiMail, FiPhone, FiGlobe } from "react-icons/fi";
import { MdChevronRight } from "react-icons/md";
import { useSettings } from "../../hooks/usePublicData";

const quickLinks = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/chairman-desk" },
    { label: "Academic Achievement", to: "/academics-achievements" },
    { label: "Celebrations", to: "/ganesh-utsav" },
    { label: "Activities", to: "/ganesh-idol-making-activity" },
];

const additionalLinks = [
    { label: "Admission", to: "/admission/admission-form" },
    { label: "Terms & Conditions", to: "#" },
    { label: "Privacy Policy", to: "#" },
    { label: "Contact Us", to: "/contact" },
];

const Footer = () => {
    const { data: settings } = useSettings();
    const links1 = settings?.footerQuickLinks?.length ? settings.footerQuickLinks : quickLinks;
    const links2 = settings?.footerAdditionalLinks?.length ? settings.footerAdditionalLinks : additionalLinks;
    const contact = settings?.contact;
    const email = contact?.email || "bvpsprimaryoffice@gmail.com";
    const phonePrimary = contact?.phonePrimary || "+91 9011226688";
    const phoneSecondary = contact?.phoneSecondary || "+91 7720931750";
    const website = contact?.website || "www.brahmavalley.com";
    const copyright = settings?.general?.copyright || "© 2026 Brahma Valley University. All rights reserved.";

    return (
        <footer className="bg-[#1a1a1a] text-white pt-14 pb-6">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

                {/* Top Grid — 3 columns */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-6">Quick Links</h3>
                        <ul className="space-y-3 text-[15px] text-gray-300">
                            {links1.map((link) => (
                                <li key={link.label} className="flex items-center gap-2">
                                    <MdChevronRight className="text-white flex-shrink-0" />
                                    <Link to={link.to} className="hover:text-white transition">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Additional Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-6">Additional Links</h3>
                        <ul className="space-y-3 text-[15px] text-gray-300">
                            {links2.map((link) => (
                                <li key={link.label} className="flex items-center gap-2">
                                    <MdChevronRight className="text-white flex-shrink-0" />
                                    <Link to={link.to} className="hover:text-white transition">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-bold mb-6">Contact Info</h3>
                        <ul className="space-y-4 text-[15px] text-gray-300">
                            <li className="flex items-center gap-3">
                                <FiMail className="flex-shrink-0" />
                                <span>{email}</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <FiPhone className="flex-shrink-0 mt-0.5" />
                                <span className="flex flex-col gap-1">
                                    <span>{phonePrimary}</span>
                                    <span>{phoneSecondary}</span>
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FiGlobe className="flex-shrink-0" />
                                <span>{website}</span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Section */}
                <div className="border-t border-white/20 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-gray-400 text-center md:text-left">
                        {copyright}
                    </p>

                    {/* Social Icons */}
                    <div className="flex gap-3">
                        <a href="#" className="bg-white/10 p-2.5 rounded-full hover:bg-white/20 transition">
                            <FaFacebookF className="w-4 h-4" />
                        </a>
                        <a href="#" className="bg-white/10 p-2.5 rounded-full hover:bg-white/20 transition">
                            <FaTwitter className="w-4 h-4" />
                        </a>
                        <a href="#" className="bg-white/10 p-2.5 rounded-full hover:bg-white/20 transition">
                            <FaInstagram className="w-4 h-4" />
                        </a>
                        <a href="#" className="bg-white/10 p-2.5 rounded-full hover:bg-white/20 transition">
                            <FaLinkedinIn className="w-4 h-4" />
                        </a>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;