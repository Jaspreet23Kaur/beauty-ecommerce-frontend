import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaShoppingCart, FaHeart, FaRegHeart } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";

const products = [
  {
    id: 1,
    name: "Matte Lipstick",
    category: "Makeup",
    price: 799,
    rating: 4,
    reviews: 167,
    stock: "In Stock",
    tag: "NEW",
    tagColor: "from-rose-500 to-pink-500",
    description: "Long-lasting matte lipstick with rich pigment.",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800",
  },
  {
    id: 2,
    name: "Liquid Foundation",
    category: "Makeup",
    price: 1299,
    rating: 5,
    reviews: 89,
    stock: "In Stock",
    tag: "BESTSELLER",
    tagColor: "from-amber-400 to-orange-400",
    description: "Full coverage foundation with natural glow finish.",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800",
  },
  {
    id: 3,
    name: "Skincare Kit",
    category: "Skincare",
    price: 1999,
    rating: 4,
    reviews: 92,
    stock: "In Stock",
    tag: "SALE",
    tagColor: "from-fuchsia-500 to-purple-500",
    description: "Complete skincare routine for glowing skin.",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800",
  },
  {
    id: 4,
    name: "Glow Serum",
    category: "Skincare",
    price: 1499,
    rating: 5,
    reviews: 204,
    stock: "In Stock",
    tag: "NEW",
    tagColor: "from-rose-500 to-pink-500",
    description: "Brightening vitamin C serum for radiant skin.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800",
  },
  {
    id: 5,
    name: "Eyeshadow Palette",
    category: "Makeup",
    price: 999,
    rating: 4,
    reviews: 312,
    stock: "In Stock",
    tag: "BESTSELLER",
    tagColor: "from-amber-400 to-orange-400",
    description: "12 stunning shades for every occasion.",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800",
  },
  {
    id: 6,
    name: "Hydrating Moisturiser",
    category: "Skincare",
    price: 849,
    rating: 4,
    reviews: 178,
    stock: "Low Stock",
    tag: "SALE",
    tagColor: "from-fuchsia-500 to-purple-500",
    description: "24-hour deep hydration for soft, supple skin.",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800",
  },
];

const categories = ["All", "Makeup", "Skincare"];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.25 } },
};

const Next = () => {
  const [sort, setSort] = useState("lowToHigh");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState({});
  const [addedToCart, setAddedToCart] = useState({});

  const toggleHeart = (id) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddToCart = (id) => {
    setAddedToCart((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => setAddedToCart((prev) => ({ ...prev, [id]: false })), 1800);
  };

  const filteredProducts = products.filter(
    (p) =>
      (selectedCategory === "All" || p.category === selectedCategory) &&
      p.name.toLowerCase().includes(search.toLowerCase())
  );

  const sortedProducts = [...filteredProducts].sort((a, b) =>
    sort === "lowToHigh" ? a.price - b.price : b.price - a.price
  );

  return (
    <div className="bg-gradient-to-b from-rose-50/40 to-white min-h-screen px-4 md:px-16 py-12 max-w-screen-xl mx-auto">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <span className="inline-block bg-white border border-rose-100 text-rose-500 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 shadow-sm">
          ✦ Shop
        </span>
        <h1
          className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          All{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-400">
            Products
          </span>
        </h1>
        <p className="text-gray-400 mt-3 text-sm">
          Explore our full range of beauty essentials
        </p>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* ── SIDEBAR ── */}
        <motion.aside
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="w-full lg:w-60 shrink-0"
        >
          <div className="bg-white rounded-3xl shadow-sm border border-rose-50 p-6 sticky top-6">
            {/* Categories */}
            <h3 className="text-xs font-bold uppercase tracking-widest text-rose-400 mb-4">
              Categories
            </h3>
            <div className="space-y-2">
              {categories.map((cat) => (
                <motion.button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.97 }}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    selectedCategory === cat
                      ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-md shadow-rose-200"
                      : "text-gray-500 hover:bg-rose-50 hover:text-rose-500"
                  }`}
                >
                  {cat}
                </motion.button>
              ))}
            </div>

            {/* Divider */}
            <div className="my-5 h-px bg-gradient-to-r from-transparent via-rose-100 to-transparent" />

            {/* Sort */}
            <h3 className="text-xs font-bold uppercase tracking-widest text-rose-400 mb-4">
              Sort By
            </h3>
            <div className="space-y-2">
              {[
                { value: "lowToHigh", label: "Price: Low → High" },
                { value: "highToLow", label: "Price: High → Low" },
              ].map((opt) => (
                <motion.button
                  key={opt.value}
                  onClick={() => setSort(opt.value)}
                  whileTap={{ scale: 0.97 }}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    sort === opt.value
                      ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-md shadow-rose-200"
                      : "text-gray-500 hover:bg-rose-50 hover:text-rose-500"
                  }`}
                >
                  {opt.label}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.aside>

        {/* ── MAIN ── */}
        <div className="flex-1">
          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="relative mb-7"
          >
            <IoSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-rose-400 text-lg" />
            <input
              type="text"
              placeholder="Search beauty products..."
              className="w-full pl-11 pr-4 py-3 bg-white border border-rose-100 rounded-2xl text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 shadow-sm transition-all"
              onChange={(e) => setSearch(e.target.value)}
            />
          </motion.div>

          {/* Count */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-5 text-sm text-gray-400 font-medium"
          >
            Showing{" "}
            <span className="text-rose-500 font-bold">{sortedProducts.length}</span>{" "}
            products
          </motion.p>

          {/* Product Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {sortedProducts.map((product) => (
                <motion.div
                  key={product.id}
                  variants={cardVariants}
                  layout
                  exit="exit"
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 200, damping: 18 }}
                  className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-rose-100 hover:shadow-xl group"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden h-56">
                    <motion.img
                      whileHover={{ scale: 1.07 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />

                    {/* Tag */}
                    <span
                      className={`absolute top-3 left-3 bg-gradient-to-r ${product.tagColor} text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow tracking-wider`}
                    >
                      {product.tag}
                    </span>

                    {/* Wishlist */}
                    <motion.button
                      onClick={() => toggleHeart(product.id)}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.85 }}
                      className="absolute top-3 right-3 w-9 h-9 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow transition-colors"
                    >
                      {favorites[product.id] ? (
                        <FaHeart className="text-rose-500 text-sm" />
                      ) : (
                        <FaRegHeart className="text-gray-400 text-sm" />
                      )}
                    </motion.button>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <span className="text-xs text-rose-400 font-semibold uppercase tracking-widest">
                      {product.category}
                    </span>
                    <h3
                      className="mt-1 text-base font-bold text-gray-900"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      {product.name}
                    </h3>
                    <p className="text-gray-400 text-xs mt-1 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Rating */}
                    <div className="flex items-center gap-1.5 mt-3">
                      <div className="text-amber-400 text-sm tracking-tight">
                        {"★".repeat(product.rating)}
                        <span className="text-gray-200">{"★".repeat(5 - product.rating)}</span>
                      </div>
                      <span className="text-gray-400 text-xs">({product.reviews})</span>
                    </div>

                    {/* Price + Stock */}
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500 text-xl font-extrabold">
                        ₹{product.price}
                      </span>
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                          product.stock === "In Stock"
                            ? "bg-green-50 text-green-600 border border-green-100"
                            : "bg-amber-50 text-amber-600 border border-amber-100"
                        }`}
                      >
                        {product.stock}
                      </span>
                    </div>

                    {/* Add to Cart */}
                    <motion.button
                      onClick={() => handleAddToCart(product.id)}
                      whileHover={{ scale: 1.03, boxShadow: "0 8px 24px rgba(244,63,94,0.3)" }}
                      whileTap={{ scale: 0.97 }}
                      className={`mt-4 w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-md ${
                        addedToCart[product.id]
                          ? "bg-green-500 shadow-green-200 text-white"
                          : "bg-gradient-to-r from-rose-500 to-pink-500 shadow-rose-200 text-white"
                      }`}
                    >
                      <AnimatePresence mode="wait">
                        {addedToCart[product.id] ? (
                          <motion.span
                            key="added"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            className="flex items-center gap-2"
                          >
                            ✓ Added!
                          </motion.span>
                        ) : (
                          <motion.span
                            key="cart"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            className="flex items-center gap-2"
                          >
                            <FaShoppingCart />
                            Add to Cart
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {sortedProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20 text-gray-400"
            >
              <p className="text-5xl mb-4">🔍</p>
              <p className="text-lg font-semibold text-gray-500">No products found</p>
              <p className="text-sm mt-1">Try a different search or category</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Next;