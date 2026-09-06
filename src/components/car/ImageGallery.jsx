import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

export default function ImageGallery({ images = [], carName = "Vehicle" }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const fallbackImages = [
    "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1400&q=80",
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80"
  ];

  const gallery = images.length > 0 ? images : fallbackImages;

  const nextImage = (e) => {
    e?.stopPropagation();
    setSelectedIndex((prev) => (prev + 1) % gallery.length);
  };

  const prevImage = (e) => {
    e?.stopPropagation();
    setSelectedIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  return (
    <div className="space-y-3">
      {/* Main Large Display */}
      <div
        onClick={() => setLightboxOpen(true)}
        className="relative aspect-[16/9] md:aspect-[21/10] rounded-2xl overflow-hidden bg-dark-950 border border-white/10 shadow-2xl cursor-pointer group"
      >
        <img
          src={gallery[selectedIndex]}
          alt={`${carName} photo ${selectedIndex + 1}`}
          className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-dark-950/60 via-transparent to-transparent pointer-events-none" />

        {/* Navigation Arrows */}
        {gallery.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-dark-900/80 border border-white/15 text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-dark-800"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-dark-900/80 border border-white/15 text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-dark-800"
              aria-label="Next Image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Bottom indicator & zoom trigger */}
        <div className="absolute bottom-3 right-3 flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-lg bg-dark-900/80 border border-white/10 text-xs font-mono text-white backdrop-blur-md">
            {selectedIndex + 1} / {gallery.length}
          </span>
          <button
            onClick={() => setLightboxOpen(true)}
            className="p-1.5 rounded-lg bg-dark-900/80 border border-white/10 text-white backdrop-blur-md hover:text-cyan-400 transition-colors"
            title="Expand Lightbox"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Thumbnail Strip */}
      {gallery.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1">
          {gallery.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedIndex(idx)}
              className={`relative aspect-[16/10] w-24 sm:w-28 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                selectedIndex === idx
                  ? 'border-cyan-400 scale-105 shadow-glow-cyan'
                  : 'border-white/10 opacity-60 hover:opacity-100 hover:border-white/30'
              }`}
            >
              <img
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-950/95 backdrop-blur-2xl">
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-5 right-5 p-2.5 rounded-full bg-dark-900 border border-white/15 text-white hover:text-cyan-400 z-10 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative max-w-5xl w-full max-h-[85vh] flex items-center justify-center">
              <motion.img
                key={selectedIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                src={gallery[selectedIndex]}
                alt={carName}
                className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl border border-white/10"
              />

              {gallery.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-2 sm:left-4 p-3 rounded-full bg-dark-900/80 border border-white/15 text-white hover:bg-dark-800 transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-2 sm:right-4 p-3 rounded-full bg-dark-900/80 border border-white/15 text-white hover:bg-dark-800 transition-colors"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
