import { motion } from "framer-motion";

const stateAnimation = {
  idle: {
    scale: [1, 1.03, 1],
    y: [0, -6, 0],
    transition: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
  },
  thinking: {
    scale: [1, 0.95, 1.05, 1],
    opacity: [1, 0.7, 1],
    transition: { duration: 1.1, repeat: Infinity, ease: "easeInOut" },
  },
  speaking: {
    scale: [1, 1.08, 1],
    rotate: [0, -1.5, 1.5, 0],
    transition: { duration: 0.55, repeat: Infinity, ease: "easeInOut" },
  },
};

export default function BirdAvatar({ state }) {
  return (
    <motion.div
      animate={stateAnimation[state]}
      className="relative h-28 w-28 rounded-full border border-emerald-200/50 bg-white/10 p-2 shadow-glow backdrop-blur-xl sm:h-32 sm:w-32"
    >
      <div className="absolute inset-0 rounded-full bg-emerald-300/20 blur-xl" />
      <img
        src="/bird.png"
        alt="Bird Assistant"
        className="relative h-full w-full rounded-full object-cover"
      />
    </motion.div>
  );
}
