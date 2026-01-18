import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function BoopButton() {
  const [boopCount, setBoopCount] = useState(0);
  const [isBooping, setIsBooping] = useState(false);

  const handleBoop = () => {
    setIsBooping(true);
    setBoopCount((prev) => prev + 1);

    // Fire confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#ffd700", "#ec4899", "#9333ea", "#3b82f6"],
    });

    // Play a subtle "boop" sound effect
    const audioContext = new (window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = "sine";
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      audioContext.currentTime + 0.1
    );

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);

    setTimeout(() => setIsBooping(false), 200);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <motion.button
        onClick={handleBoop}
        className="relative bg-gradient-to-r from-pink-500 via-purple-500 to-yellow-500 text-white font-[Bangers] text-2xl md:text-3xl px-8 py-4 rounded-full shadow-lg hover:shadow-2xl transition-shadow cursor-pointer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={isBooping ? { rotate: [0, -5, 5, -5, 5, 0] } : {}}
        transition={{ duration: 0.3 }}
      >
        <span className="mr-2">👆</span>
        BOOP THE SNOOT
        <span className="ml-2">🐽</span>

        {/* Glow effect */}
        <motion.div
          className="absolute inset-0 rounded-full bg-white opacity-0"
          animate={isBooping ? { opacity: [0, 0.5, 0] } : {}}
          transition={{ duration: 0.3 }}
        />
      </motion.button>

      <motion.p
        className="font-[Nunito] text-lg text-yellow-300"
        key={boopCount}
        initial={{ scale: 1.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        {boopCount === 0 ? (
          "Gary awaits your boop..."
        ) : (
          <>
            <span className="text-2xl font-bold">{boopCount}</span> boop
            {boopCount !== 1 ? "s" : ""} given! Gary is{" "}
            {boopCount < 5
              ? "pleased"
              : boopCount < 20
              ? "delighted"
              : boopCount < 50
              ? "ecstatic"
              : "TRANSCENDENT"}{" "}
            ✨
          </>
        )}
      </motion.p>
    </div>
  );
}
