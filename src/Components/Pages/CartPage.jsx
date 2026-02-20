import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaShoppingCart, FaTrash } from "react-icons/fa";


const defaultCart = [
  {
    id: 1,
    name: "Matte Lipstick",
    category: "Makeup",
    price: 799,
    qty: 1,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400",
  },
  {
    id: 2,
    name: "Liquid Foundation",
    category: "Makeup",
    price: 1299,
    qty: 1,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400",
  },
  {
    id: 3,
    name: "Skincare Kit",
    category: "Skincare",
    price: 1999,
    qty: 1,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400",
  },
];

const DELIVERY = 99;
const FREE_THRESHOLD = 999;

const CartPage = () => {
  const [cart, setCart] = useState(defaultCart);
  const [removed, setRemoved] = useState(null);

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: Math.max(1, item.qty + delta) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    const item = cart.find((i) => i.id === id);
    setRemoved(item);
    setCart((prev) => prev.filter((i) => i.id !== id));
    setTimeout(() => setRemoved(null), 3500);
  };

  const undoRemove = () => {
    if (removed) {
      setCart((prev) => [...prev, removed]);
      setRemoved(null);
    }
  };

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const delivery = subtotal >= FREE_THRESHOLD || cart.length === 0 ? 0 : DELIVERY;
  const total = subtotal + delivery;
  const savings = cart.reduce((sum, i) => sum + Math.round(i.price * 0.2) * i.qty, 0);

  return (
    <>
      <div className="bg-gradient-to-b from-rose-50/40 to-white min-h-screen py-16 px-4 md:px-16">
        <div className="max-w-6xl mx-auto">

          {/* ── HEADER ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-10"
          >
            <span className="inline-block bg-white border border-rose-100 text-rose-500 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 shadow-sm">
              ✦ Cart
            </span>
            <h1
              className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-400">
                Shopping Cart
              </span>
            </h1>
            {cart.length > 0 && (
              <p className="text-gray-400 mt-2 text-sm">
                {cart.length} item{cart.length !== 1 ? "s" : ""} in your cart
              </p>
            )}
          </motion.div>

          {/* ── UNDO TOAST ── */}
          <AnimatePresence>
            {removed && (
              <motion.div
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white text-sm px-5 py-3 rounded-2xl shadow-xl flex items-center gap-4"
              >
                <span>{removed.name}removed</span>
                <button
                  onClick={undoRemove}
                  className="text-rose-400 font-bold hover:text-rose-300 transition-colors"
                >
                  Undo
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {cart.length === 0 ? (
            /* ── EMPTY STATE ── */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-28 text-center"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-24 h-24 bg-gradient-to-br from-rose-100 to-pink-100 rounded-full flex items-center justify-center mb-6 shadow-md"
              >
                <FaShoppingCart className="text-4xl text-rose-400" />
              </motion.div>
              <h2
                className="text-3xl font-extrabold text-gray-800 mb-2"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Your cart is empty
              </h2>
              <p className="text-gray-400 text-sm max-w-xs mb-8">
                Looks like you haven t added anything yet. Explore our collection and find your glow! ✨
              </p>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 8px 28px rgba(244,63,94,0.35)" }}
                whileTap={{ scale: 0.97 }}
                className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-8 py-3 rounded-2xl font-semibold text-sm shadow-md shadow-rose-200"
              >
                Start Shopping →
              </motion.button>
            </motion.div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8 items-start">

              {/* ── CART ITEMS ── */}
              <div className="lg:col-span-2 space-y-4">
                <AnimatePresence>
                  {cart.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 40, height: 0, marginBottom: 0 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="bg-white rounded-3xl border border-rose-50 shadow-sm p-4 flex gap-4 items-center"
                    >
                      {/* Image */}
                      <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <span className="text-xs text-rose-400 font-semibold uppercase tracking-widest">
                          {item.category}
                        </span>
                        <h3
                          className="text-base font-bold text-gray-900 truncate"
                          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                        >
                          {item.name}
                        </h3>
                        <p className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500 font-extrabold text-lg mt-0.5">
                          ₹{(item.price * item.qty).toLocaleString()}
                        </p>
                      </div>

                      {/* Qty Controls */}
                      <div className="flex items-center gap-2 shrink-0">
                        <motion.button
                          whileTap={{ scale: 0.85 }}
                          onClick={() => updateQty(item.id, -1)}
                          className="w-8 h-8 rounded-xl bg-rose-50 border border-rose-100 text-rose-500 font-bold text-lg flex items-center justify-center hover:bg-rose-100 transition-colors"
                        >
                          −
                        </motion.button>
                        <motion.span
                          key={item.qty}
                          initial={{ scale: 1.3, opacity: 0.5 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="w-7 text-center font-bold text-gray-800 text-sm"
                        >
                          {item.qty}
                        </motion.span>
                        <motion.button
                          whileTap={{ scale: 0.85 }}
                          onClick={() => updateQty(item.id, 1)}
                          className="w-8 h-8 rounded-xl bg-rose-50 border border-rose-100 text-rose-500 font-bold text-lg flex items-center justify-center hover:bg-rose-100 transition-colors"
                        >
                          +
                        </motion.button>
                      </div>

                      {/* Delete */}
                      <motion.button
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.85 }}
                        onClick={() => removeItem(item.id)}
                        className="w-9 h-9 rounded-xl bg-red-50 border border-red-100 text-red-400 flex items-center justify-center hover:bg-red-100 transition-colors shrink-0"
                      >
                        <FaTrash className="text-xs" />
                      </motion.button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* ── ORDER SUMMARY ── */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.5 }}
                className="bg-white rounded-3xl border border-rose-50 shadow-sm p-6 sticky top-6"
              >
                <h2
                  className="text-xl font-extrabold text-gray-900 mb-6"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Order Summary
                </h2>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal ({cart.reduce((s, i) => s + i.qty, 0)} items)</span>
                    <span className="text-gray-800 font-semibold">₹{subtotal.toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between text-gray-500">
                    <span>Delivery</span>
                    {delivery === 0 ? (
                      <span className="text-green-500 font-semibold">FREE</span>
                    ) : (
                      <span className="text-gray-800 font-semibold">₹{delivery}</span>
                    )}
                  </div>

                  <div className="flex justify-between text-green-600">
                    <span>You save</span>
                    <span className="font-semibold">−₹{savings.toLocaleString()}</span>
                  </div>
                </div>

                {/* Free delivery nudge */}
                {subtotal < FREE_THRESHOLD && subtotal > 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-4 bg-rose-50 border border-rose-100 rounded-2xl px-4 py-3"
                  >
                    <p className="text-xs text-rose-500 font-medium">
                      Add ₹{(FREE_THRESHOLD - subtotal).toLocaleString()} more for{" "}
                      <span className="font-bold">FREE delivery</span> 🚚
                    </p>
                    <div className="mt-2 h-1.5 rounded-full bg-rose-100 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min((subtotal / FREE_THRESHOLD) * 100, 100)}%` }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-rose-400 to-pink-400 rounded-full"
                      />
                    </div>
                  </motion.div>
                )}

                <div className="my-5 h-px bg-gradient-to-r from-transparent via-rose-100 to-transparent" />

                <div className="flex justify-between text-base font-extrabold text-gray-900">
                  <span>Total</span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500">
                    ₹{total.toLocaleString()}
                  </span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.03, boxShadow: "0 8px 28px rgba(244,63,94,0.35)" }}
                  whileTap={{ scale: 0.97 }}
                  className="mt-6 w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white py-3 rounded-2xl font-semibold text-sm shadow-md shadow-rose-200 tracking-wide"
                >
                  Proceed to Checkout →
                </motion.button>

                <p className="text-center text-gray-400 text-xs mt-3">
                  🔒 Secure & encrypted checkout
                </p>
              </motion.div>

            </div>
          )}
        </div>
      </div>


    </>
  );
};

export default CartPage;