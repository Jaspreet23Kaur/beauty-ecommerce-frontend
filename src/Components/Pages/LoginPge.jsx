import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPass, setShowPass] = useState(false);

  const toggleMode = () => setIsLogin((prev) => !prev);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50 flex items-center justify-center px-4 py-16">

      {/* Background blobs */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="fixed top-10 left-10 w-72 h-72 bg-rose-200/40 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="fixed bottom-10 right-10 w-96 h-96 bg-pink-200/30 rounded-full blur-3xl pointer-events-none"
      />

      <div className="w-full max-w-md relative z-10">

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1
            className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-400"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            GlowBeauty
          </h1>
          <p className="text-gray-400 text-sm mt-1">Your glow, our passion ✨</p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="bg-white rounded-3xl shadow-xl shadow-rose-100/50 border border-rose-50 p-8"
        >

          {/* Toggle Tabs */}
          <div className="flex bg-rose-50 rounded-2xl p-1 mb-8 relative">
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className={`absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 shadow-md shadow-rose-200 ${
                isLogin ? "left-1" : "left-[calc(50%+3px)]"
              }`}
            />
            {["Login", "Sign Up"].map((tab) => (
              <button
                key={tab}
                onClick={() => setIsLogin(tab === "Login")}
                className={`flex-1 py-2.5 text-sm font-bold rounded-xl relative z-10 transition-colors duration-200 ${
                  (isLogin && tab === "Login") || (!isLogin && tab === "Sign Up")
                    ? "text-white"
                    : "text-gray-400"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Form */}
          <AnimatePresence mode="wait">
            <motion.div
              key={isLogin ? "login" : "signup"}
              initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="space-y-4"
            >

              {/* Name field — signup only */}
              {!isLogin && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-rose-400 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-2xl border border-rose-100 bg-rose-50/30 text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all"
                  />
                </div>
              )}

              {/* Email */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-rose-400 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-2xl border border-rose-100 bg-rose-50/30 text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all"
                />
              </div>

              {/* Password */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-bold uppercase tracking-widest text-rose-400">
                    Password
                  </label>
                  {isLogin && (
                    <button className="text-xs text-rose-400 hover:text-rose-600 font-medium transition-colors">
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <input
                    type={showPass ? "text" : "password"}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 pr-12 rounded-2xl border border-rose-100 bg-rose-50/30 text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all"
                  />
                  <button
                    onClick={() => setShowPass((p) => !p)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-rose-400 text-sm transition-colors"
                  >
                    {showPass ? "🙈" : "👁️"}
                  </button>
                </div>
              </div>

              {/* Confirm Password — signup only */}
              {!isLogin && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-rose-400 mb-2">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-2xl border border-rose-100 bg-rose-50/30 text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all"
                  />
                </div>
              )}

              {/* Remember me — login only */}
              {isLogin && (
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="remember"
                    className="accent-rose-500 w-4 h-4 rounded"
                  />
                  <label htmlFor="remember" className="text-xs text-gray-400 cursor-pointer">
                    Remember me for 30 days
                  </label>
                </div>
              )}

              {/* Submit */}
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 8px 28px rgba(244,63,94,0.35)" }}
                whileTap={{ scale: 0.97 }}
                className="w-full mt-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white py-3 rounded-2xl font-semibold text-sm tracking-wide shadow-md shadow-rose-200"
              >
                {isLogin ? "Login to Account →" : "Create Account →"}
              </motion.button>

              {/* Divider */}
              <div className="flex items-center gap-3 my-2">
                <div className="flex-1 h-px bg-rose-100" />
                <span className="text-xs text-gray-400 font-medium">or continue with</span>
                <div className="flex-1 h-px bg-rose-100" />
              </div>

              {/* Social Login */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: "G", label: "Google", color: "hover:border-red-200 hover:bg-red-50" },
                  { icon: "f", label: "Facebook", color: "hover:border-blue-200 hover:bg-blue-50" },
                ].map((s) => (
                  <motion.button
                    key={s.label}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-2xl border border-gray-100 bg-white text-sm font-semibold text-gray-600 transition-all ${s.color}`}
                  >
                    <span className="font-extrabold">{s.icon}</span>
                    {s.label}
                  </motion.button>
                ))}
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Switch mode */}
          <p className="text-center text-xs text-gray-400 mt-6">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={toggleMode}
              className="text-rose-500 font-bold hover:text-rose-600 transition-colors"
            >
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </p>
        </motion.div>

        {/* Terms */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-xs text-gray-400 mt-5"
        >
          By continuing, you agree to our{" "}
          <span className="text-rose-400 cursor-pointer hover:underline">Terms</span> &{" "}
          <span className="text-rose-400 cursor-pointer hover:underline">Privacy Policy</span>
        </motion.p>
      </div>
    </div>
  );
};

export default LoginPage;