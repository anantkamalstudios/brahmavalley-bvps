import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa';

const ImageGallery = ({ images, title }) => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    const openModal = (index) => {
        setCurrentIndex(index);
        setSelectedImage(images[index]);
    };

    const closeModal = () => {
        setSelectedImage(null);
    };

    const nextImage = (e) => {
        e.stopPropagation();
        const nextIdx = (currentIndex + 1) % images.length;
        setCurrentIndex(nextIdx);
        setSelectedImage(images[nextIdx]);
    };

    const prevImage = (e) => {
        e.stopPropagation();
        const prevIdx = (currentIndex - 1 + images.length) % images.length;
        setCurrentIndex(prevIdx);
        setSelectedImage(images[prevIdx]);
    };

    if (!images || images.length === 0) {
        return (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 w-fit">
                <p className="text-yellow-800 text-sm">No images found for {title}.</p>
            </div>
        );
    }

    return (
        <div className="w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {images.map((img, index) => (
                    <motion.div
                        key={index}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="cursor-pointer rounded-xl overflow-hidden shadow-lg aspect-square bg-gray-200"
                        onClick={() => openModal(index)}
                    >
                        <img
                            src={img}
                            alt={`${title} - ${index + 1}`}
                            className="w-full h-full object-cover"
                        />
                    </motion.div>
                ))}
            </div>

            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-10"
                        onClick={closeModal}
                    >
                        {/* Close Button */}
                        <button
                            className="absolute top-6 right-6 text-white text-3xl hover:text-gray-300 transition-colors z-[110]"
                            onClick={closeModal}
                        >
                            <FaTimes />
                        </button>

                        {/* Prev Button */}
                        {images.length > 1 && (
                            <button
                                className="absolute left-4 md:left-10 text-white text-4xl hover:text-gray-300 transition-colors z-[110]"
                                onClick={prevImage}
                            >
                                <FaChevronLeft />
                            </button>
                        )}

                        {/* Next Button */}
                        {images.length > 1 && (
                            <button
                                className="absolute right-4 md:right-10 text-white text-4xl hover:text-gray-300 transition-colors z-[110]"
                                onClick={nextImage}
                            >
                                <FaChevronRight />
                            </button>
                        )}

                        {/* Main Image */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            className="relative max-w-full max-h-full flex items-center justify-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img
                                src={selectedImage}
                                alt={title}
                                className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
                            />

                            {/* Counter */}
                            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-white font-medium">
                                {currentIndex + 1} / {images.length}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ImageGallery;
