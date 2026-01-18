import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

interface Photo {
  src: string;
  alt: string;
  category: "majestic" | "derpy" | "sleepy" | "all";
}

interface PhotoGalleryProps {
  photos: Photo[];
}

export default function PhotoGallery({ photos }: PhotoGalleryProps) {
  const [filter, setFilter] = useState<string>("all");
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const filters = [
    { id: "all", label: "All", icon: "🌟" },
    { id: "majestic", label: "Majestic", icon: "👑" },
    { id: "derpy", label: "Derpy", icon: "🤪" },
    { id: "sleepy", label: "Sleepy", icon: "😴" },
  ];

  const filteredPhotos =
    filter === "all"
      ? photos
      : photos.filter((p) => p.category === filter);

  const openLightbox = (photo: Photo) => {
    setSelectedPhoto(photo);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.5 },
      colors: ["#ffd700", "#ec4899", "#9333ea"],
    });
  };

  // Placeholder photos if none provided
  const displayPhotos =
    photos.length > 0
      ? filteredPhotos
      : Array(6)
          .fill(null)
          .map((_, i) => ({
            src: "",
            alt: `Gary photo ${i + 1}`,
            category: ["majestic", "derpy", "sleepy"][i % 3] as Photo["category"],
          }));

  return (
    <section className="py-20 px-4">
      <motion.h2
        className="font-[Bangers] text-5xl md:text-6xl text-center mb-4 text-gradient"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        GALLERY OF GREATNESS
      </motion.h2>
      <motion.p
        className="font-[Nunito] text-xl text-purple-300 text-center mb-8 max-w-2xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        viewport={{ once: true }}
      >
        Every photo is a masterpiece, every pose a blessing
      </motion.p>

      {/* Filter buttons */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {filters.map((f) => (
          <motion.button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`font-[Nunito] font-bold px-6 py-3 rounded-full transition-all ${
              filter === f.id
                ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white"
                : "bg-purple-900/50 text-purple-200 hover:bg-purple-800/50"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {f.icon} {f.label}
          </motion.button>
        ))}
      </div>

      {/* Photo grid */}
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          layout
        >
          <AnimatePresence>
            {displayPhotos.map((photo, index) => (
              <motion.div
                key={`${photo.alt}-${index}`}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className="relative group cursor-pointer"
                onClick={() => photo.src && openLightbox(photo)}
              >
                <div className="aspect-square rounded-2xl overflow-hidden border-4 border-purple-500/30 group-hover:border-pink-500/50 transition-all">
                  {photo.src ? (
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-purple-800 to-pink-800 flex items-center justify-center">
                      <div className="text-center">
                        <span className="text-6xl block mb-2">📸</span>
                        <span className="font-[Nunito] text-purple-200">
                          Add Gary photos!
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-purple-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
                  <span className="font-[Nunito] text-white text-lg">
                    Click to admire ✨
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.img
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl"
              initial={{ scale: 0.5, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.5, rotate: 10 }}
            />
            <button
              className="absolute top-4 right-4 text-white text-4xl hover:scale-110 transition-transform"
              onClick={() => setSelectedPhoto(null)}
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
