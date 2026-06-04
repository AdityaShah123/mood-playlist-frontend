import { motion } from "framer-motion";

const PALETTES = [
  "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
  "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
  "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
];

export default function PlaylistCard({ song, index }) {
  const v = song.valence ?? 0.5;
  const art = PALETTES[index % PALETTES.length];

  return (
    <motion.article
      className="playlist-card glass"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.04, duration: 0.35 }}
      whileHover={{ scale: 1.01, x: 4 }}
    >
      <div className="playlist-card__art" style={{ background: art }}>
        <span className="playlist-card__num">{index + 1}</span>
      </div>
      <div className="playlist-card__body">
        <h3 className="playlist-card__title">{song.title}</h3>
        <p className="playlist-card__artist">{song.artist}</p>
        {song.genre && <span className="playlist-card__genre">{song.genre}</span>}
      </div>
      <div className="playlist-card__metrics">
        <div className="valence-meter">
          <div className="valence-meter__fill" style={{ width: `${v * 100}%` }} />
        </div>
        <span className="valence-text">{v.toFixed(2)}</span>
        <span className="sim-text">match {(song.similarity_score * 100).toFixed(0)}%</span>
      </div>
    </motion.article>
  );
}
