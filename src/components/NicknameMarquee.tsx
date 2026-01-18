import { motion } from "framer-motion";

const defaultNicknames = [
  "Gary",
  "Geralt",
  "Geralt of Trivia",
  "Good Boy",
  "Best Boy",
  "Floofmaster",
  "Lord Floofington",
  "Sir Woofs-a-Lot",
  "Snuggle Monster",
  "Treat Vacuum",
  "Professional Napper",
  "Zoom Lord",
  "Bork Commander",
  "Chief Cuddle Officer",
  "The Magnificent",
  "Paw Prince",
  "Wiggle Butt",
  "Snoot Boopable",
  "Captain Floof",
  "Duke of Derp",
];

interface NicknameMarqueeProps {
  nicknames?: string[];
}

export default function NicknameMarquee({
  nicknames = defaultNicknames,
}: NicknameMarqueeProps) {
  // Double the array for seamless loop
  const doubledNicknames = [...nicknames, ...nicknames];

  return (
    <section className="py-12 overflow-hidden bg-gradient-to-r from-purple-900/50 via-pink-900/50 to-purple-900/50">
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          x: {
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          },
        }}
      >
        {doubledNicknames.map((nickname, index) => (
          <span
            key={`${nickname}-${index}`}
            className="font-[Bangers] text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 flex items-center gap-4"
          >
            {nickname}
            <span className="text-2xl">✨</span>
          </span>
        ))}
      </motion.div>
    </section>
  );
}
