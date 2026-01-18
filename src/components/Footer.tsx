import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="py-12 px-4 text-center border-t border-purple-500/30">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <span className="text-6xl mb-4 block">🐕</span>
        <p className="font-[Bangers] text-2xl text-yellow-400 mb-2">
          The Gary Shrine
        </p>
        <p className="font-[Nunito] text-purple-300 mb-4">
          Made with 💛 for the goodest boy
        </p>
        <p className="font-[Nunito] text-sm text-purple-400">
          © {new Date().getFullYear()} All Rights Reserved by Gary
        </p>
      </motion.div>
    </footer>
  );
}
