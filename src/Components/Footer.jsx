

import { motion } from "framer-motion";

const Footer = () => {
  const links = ["Home", "Products", "Collection", "Contact"];
  const contact = [
    { icon: "📞", text: "+91 98765 43210" },
    { icon: "✉️", text: "support@glowbeauty.com" },
    { icon: "📍", text: "New Delhi, India" },
  ];
  const socials = [
    { label: "Instagram", icon: "📸" },
    { label: "Pinterest", icon: "📌" },
    { label: "YouTube", icon: "▶️" },
    { label: "Twitter", icon: "🐦" },
  ];

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const colVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
  };

  return (
    <footer className="relative bg-[#1a0610] text-white overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-rose-900/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-pink-900/20 rounded-full blur-3xl pointer-events-none" />

      {/* Top gradient border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-rose-500/60 to-transparent" />

      <div className="relative z-10 px-6 md:px-16 pt-14 pb-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10"
        >
          {/* ── BRAND ── */}
          <motion.div variants={colVariants}>
            <h2
              className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-rose-300 to-pink-400"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              GlowBeauty
            </h2>
            <p className="mt-4 text-gray-400 text-sm leading-relaxed">
              Your one-stop destination for premium makeup and skincare
              products crafted to elevate your everyday glow ✨
            </p>

            {/* Socials */}
            <div className="flex gap-3 mt-6 flex-wrap">
              {socials.map((s) => (
                <motion.button
                  key={s.label}
                  whileHover={{ scale: 1.15, backgroundColor: "rgba(244,63,94,0.2)" }}
                  whileTap={{ scale: 0.95 }}
                  title={s.label}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-base transition-colors"
                >
                  {s.icon}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* ── QUICK LINKS ── */}
          <motion.div variants={colVariants}>
            <h3 className="text-sm font-bold uppercase tracking-widest text-rose-300 mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 6 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="text-gray-400 hover:text-white text-sm flex items-center gap-2 group transition-colors"
                  >
                    <span className="w-1 h-1 rounded-full bg-rose-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ── CONTACT ── */}
          <motion.div variants={colVariants}>
            <h3 className="text-sm font-bold uppercase tracking-widest text-rose-300 mb-5">
              Contact Us
            </h3>
            <ul className="space-y-4">
              {contact.map((c) => (
                <li key={c.text} className="flex items-start gap-3 text-sm text-gray-400">
                  <span className="text-base mt-0.5">{c.icon}</span>
                  <span className="hover:text-white transition-colors cursor-default">{c.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ── NEWSLETTER ── */}
          <motion.div variants={colVariants}>
            <h3 className="text-sm font-bold uppercase tracking-widest text-rose-300 mb-5">
              Newsletter
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Subscribe to get the latest beauty drops, offers &amp; tips 💄
            </p>

            <div className="mt-5 flex rounded-xl overflow-hidden border border-white/10 focus-within:border-rose-500/60 transition-colors">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-2.5 bg-white/5 text-white text-sm placeholder:text-gray-600 outline-none"
              />
              <motion.button
                whileHover={{ backgroundColor: "#e11d48" }}
                whileTap={{ scale: 0.97 }}
                className="bg-gradient-to-r from-rose-500 to-pink-500 px-4 text-sm font-semibold text-white transition-colors"
              >
                →
              </motion.button>
            </div>

            <p className="text-gray-600 text-xs mt-3">
              No spam, ever. Unsubscribe anytime.
            </p>
          </motion.div>
        </motion.div>

        {/* ── BOTTOM BAR ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-gray-600 text-xs"
        >
          <p>© 2026 GlowBeauty. All rights reserved.</p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Use", "Cookie Policy"].map((item) => (
              <motion.a
                key={item}
                href="#"
                whileHover={{ color: "#fb7185" }}
                className="hover:text-rose-400 transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;