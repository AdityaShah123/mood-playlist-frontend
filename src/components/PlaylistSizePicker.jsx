import { motion } from "framer-motion";

const OPTIONS = [
  { size: 5, label: "Quick", desc: "5 tracks" },
  { size: 10, label: "Short", desc: "10 tracks" },
  { size: 15, label: "Medium", desc: "15 tracks" },
  { size: 20, label: "Classic", desc: "20 tracks" },
  { size: 30, label: "Long", desc: "30 tracks" },
  { size: 40, label: "Marathon", desc: "40 tracks" },
];

export default function PlaylistSizePicker({ value, onChange, disabled }) {
  return (
    <div className="size-picker">
      <div className="size-picker__header">
        <span className="size-picker__icon">♫</span>
        <div>
          <h3>Playlist length</h3>
          <p>How many songs do you want?</p>
        </div>
        <motion.span
          key={value}
          className="size-picker__count"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          {value}
        </motion.span>
      </div>
      <div className="size-picker__grid">
        {OPTIONS.map((opt) => {
          const active = value === opt.size;
          return (
            <motion.button
              key={opt.size}
              type="button"
              disabled={disabled}
              className={`size-option ${active ? "size-option--active" : ""}`}
              onClick={() => onChange(opt.size)}
              whileHover={{ scale: disabled ? 1 : 1.03 }}
              whileTap={{ scale: disabled ? 1 : 0.97 }}
            >
              <span className="size-option__num">{opt.size}</span>
              <span className="size-option__label">{opt.label}</span>
              <span className="size-option__desc">{opt.desc}</span>
              {active && (
                <motion.div
                  className="size-option__glow"
                  layoutId="sizeGlow"
                  transition={{ type: "spring", stiffness: 380, damping: 28 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
