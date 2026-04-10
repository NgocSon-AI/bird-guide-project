import { AnimatePresence, motion } from "framer-motion";
import { useTyping } from "../hooks/useTyping";

export default function ChatBubble({ message }) {
  const typed = useTyping(message, 18);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={message}
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="max-w-[min(88vw,420px)] whitespace-pre-line rounded-3xl border border-emerald-100/35 bg-white/12 px-5 py-4 text-sm leading-relaxed text-emerald-50 shadow-glow backdrop-blur-2xl sm:text-base"
      >
        {typed}
      </motion.div>
    </AnimatePresence>
  );
}
