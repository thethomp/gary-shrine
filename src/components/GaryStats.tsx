import { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface StatProps {
  value: number;
  label: string;
  suffix?: string;
  icon: string;
  delay?: number;
}

function AnimatedStat({ value, label, suffix = "", icon, delay = 0 }: StatProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const stepValue = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += stepValue;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 backdrop-blur-sm rounded-2xl p-6 text-center border border-purple-500/30"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05, borderColor: "rgba(236, 72, 153, 0.5)" }}
    >
      <span className="text-5xl mb-4 block">{icon}</span>
      <div className="font-[Bangers] text-4xl md:text-5xl text-yellow-400 mb-2">
        {displayValue.toLocaleString()}
        {suffix}
      </div>
      <div className="font-[Nunito] text-lg text-purple-200">{label}</div>
    </motion.div>
  );
}

export default function GaryStats() {
  const stats = [
    { value: 9999, label: "Treats Consumed", icon: "🦴", suffix: "+" },
    { value: 14600, label: "Naps Taken", icon: "😴", suffix: "+" },
    { value: 1000000, label: "Hearts Stolen", icon: "💕", suffix: "+" },
    { value: 52560, label: "Belly Rubs Received", icon: "🐾", suffix: "+" },
    { value: 100, label: "Goodness Level", icon: "⭐", suffix: "%" },
    { value: 8760, label: "Zoomies Per Year", icon: "💨", suffix: "" },
  ];

  return (
    <section className="py-20 px-4">
      <motion.h2
        className="font-[Bangers] text-5xl md:text-6xl text-center mb-4 text-gradient"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        THE GARY STATS
      </motion.h2>
      <motion.p
        className="font-[Nunito] text-xl text-purple-300 text-center mb-12 max-w-2xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        viewport={{ once: true }}
      >
        Behold the magnificent metrics of our beloved furball
      </motion.p>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <AnimatedStat
            key={stat.label}
            {...stat}
            delay={index * 0.1}
          />
        ))}
      </div>
    </section>
  );
}
