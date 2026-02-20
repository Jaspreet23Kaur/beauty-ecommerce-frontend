import { motion } from "framer-motion";
import { IoMdHome, IoMdTime } from "react-icons/io";
import { MdOutlineSecurity } from "react-icons/md";
import { FaBoxArchive } from "react-icons/fa6";
import { Link } from "react-router-dom";
const Header = () => {
  const firstData = [
    {
      pic: <IoMdHome className="h-7 w-7 text-rose-400" />,
      title: "Free Shipping",
      know: "On orders over ₹999",
      gradient: "from-rose-50 to-pink-50",
      border: "border-rose-100",
    },
    {
      pic: <MdOutlineSecurity className="h-7 w-7 text-rose-400" />,
      title: "Secure Payment",
      know: "100% secure payment",
      gradient: "from-pink-50 to-fuchsia-50",
      border: "border-pink-100",
    },
    {
      pic: <IoMdTime className="h-7 w-7 text-rose-400" />,
      title: "24/7 Support",
      know: "Dedicated support",
      gradient: "from-fuchsia-50 to-purple-50",
      border: "border-fuchsia-100",
    },
    {
      pic: <FaBoxArchive className="h-7 w-7 text-rose-400" />,
      title: "Easy Returns",
      know: "7 day return policy",
      gradient: "from-purple-50 to-rose-50",
      border: "border-purple-100",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const heroTextVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.7, ease: "easeOut" },
    }),
  };

  return (
    <>
      {/* HERO SECTION */}
      <div className="relative overflow-hidden" >
        {/* Background Image */}
        <div
          className="bg-cover bg-center h-[520px] flex items-center justify-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1400')",
          }}
        >
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-rose-900/40" />

          {/* Floating glow blobs */}
          <motion.div
            className="absolute top-16 left-1/4 w-64 h-64 rounded-full bg-rose-500/20 blur-3xl pointer-events-none"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-16 right-1/4 w-48 h-48 rounded-full bg-pink-400/20 blur-3xl pointer-events-none"
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />

          {/* Hero Content */}
          <div className="relative z-10 text-center text-white px-6 max-w-3xl">
            {/* Badge */}
            <motion.div
              custom={0}
              variants={heroTextVariants}
              initial="hidden"
              animate="visible"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm text-rose-200 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
              New Collection Arrived
            </motion.div>

            <motion.h1
              custom={1}
              variants={heroTextVariants}
              initial="hidden"
              animate="visible"
              className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Welcome to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 to-pink-400">
                GlowBeauty
              </span>
            </motion.h1>

            <motion.p
              custom={2}
              variants={heroTextVariants}
              initial="hidden"
              animate="visible"
              className="mt-5 text-base md:text-lg text-gray-300 leading-relaxed"
            >
              Discover premium makeup &amp; skincare products
              <br className="hidden md:block" /> crafted for your{" "}
              <span className="text-rose-300 font-medium">perfect glow</span> ✨
            </motion.p>

            <motion.div
              custom={3}
              variants={heroTextVariants}
              initial="hidden"
              animate="visible"
              className="mt-8 flex flex-col sm:flex-row gap-3 justify-center"
            >
              <Link to="/product">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 24px rgba(244,63,94,0.5)" }}
                whileTap={{ scale: 0.97 }}
                className="bg-gradient-to-r from-rose-500
                 to-pink-500 px-8 py-3 rounded-full text-white font-semibold 
                 
                 text-sm tracking-wide shadow-lg shadow-rose-500/30 
                 transition-all"
                 
              >
                Shop Now →
              </motion.button>
              </Link>
<Link  to ="/gallery">
              <motion.button
             
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.12)" }}
                whileTap={{ scale: 0.97 }}
                className="border border-white/40 backdrop-blur-sm px-8 py-3 rounded-full text-white font-semibold text-sm tracking-wide transition-all"
              >
                View Collection
              </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* FEATURES SECTION */}
      <div className="bg-white py-12 px-6 md:px-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {firstData.map((data, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -6, boxShadow: "0 16px 40px rgba(244,63,94,0.12)" }}
              className={`bg-gradient-to-br ${data.gradient} border ${data.border} p-6 rounded-2xl cursor-default transition-shadow`}
            >
              {/* Icon circle */}
              <motion.div
                whileHover={{ rotate: [0, -8, 8, 0] }}
                transition={{ duration: 0.4 }}
                className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4"
              >
                {data.pic}
              </motion.div>

              <p className="text-sm font-bold text-gray-800 tracking-wide uppercase">
                {data.title}
              </p>
              <p className="text-gray-500 mt-1 text-sm">{data.know}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </>
  );
};

export default Header;