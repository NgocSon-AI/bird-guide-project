import { motion } from "framer-motion";

export default function MapView() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 20%, rgba(110, 231, 183, 0.18), transparent 30%), radial-gradient(circle at 80% 10%, rgba(56, 189, 248, 0.2), transparent 35%), linear-gradient(160deg, #032925, #063b35 45%, #052321)",
        }}
      />

      <svg
        viewBox="0 0 1000 600"
        className="absolute inset-0 h-full w-full opacity-70"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id="neon">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M120 500 C220 420, 280 330, 370 350 C510 380, 590 250, 700 210 C780 180, 860 140, 940 80"
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <motion.path
          d="M120 500 C220 420, 280 330, 370 350 C510 380, 590 250, 700 210 C780 180, 860 140, 940 80"
          fill="none"
          stroke="#5eead4"
          strokeWidth="6"
          strokeLinecap="round"
          filter="url(#neon)"
          initial={{ pathLength: 0, opacity: 0.35 }}
          animate={{ pathLength: 1, opacity: [0.35, 1, 0.35] }}
          transition={{
            pathLength: { duration: 2.5, ease: "easeInOut" },
            opacity: { duration: 2, repeat: Infinity, ease: "easeInOut" },
          }}
        />
      </svg>
    </div>
  );
}
