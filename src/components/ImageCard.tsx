import React, { useState } from "react";
import { motion } from "framer-motion";
import type { ImageItem } from "../types";

interface ImageCardProps {
  image: ImageItem;
  onOpen: (image: ImageItem) => void;
}

export const ImageCard: React.FC<ImageCardProps> = ({ image, onOpen }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      layoutId={`image-${image.id}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2 }}
      className="relative mb-6 break-inside-avoid group rounded-2xl overflow-hidden cursor-zoom-in shadow-sm hover:shadow-xl transition-shadow bg-gray-100 dark:bg-gray-900"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onOpen(image)}
    >
      <img
        src={image.url}
        alt={image.title}
        className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
        onError={(e) => {
          (e.target as HTMLImageElement).src =
            "https://placehold.co/600x400?text=Image+Not+Found";
        }}
      />

      {/* Overlay */}
      <div
        className={`absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent transition-opacity duration-300 flex flex-col justify-end p-4 ${
          isHovered ? "opacity-100" : "opacity-0 md:opacity-0"
        }`}
      >
        <div className="text-white drop-shadow-md">
          <h3 className="font-bold text-sm truncate">{image.title}</h3>
          {image.description && (
            <motion.p
            animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -100 }}
            className="text-sm font-extralight">
              {image.description}
            </motion.p>
          )}
        </div>
      </div>
    </motion.div>
  );
};
