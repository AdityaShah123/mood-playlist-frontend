import { useState } from "react";
import { motion } from "framer-motion";
import PlaylistSizePicker from "./PlaylistSizePicker";

const EXAMPLES = [
  "Rainy night nostalgia — slow, heavy, thinking about the past",
  "Electric morning energy — ready to crush the day",
  "Dreamy cinematic float — muted, soft, otherworldly",
  "Heartbreak but reflective — late-night honesty, not rage",
];

export default function PromptInput({
  onSubmit,
  loading,
  playlistSize,
  onPlaylistSizeChange,
}) {
  const [value, setValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (value.trim().length < 3) return;
    onSubmit(value.trim(), playlistSize);
  }

  return (
    <motion.form
      className="prompt-panel glass"
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <PlaylistSizePicker
        value={playlistSize}
        onChange={onPlaylistSizeChange}
        disabled={loading}
      />

      <div className="prompt-divider" />

      <label className="prompt-label" htmlFor="mood-prompt">
        Describe your mood
      </label>
      <textarea
        id="mood-prompt"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Tell us how you feel right now — the more detail, the better the match..."
        rows={4}
        disabled={loading}
        maxLength={500}
      />
      <div className="char-count">{value.length}/500</div>

      <div className="examples">
        <span className="examples-title">Inspire me</span>
        <div className="examples-chips">
          {EXAMPLES.map((ex, i) => (
            <motion.button
              key={i}
              type="button"
              className="example-chip"
              disabled={loading}
              onClick={() => setValue(ex)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {ex}
            </motion.button>
          ))}
        </div>
      </div>

      <motion.button
        type="submit"
        className="submit-btn"
        disabled={loading || value.trim().length < 3}
        whileHover={{ scale: loading ? 1 : 1.02 }}
        whileTap={{ scale: loading ? 1 : 0.98 }}
      >
        <span className="submit-btn__shine" />
        {loading ? (
          <>
            <span className="submit-btn__spinner" />
            Crafting your {playlistSize}-song playlist...
          </>
        ) : (
          <>Generate {playlistSize} songs</>
        )}
      </motion.button>
    </motion.form>
  );
}
