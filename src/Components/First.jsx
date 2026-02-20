

import { motion } from "framer-motion";

const First = () => {
  const Products = [
    {
      pr: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800",
      title: "Matte Lipstick - Rose Nude",
      describe: "Long-lasting matte lipstick with smooth finish and rich pigmentation.",
      price: "₹799",
      tag: "Best Seller",
      tagColor: "bg-rose-500",
    },
    {
      pr: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800",
      title: "Liquid Foundation",
      describe: "Lightweight foundation with full coverage and natural glow finish.",
      price: "₹1299",
      tag: "New Arrival",
      tagColor: "bg-pink-500",
    },
    {
      pr: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800",
      title: "Skincare Kit",
      describe: "Complete skincare routine kit for glowing and healthy skin.",
      price: "₹1999",
      tag: "Popular",
      tagColor: "bg-fuchsia-500",
    },
  ];

  const Review = [
    {
      name: "Ananya Sharma",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
      edu: "Makeup Artist",
      review: "Absolutely love the quality! The products feel premium and worth every penny.",
      stars: 5,
    },
    {
      name: "Riya Kapoor",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
      edu: "Beauty Influencer",
      review: "Amazing collection and fast delivery. My go-to beauty store now!",
      stars: 5,
    },
    {
      name: "Simran Kaur",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
      edu: "Skincare Enthusiast",
      review: "The skincare kit worked wonders. Highly recommended for everyone!",
      stars: 4,
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <>
      {/* ─── PRODUCTS SECTION ─── */}
      <div className="bg-white py-16 px-6 md:px-16">
        {/* Section Header */}
        <motion.div
          variants={titleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="text-center"
        >
          <span className="inline-block bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-100 text-rose-500 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            ✦ Curated For You
          </span>
          <h2
            className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Featured{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-400">
              Products
            </span>
          </h2>
          <p className="text-gray-400 mt-3 text-base">
            Discover our beauty essentials 💄
          </p>
        </motion.div>

        {/* Product Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-12"
        >
          {Products.map((data, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="bg-white rounded-3xl shadow-md hover:shadow-rose-100 hover:shadow-2xl overflow-hidden border border-gray-100 group"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-64">
                <motion.img
                  whileHover={{ scale: 1.07 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  src={data.pr}
                  alt={data.title}
                  className="h-full w-full object-cover"
                />
                {/* Tag */}
                <span
                  className={`absolute top-3 left-3 ${data.tagColor} text-white text-xs font-semibold px-3 py-1 rounded-full shadow`}
                >
                  {data.tag}
                </span>
                {/* Wishlist */}
                <motion.button
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm w-9 h-9 rounded-full flex items-center justify-center shadow text-rose-400 hover:text-rose-600 transition-colors"
                >
                  ♥
                </motion.button>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3
                  className="text-lg font-bold text-gray-900"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {data.title}
                </h3>
                <p className="text-gray-400 text-sm mt-1.5 leading-relaxed">
                  {data.describe}
                </p>

                <div className="flex items-center justify-between mt-4">
                  <p className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500 text-2xl font-extrabold">
                    {data.price}
                  </p>
                  {/* Stars */}
                  <div className="flex gap-0.5 text-amber-400 text-sm">
                    {"★★★★★"}
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.03, boxShadow: "0 8px 24px rgba(244,63,94,0.35)" }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full mt-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white py-2.5 rounded-xl font-semibold text-sm tracking-wide shadow-md shadow-rose-200 transition-all"
                >
                  Add to Cart →
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex justify-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 28px rgba(244,63,94,0.3)" }}
            whileTap={{ scale: 0.97 }}
            className="px-10 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full font-semibold text-sm tracking-wide shadow-lg shadow-rose-200"
          >
            View All Products ✦
          </motion.button>
        </motion.div>
      </div>

      {/* ─── REVIEWS SECTION ─── */}
      <div className="bg-gradient-to-br from-rose-50 via-white to-pink-50 py-16 px-6 md:px-16">
        {/* Section Header */}
        <motion.div
          variants={titleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="text-center"
        >
          <span className="inline-block bg-white border border-rose-100 text-rose-500 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 shadow-sm">
            ✦ Testimonials
          </span>
          <h2
            className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            What Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-400">
              Customers Say
            </span>
          </h2>
          <p className="text-gray-400 mt-3 text-base">
            Real reviews from happy customers 🌸
          </p>
        </motion.div>

        {/* Review Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-12"
        >
          {Review.map((data, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -6, boxShadow: "0 20px 48px rgba(244,63,94,0.1)" }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-rose-50 relative overflow-hidden"
            >
              {/* Decorative quote mark */}
              <span className="absolute top-4 right-5 text-6xl 
              text-rose-100 font-serif leading-none select-none">
              
              </span>

              {/* Stars */}
              <div className="flex gap-0.5 text-amber-400 text-sm mb-4">
                {"★".repeat(data.stars)}
                {"☆".repeat(5 - data.stars)}
              </div>

              <p className="text-gray-600 text-sm leading-relaxed relative z-10">
                {data.review}
              </p>

              {/* Divider */}
              <div className="my-5 h-px bg-gradient-to-r from-transparent via-rose-100 to-transparent" />

              {/* Reviewer */}
              <div className="flex items-center gap-3">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  src={data.image}
                  alt={data.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-rose-100"
                />
                <div>
                  <p className="font-bold text-gray-900 text-sm">{data.name}</p>
                  <p className="text-xs text-rose-400 font-medium">{data.edu}</p>
                </div>

                {/* Verified badge */}
                <span className="ml-auto text-xs bg-green-50 text-green-600 border border-green-100 px-2.5 py-1 rounded-full font-medium">
                  ✓ Verified
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </>
  );
};

export default First;