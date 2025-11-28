import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Link as LinkIcon, AlignLeft } from 'lucide-react';

interface AddImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (url: string, title: string, description: string, type: 'url') => void;
}

export const AddImageModal: React.FC<AddImageModalProps> = ({
  isOpen,
  onClose,
  onAdd,
}) => {
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!url || !title) {
      setError('Please fill in the URL and Title fields');
      return;
    }

    try {
      new URL(url);
    } catch (_) {
      setError('Please enter a valid URL (e.g., https://example.com/image.jpg)');
      return;
    }

    onAdd(url, title, description, 'url');
    resetAndClose();
  };

  const resetAndClose = () => {
    setUrl('');
    setTitle('');
    setDescription('');
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="relative w-full max-w-lg bg-neutral-900 text-neutral-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >

            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-neutral-800">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-neutral-800 rounded-full text-white">
                  <LinkIcon size={20} />
                </div>
                <h2 className="text-xl font-bold">Save Image</h2>
              </div>

              <button
                onClick={resetAndClose}
                className="p-2 rounded-full hover:bg-neutral-800 transition-colors"
              >
                <X className="w-6 h-6 text-neutral-400" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto">

              {error && (
                <div className="mb-4 p-3 bg-red-900/30 text-red-400 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* URL */}
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Image URL <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="url"
                    required
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-700 bg-neutral-800 text-neutral-200 placeholder-neutral-500 focus:ring-1 focus:ring-neutral-500 outline-none transition-all"
                    autoFocus
                  />
                </div>

                {/* Title */}
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Sunset at the Beach"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-700 bg-neutral-800 text-neutral-200 placeholder-neutral-500 focus:ring-1 focus:ring-neutral-500 outline-none transition-all"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium mb-1">Description</label>
                  <div className="relative">
                    <AlignLeft className="absolute top-3.5 left-3.5 w-5 h-5 text-neutral-500 pointer-events-none" />
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Add a detailed description..."
                      rows={3}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-700 bg-neutral-800 text-neutral-200 placeholder-neutral-500 focus:ring-1 focus:ring-neutral-500 outline-none transition-all resize-none"
                    />
                  </div>
                </div>

                {/* Buttons */}
                <div className="pt-4 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-4 py-2 rounded-xl bg-neutral-800 text-neutral-300 hover:bg-neutral-700 transition-colors"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-neutral-800 text-white font-medium hover:bg-neutral-700 transition-colors"
                  >
                    Save to Library
                  </button>
                </div>

              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
