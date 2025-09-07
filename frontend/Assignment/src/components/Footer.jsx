import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-gradient-to-t from-blue-50 to-white border-t mt-12"
    >
      <div className="container mx-auto px-4 py-8 text-center text-base text-gray-600 font-medium">
        © {new Date().getFullYear()} E-Shop — Built for internship assignment
      </div>
    </motion.footer>
  );
}
