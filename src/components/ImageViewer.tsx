import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Download, Check } from "lucide-react";

interface ImageItem {
  id: string;
  url: string;
  title: string;
  description?: string;
  createdAt: number | string;
}

interface ImageViewerProps {
  image: ImageItem | null;
  onClose: () => void;
  onDelete: (id: string) => void;
}

export const ImageViewer: React.FC<ImageViewerProps> = ({
  image,
  onClose,
  onDelete,
}) => {
  const [isDownloading, setIsDownloading] = React.useState(false);
  const [downloaded, setDownloaded] = React.useState(false);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (image) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [image, onClose]);

  if (!image) return null;

  const handleDownload = async () => {
    setIsDownloading(true);

    try {
      const response = await fetch(image.url);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${image.title}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 2000);
    } catch (error) {
      console.error("Download failed:", error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 bg-black/95"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="image-title"
      >
        {/* Close button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          onClick={onClose}
          className="fixed top-4 left-4 z-50 p-2.5 bg-white/20 text-white/70 hover:text-white hover:bg-white/40 rounded-full transition-all hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-white/50"
          aria-label="Close viewer"
        >
          <X size={24} />
        </motion.button>

        <div className="h-full flex items-center justify-center p-4 sm:p-8">
          <motion.div
            layoutId={`image-${image.id}`}
            className="w-full max-w-7xl h-full max-h-[90vh] flex flex-col sm:flex-row gap-0 sm:gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image Section */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="flex-1 flex items-center justify-center min-h-0"
            >
              <img
                src={image.url}
                alt={image.title}
                className="max-h-full max-w-full object-contain rounded-lg shadow-2xl"
              />
            </motion.div>

            {/* Info Panel */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="w-full sm:w-80 flex flex-col bg-white dark:bg-neutral-900 rounded-lg overflow-hidden shadow-xl"
            >
              {/* Header */}
              <div className="p-5 border-b border-gray-100 dark:border-gray-800">
                <h2
                  id="image-title"
                  className="text-lg font-semibold text-gray-900 dark:text-white mb-1"
                >
                  {image.title}
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {new Date(image.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>

              {/* Description */}
              <div className="flex-1 p-5 overflow-y-auto">
                {image.description ? (
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {image.description}
                  </p>
                ) : (
                  <p className="text-sm text-gray-400 dark:text-gray-500 italic">
                    No description
                  </p>
                )}
              </div>

              {/* Actions */}
              <div className="p-5 border-t border-gray-100 dark:border-gray-800 flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleDownload}
                  disabled={isDownloading}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg transition-colors text-sm font-medium focus:outline-none"
                  aria-label="Download image"
                >
                  {downloaded ? (
                    <>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 30,
                        }}
                      >
                        <Check size={16} />
                      </motion.div>
                      Downloaded
                    </>
                  ) : (
                    <>
                      <motion.div
                        animate={isDownloading ? { y: [0, -3, 0] } : {}}
                        transition={{
                          repeat: isDownloading ? Infinity : 0,
                          duration: 0.6,
                        }}
                      >
                        <Download size={16} />
                      </motion.div>
                      {isDownloading ? "Downloading..." : "Download"}
                    </>
                  )}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    onDelete(image.id);
                  }}
                  className="px-4 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-red-600 dark:text-red-400 rounded-lg transition-colors focus:outline-none"
                  aria-label="Delete image"
                >
                  <Trash2 size={16} />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
