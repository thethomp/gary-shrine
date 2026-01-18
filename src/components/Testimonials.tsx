import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

const defaultTestimonials: Testimonial[] = [
  {
    quote: "He's not just a good boy. He's THE good boy.",
    author: "His Humans",
    role: "Devoted Servants",
  },
  {
    quote:
      "I have never seen a more perfect specimen of canine excellence in all my days.",
    author: "Everyone Who Meets Him",
    role: "Instantly Smitten",
  },
  {
    quote: "10/10 would give all my treats to again.",
    author: "The Treat Jar",
    role: "Willing Victim",
  },
  {
    quote: "His floofiness is unmatched. His majesty is unparalleled.",
    author: "The Couch",
    role: "His Throne",
  },
  {
    quote: "Woof woof bark bark (translation: I am perfect)",
    author: "Gary Himself",
    role: "Supreme Being",
  },
];

interface TestimonialsProps {
  testimonials?: Testimonial[];
}

export default function Testimonials({ testimonials = defaultTestimonials }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        {Array(20)
          .fill(null)
          .map((_, i) => (
            <span
              key={i}
              className="absolute text-4xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                transform: `rotate(${Math.random() * 360}deg)`,
              }}
            >
              🐾
            </span>
          ))}
      </div>

      <motion.h2
        className="font-[Bangers] text-5xl md:text-6xl text-center mb-4 text-gradient relative z-10"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        WORDS OF WORSHIP
      </motion.h2>
      <motion.p
        className="font-[Nunito] text-xl text-purple-300 text-center mb-12 max-w-2xl mx-auto relative z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        viewport={{ once: true }}
      >
        Testimonials from those blessed by his presence
      </motion.p>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="bg-gradient-to-br from-purple-900/60 to-pink-900/60 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-purple-500/30 min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <span className="text-6xl mb-6 block">💬</span>
              <blockquote className="font-[Nunito] text-2xl md:text-3xl text-white mb-6 italic">
                "{testimonials[currentIndex].quote}"
              </blockquote>
              <div className="font-[Bangers] text-xl text-yellow-400">
                — {testimonials[currentIndex].author}
              </div>
              <div className="font-[Nunito] text-purple-300">
                {testimonials[currentIndex].role}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots indicator */}
        <div className="flex justify-center gap-2 mt-6">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentIndex
                  ? "bg-pink-500 w-8"
                  : "bg-purple-500/50 hover:bg-purple-400/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
