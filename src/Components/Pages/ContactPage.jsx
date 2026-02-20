import { motion } from "framer-motion";
import { IoCallOutline, IoLocationOutline } from "react-icons/io5";
import { MdOutlineMail } from "react-icons/md";


const contactItems = [
  {
    icon: <IoCallOutline className="text-xl" />,
    label: "Phone",
    value: "+91 98765 43210",
    gradient: "from-rose-50 to-pink-50",
    border: "border-rose-100",
    iconBg: "bg-rose-100 text-rose-500",
  },
  {
    icon: <MdOutlineMail className="text-xl" />,
    label: "Email",
    value: "support@glowbeauty.com",
    gradient: "from-pink-50 to-fuchsia-50",
    border: "border-pink-100",
    iconBg: "bg-pink-100 text-pink-500",
  },
  {
    icon: <IoLocationOutline className="text-xl" />,
    label: "Address",
    value: "New Delhi, India",
    gradient: "from-fuchsia-50 to-rose-50",
    border: "border-fuchsia-100",
    iconBg: "bg-fuchsia-100 text-fuchsia-500",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const ContactPage = () => {
  return (
    <>
      <div className="bg-gradient-to-b from-rose-50/40 to-white min-h-screen py-20 px-4 md:px-16">
        <div className="max-w-3xl mx-auto">

          {/* ── HEADER ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="inline-block bg-white border border-rose-100 text-rose-500 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 shadow-sm">
              ✦ Contact
            </span>
            <h1
              className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Get in{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-400">
                Touch
              </span>
            </h1>
            <p className="text-gray-400 mt-3 text-sm">
              We d love to hear from you 💌 Reach out anytime!
            </p>
          </motion.div>

          {/* ── CONTACT CARDS ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-14"
          >
            {contactItems.map((item) => (
              <motion.div
                key={item.label}
                variants={itemVariants}
                whileHover={{ y: -6, boxShadow: "0 16px 40px rgba(244,63,94,0.1)" }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
                className={`bg-gradient-to-br ${item.gradient} border ${item.border} rounded-3xl p-6 flex flex-col items-center text-center gap-3`}
              >
                <div className={`w-12 h-12 rounded-2xl ${item.iconBg} flex items-center justify-center shadow-sm`}>
                  {item.icon}
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  {item.label}
                </p>
                <p className="text-sm font-semibold text-gray-800">{item.value}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* ── FORM ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="bg-white rounded-3xl shadow-sm border border-rose-50 p-8 md:p-10"
          >
            <h2
              className="text-2xl font-extrabold text-gray-900 mb-6"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Send a Message
            </h2>

            <div className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-rose-400 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your full name"
                  className="w-full px-4 py-3 rounded-2xl border border-rose-100 bg-rose-50/30 text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all"
                />
              </div>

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

              {/* Message */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-rose-400 mb-2">
                  Message
                </label>
                <textarea
                  rows="4"
                  placeholder="Write your message here..."
                  className="w-full px-4 py-3 rounded-2xl border border-rose-100 bg-rose-50/30 text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition-all resize-none"
                />
              </div>

              {/* Submit */}
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 8px 28px rgba(244,63,94,0.35)" }}
                whileTap={{ scale: 0.97 }}
                className="w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white py-3 rounded-2xl font-semibold text-sm tracking-wide shadow-md shadow-rose-200 transition-all"
              >
                Send Message →
              </motion.button>
            </div>
          </motion.div>

        </div>
      </div>

 
    </>
  );
};

export default ContactPage;