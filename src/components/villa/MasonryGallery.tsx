"use client";

import { motion } from "framer-motion";

interface MasonryGalleryProps {
  images: string[];
}

export const MasonryGallery = ({ images }: MasonryGalleryProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="md:col-span-2 lg:col-span-2 row-span-2 rounded-2xl overflow-hidden aspect-[4/3] md:aspect-auto h-full"
      >
        <img src={images[0]} alt="Villa Main Image" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
      </motion.div>
      {images.slice(1, 5).map((img, idx) => (
        <motion.div 
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 * (idx + 1) }}
          className="rounded-2xl overflow-hidden aspect-[4/3]"
        >
          <img src={img} alt={`Villa Image ${idx + 2}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
        </motion.div>
      ))}
    </div>
  );
};
