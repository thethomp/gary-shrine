import { motion } from "framer-motion";
import BoopButton from "./BoopButton";

interface HeroProps {
  heroImage?: string;
}

export default function Hero({ heroImage }: HeroProps) {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Decorative elements */}
      <motion.div
        className="absolute top-10 left-10 text-6xl"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        ✨
      </motion.div>
      <motion.div
        className="absolute top-20 right-20 text-4xl"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        🐾
      </motion.div>
      <motion.div
        className="absolute bottom-20 left-20 text-5xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        💛
      </motion.div>
      <motion.div
        className="absolute bottom-40 right-10 text-4xl"
        animate={{ rotate: [-10, 10, -10] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        🌟
      </motion.div>

      {/* Main title */}
      <motion.h1
        className="font-[Bangers] text-6xl md:text-8xl lg:text-9xl text-center mb-8 text-gradient drop-shadow-2xl"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", duration: 1.5 }}
      >
        ALL HAIL GARY
      </motion.h1>

      <motion.p
        className="font-[Nunito] text-xl md:text-2xl text-purple-300 text-center mb-8 max-w-2xl"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        A shrine dedicated to the most magnificent, majestic, and marvelous dog
        to ever grace this earth
      </motion.p>

      {/* Hero image placeholder */}
      <motion.div
        className="relative mb-12"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, type: "spring" }}
      >
        <div className="animate-pulse-glow rounded-full p-2">
          {heroImage ? (
            <img
              src={heroImage}
              alt="Gary the magnificent"
              className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-4 border-yellow-400"
            />
          ) : (
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center border-4 border-yellow-400">
              <span className="text-8xl animate-float">🐕</span>
            </div>
          )}
        </div>

        {/* Crown */}
        <motion.span
          className="absolute -top-8 left-1/2 -translate-x-1/2 text-6xl"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          👑
        </motion.span>
      </motion.div>

      {/* Subtitle */}
      <motion.h2
        className="font-[Bangers] text-3xl md:text-4xl text-yellow-400 text-center mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        aka Geralt of Trivia • The Good Boy • Lord Floofington
      </motion.h2>

      {/* Boop button */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
      >
        <BoopButton />
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <span className="text-3xl">⬇️</span>
      </motion.div>
    </section>
  );
}
