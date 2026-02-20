import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredId, setHoveredId] = useState(null);

  const products = [
    { id: 1, image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800", category: "Lipstick", label: "Matte Lipstick" },
    { id: 2, image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800", category: "Foundation", label: "Liquid Foundation" },
    { id: 3, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800", category: "Skincare", label: "Skincare Kit" },
    { id: 4, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800", category: "Skincare", label: "Glow Serum" },
    { id: 5, image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800", category: "Makeup", label: "Eyeshadow Palette" },
    { id: 6, image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800", category: "Skincare", label: "Moisturiser" },
    { id: 7, image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800", category: "Makeup", label: "Blush & Bronzer" },
    { id: 8, image: "https://images.unsplash.com/photo-1599733589046-10b0c5a41be8?w=800", category: "Lipstick", label: "Lip Gloss" },
  ];

  const categories = ["All", "Lipstick", "Foundation", "Skincare", "Makeup"];

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-gradient-to-b from-white to-rose-50/40 py-16 px-4 md:px-16">
      {/* ── HEADER ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <span className="inline-block bg-white border border-rose-100 text-rose-500 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 shadow-sm">
          ✦ Lookbook
        </span>
        <h2
          className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Our{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-400">
            Gallery
          </span>
        </h2>
        <p className="text-gray-400 mt-3 text-sm">
          Explore our curated collection of beauty essentials 💄
        </p>
      </motion.div>

      {/* ── FILTER BUTTONS ── */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="flex flex-wrap justify-center gap-3 mb-12"
      >
        {categories.map((cat) => (
          <motion.button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-300 ${
              activeCategory === cat
                ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white border-transparent shadow-lg shadow-rose-200"
                : "bg-white text-gray-500 border-rose-100 hover:border-rose-300 hover:text-rose-500"
            }`}
          >
            {cat}
            {activeCategory === cat && (
              <motion.span
                layoutId="activePill"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 -z-10"
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
              />
            )}
          </motion.button>
        ))}
      </motion.div>

      {/* ── GALLERY GRID ── */}
      <motion.div
        layout
        className="grid xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-5"
      >
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              onHoverStart={() => setHoveredId(item.id)}
              onHoverEnd={() => setHoveredId(null)}
              className="relative group overflow-hidden rounded-3xl shadow-md border border-white cursor-pointer"
            >
              {/* Image */}
              <motion.img
                src={item.image}
                alt={item.label}
                animate={{ scale: hoveredId === item.id ? 1.08 : 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="w-full h-64 object-cover"
              />

              {/* Gradient overlay */}
              <motion.div
                animate={{ opacity: hoveredId === item.id ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col items-center justify-end pb-6 px-4"
              >
                <motion.div
                  initial={{ y: 12, opacity: 0 }}
                  animate={{
                    y: hoveredId === item.id ? 0 : 12,
                    opacity: hoveredId === item.id ? 1 : 0,
                  }}
                  transition={{ duration: 0.3, delay: 0.05 }}
                  className="text-center"
                >
                  <p className="text-white text-base font-bold"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {item.label}
                  </p>
                  <span className="inline-block mt-1.5 text-xs bg-gradient-to-r from-rose-400 to-pink-400 text-white px-3 py-1 rounded-full font-semibold">
                    {item.category}
                  </span>
                </motion.div>
              </motion.div>

              {/* Corner heart */}
              <motion.div
                animate={{
                  opacity: hoveredId === item.id ? 1 : 0,
                  scale: hoveredId === item.id ? 1 : 0.7,
                }}
                transition={{ duration: 0.25 }}
                className="absolute top-3 right-3 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-rose-500 text-sm shadow"
              >
                ♥
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      <AnimatePresence>
        {filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-center py-20 text-gray-400"
          >
            <p className="text-5xl mb-4">🌸</p>
            <p className="text-lg font-semibold text-gray-500">No items found</p>
            <p className="text-sm mt-1">Try selecting a different category</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;