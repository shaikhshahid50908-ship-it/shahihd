import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

const LOOKS = [
  { id: 1, img: "/images/hero-1.png", category: "casual", tag: "Spring Collection" },
  { id: 2, img: "/images/lookbook-formal.png", category: "formal", tag: "Evening Wear" },
  { id: 3, img: "/images/lookbook-casual.png", category: "streetwear", tag: "Urban Essentials" },
  { id: 4, img: "/images/women-traditional.png", category: "women", tag: "Traditional Modern" },
  { id: 5, img: "/images/men-outerwear.png", category: "men", tag: "Outerwear Focus" },
  { id: 6, img: "/images/trend-old-money.png", category: "seasonal", tag: "Summer Linen" },
  { id: 7, img: "/images/hero-2.png", category: "formal", tag: "Modern Tailoring" },
  { id: 8, img: "/images/hero-3.png", category: "women", tag: "Silhouettes" },
];

const CATEGORIES = ["all", "men", "women", "casual", "formal", "streetwear", "seasonal"];

export default function Lookbook() {
  const [filter, setFilter] = useState("all");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredLooks = filter === "all" ? LOOKS : LOOKS.filter(look => look.category === filter);

  return (
    <div className="w-full pb-24 min-h-screen bg-background">
      <section className="pt-24 pb-12 text-center px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif text-5xl md:text-7xl mb-6"
        >
          Lookbook
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12"
        >
          A curated gallery of our latest styling inspiration.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto"
        >
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 text-sm uppercase tracking-wider transition-colors border ${
                filter === cat 
                  ? "bg-primary text-primary-foreground border-primary" 
                  : "bg-transparent text-foreground border-border hover:border-primary"
              }`}
              data-testid={`filter-${cat}`}
            >
              {cat}
            </button>
          ))}
        </motion.div>
      </section>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8">
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          <AnimatePresence>
            {filteredLooks.map((look) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={look.id}
                className="break-inside-avoid relative group cursor-pointer overflow-hidden bg-muted"
                onClick={() => setSelectedImage(look.img)}
                data-testid={`lookbook-item-${look.id}`}
              >
                <img 
                  src={look.img} 
                  alt={look.tag}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="text-center text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <ZoomIn className="w-8 h-8 mx-auto mb-2" />
                    <span className="text-sm uppercase tracking-widest font-medium">{look.tag}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-foreground hover:text-primary transition-colors"
              onClick={() => setSelectedImage(null)}
              data-testid="lightbox-close"
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage}
              className="max-w-full max-h-[90vh] object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
