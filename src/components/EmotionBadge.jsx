import { motion } from "framer-motion";

const THEME = {
  joy: { emoji: "✨", gradient: "linear-gradient(135deg, #fbbf24, #f59e0b)" },
  sadness: { emoji: "🌧️", gradient: "linear-gradient(135deg, #60a5fa, #3b82f6)" },
  love: { emoji: "💜", gradient: "linear-gradient(135deg, #f472b6, #ec4899)" },
  anger: { emoji: "🔥", gradient: "linear-gradient(135deg, #f87171, #dc2626)" },
  fear: { emoji: "🌙", gradient: "linear-gradient(135deg, #818cf8, #6366f1)" },
  surprise: { emoji: "⚡", gradient: "linear-gradient(135deg, #34d399, #10b981)" },
};

const DEFAULT = { emoji: "🎵", gradient: "linear-gradient(135deg, #a78bfa, #7c3aed)" };

export default function EmotionBadge({ emotion, intensity, targetValence, count }) {
  const t = THEME[emotion] || DEFAULT;

  return (
    <motion.div
      className="emotion-badge glass"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
    >
      <motion.div
        className="emotion-badge__orb"
        style={{ background: t.gradient }}
        animate={{ scale: [1, 1.08, 1], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <span>{t.emoji}</span>
      </motion.div>
      <div className="emotion-badge__stats">
        <div>
          <span className="stat-label">Mood</span>
          <span className="stat-value">{emotion}</span>
        </div>
        <div>
          <span className="stat-label">Intensity</span>
          <span className="stat-value">{Math.round(intensity * 100)}%</span>
        </div>
        <div>
          <span className="stat-label">Valence</span>
          <span className="stat-value">{targetValence.toFixed(2)}</span>
        </div>
        <div>
          <span className="stat-label">Tracks</span>
          <span className="stat-value">{count}</span>
        </div>
      </div>
    </motion.div>
  );
}
