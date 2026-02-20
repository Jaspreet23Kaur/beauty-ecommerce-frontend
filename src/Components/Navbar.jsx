
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaShoppingCart } from "react-icons/fa";
import { IoPersonOutline } from "react-icons/io5";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/product" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-rose-100 sticky top-0 w-full z-50 shadow-sm shadow-rose-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">

          {/* ── LOGO ── */}
          <Link to="/">
            <motion.h1
              whileHover={{ scale: 1.04 }}
              className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-400 cursor-pointer"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              GlowBeauty
            </motion.h1>
          </Link>

          {/* ── DESKTOP LINKS ── */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className={`relative px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                    isActive(link.to)
                      ? "text-rose-500"
                      : "text-gray-500 hover:text-rose-500"
                  }`}
                >
                  {link.label}
                  {isActive(link.to) && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute inset-0 bg-rose-50 rounded-xl -z-10"
                      transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    />
                  )}
                </motion.div>
              </Link>
            ))}
          </div>

          {/* ── RIGHT ICONS ── */}
          <div className="hidden md:flex items-center gap-2">
            {/* Wishlist */}
         

            {/* Cart */}
            <Link to="/cart">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="relative w-9 h-9 rounded-xl flex items-center justify-center text-gray-400 hover:text-rose-400 hover:bg-rose-50 border border-transparent hover:border-rose-100 transition-all"
              >
                <FaShoppingCart className="text-sm" />
                {/* Cart badge */}
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center shadow">
                  3
                </span>
              </motion.button>
            </Link>

            {/* Login Button */}
            <Link to="/login">
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: "0 6px 20px rgba(244,63,94,0.3)" }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white px-5 py-2 rounded-xl text-sm font-semibold shadow-md shadow-rose-100 ml-2"
              >
                <IoPersonOutline className="text-base" />
                Login
              </motion.button>
            </Link>
          </div>

          {/* ── MOBILE: Cart + Hamburger ── */}
          <div className="md:hidden flex items-center gap-2">
            <Link to="/cart">
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="relative w-9 h-9 rounded-xl flex items-center justify-center text-gray-400"
              >
                <FaShoppingCart className="text-base" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  3
                </span>
              </motion.button>
            </Link>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-500 hover:bg-rose-50 hover:text-rose-500 border border-transparent hover:border-rose-100 transition-all"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isOpen ? (
                  <motion.svg
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </motion.svg>
                ) : (
                  <motion.svg
                    key="open"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </motion.svg>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>

      {/* ── MOBILE MENU ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="md:hidden overflow-hidden border-t border-rose-50 bg-white"
          >
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
              className="px-4 py-4 space-y-1"
            >
              {navLinks.map((link) => (
                <motion.div
                  key={link.to}
                  variants={{
                    hidden: { opacity: 0, x: -16 },
                    visible: { opacity: 1, x: 0, transition: { duration: 0.25 } },
                  }}
                >
                  <Link
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                      isActive(link.to)
                        ? "bg-rose-50 text-rose-500"
                        : "text-gray-500 hover:bg-rose-50 hover:text-rose-500"
                    }`}
                  >
                    {isActive(link.to) && (
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                    )}
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              {/* Mobile Login */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -16 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.25 } },
                }}
                className="pt-2"
              >
                <Link to="/login" onClick={() => setIsOpen(false)}>
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white py-3 rounded-2xl text-sm font-semibold shadow-md shadow-rose-200"
                  >
                    <IoPersonOutline className="text-base" />
                    Login / Sign Up
                  </motion.button>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}





