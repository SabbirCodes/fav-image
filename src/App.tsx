import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ImageCard } from './components/ImageCard';
import { AddImageModal } from './components/AddImageModal';
import { ImageViewer } from './components/ImageViewer';
import { ConfirmModal } from './components/ConfirmModal';
import type { ImageItem } from './types';
import { motion } from 'framer-motion';
import * as db from './services/storage';

const App: React.FC = () => {
  // --- State ---
  const [images, setImages] = useState<ImageItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  
  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null);
  
  // Delete Confirmation State
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [imageToDelete, setImageToDelete] = useState<string | null>(null);

  // --- Initialization ---
  useEffect(() => {
    const init = async () => {
      db.initDatabase();
      await refreshImages();
      setIsLoading(false);
    };
    init();
  }, []);

  // Refresh images helper
  const refreshImages = async () => {
    const fetched = await db.getImages();
    setImages(fetched);
  };

  // --- Image Actions ---
  const handleAddImage = async (url: string, title: string, description: string) => {
    const newImage: ImageItem = {
      id: crypto.randomUUID(),
      url,
      title,
      description,
      createdAt: Date.now(),
    };
    await db.addImage(newImage);
    await refreshImages();
  };

  // Open delete modal
  const requestDelete = (id: string) => {
    setImageToDelete(id);
    setIsDeleteModalOpen(true);
  };

  // Actually perform delete
  const confirmDelete = async () => {
    if (imageToDelete) {
      await db.deleteImage(imageToDelete);
      await refreshImages();
      
      // If the deleted image was currently open in viewer, close it
      if (selectedImage?.id === imageToDelete) {
        setSelectedImage(null);
      }
      
      setImageToDelete(null);
      setIsDeleteModalOpen(false);
    }
  };

  // Filter images based on search query
  const filteredImages = images.filter(img => {
    const query = searchQuery.toLowerCase();
    return (
      img.title.toLowerCase().includes(query) ||
      (img.description && img.description.toLowerCase().includes(query))
    );
  });

  return (
    <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-gray-100 transition-colors font-sans pb-10">
      <Navbar 
        onAddClick={() => setIsAddModalOpen(true)}
        onSearch={setSearchQuery}
      />

      <main className="max-w-8xl mx-auto px-4 py-6">

        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="flex flex-col items-center gap-3">
              <svg className="animate-spin h-8 w-8 text-red-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <p className="text-sm text-gray-500">Loading library...</p>
            </div>
          </div>
        ) : filteredImages.length === 0 ? (
           <div className="flex flex-col items-center justify-center py-20 text-center">
             <div className="bg-gray-100 dark:bg-gray-900 p-6 rounded-full mb-4">
               <motion.div 
                 animate={{ rotate: [0, 10, -10, 0] }}
                 transition={{ repeat: Infinity, duration: 5, repeatDelay: 2 }}
                 className="text-4xl"
               >
                 {searchQuery ? '🔍' : '🗃️'}
               </motion.div>
             </div>
             <h3 className="text-xl font-semibold mb-2">
               {searchQuery ? `No results for "${searchQuery}"` : 'No images yet'}
             </h3>
             <p className="text-gray-500 max-w-sm mb-6">
               {searchQuery 
                 ? "Try checking your spelling or using different keywords." 
                 : "Your collection is empty. Add your first image link!"}
             </p>
             {!searchQuery && (
               <button 
                onClick={() => setIsAddModalOpen(true)}
                className="bg-neutral-800 text-white px-6 py-3 rounded-full font-medium hover:bg-neutral-700 transition-colors"
               >
                 Add Image
               </button>
             )}
           </div>
        ) : (
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
            {filteredImages.map(img => (
              <ImageCard 
                key={img.id} 
                image={img} 
                onOpen={setSelectedImage}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modals */}
      <AddImageModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onAdd={handleAddImage}
      />

      <ImageViewer 
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
        onDelete={requestDelete}
      />
      
      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        title="Delete Image"
        message="Are you sure you want to remove this image from your library? This action cannot be undone."
      />
    </div>
  );
};

export default App;