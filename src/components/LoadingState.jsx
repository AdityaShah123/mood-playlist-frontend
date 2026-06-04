import { motion } from "framer-motion";

const MESSAGES = {
  checking: "Connecting to your mood engine...",
  warming: "Waking up the AI — loading RoBERTa, SBERT & 114k songs...",
  generating: "Reading your feelings and curating the perfect tracks...",
};

const VISUAL =
  "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&q=80&auto=format&fit=crop";

export default function LoadingState({ phase, playlistSize }) {
  return (
    <motion.div
      className="loading-state glass"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="loading-visual">
        <img src={VISUAL} alt="" className="loading-visual__img" />
        <div className="loading-visual__overlay" />
        <motion.div
          className="loading-ring"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
      </div>
      <motion.p
        key={phase}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="loading-message"
      >
        {MESSAGES[phase] || "Working magic..."}
      </motion.p>
      <p className="loading-sub">
        Building a <strong>{playlistSize}-song</strong> playlist just for you
      </p>
      {phase === "warming" && (
        <p className="loading-hint">First load takes 1–2 min — hang tight</p>
      )}
      <div className="loading-bars">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            className="loading-bar"
            animate={{ scaleY: [0.3, 1, 0.3] }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              delay: i * 0.12,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}
