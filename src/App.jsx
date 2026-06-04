import { AnimatePresence, motion } from "framer-motion";
import { usePlaylist } from "./hooks/usePlaylist";
import HeroBackground from "./components/HeroBackground";
import PromptInput from "./components/PromptInput";
import EmotionBadge from "./components/EmotionBadge";
import PlaylistCard from "./components/PlaylistCard";
import LoadingState from "./components/LoadingState";
import "./App.css";

export default function App() {
  const {
    playlist,
    emotion,
    playlistSize,
    setPlaylistSize,
    loading,
    error,
    phase,
    generate,
  } = usePlaylist();

  return (
    <div className="app">
      <HeroBackground />

      <div className="app__content">
        <motion.header
          className="header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1>
            <span className="header__line1">Mood</span>
            <span className="header__line2">to Playlist</span>
          </h1>
          <p>
            Speak your feelings. Choose your length. Get a playlist engineered
            for your emotional wavelength.
          </p>
        </motion.header>

        <PromptInput
          onSubmit={generate}
          loading={loading}
          playlistSize={playlistSize}
          onPlaylistSizeChange={setPlaylistSize}
        />

        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              className="error-banner"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {loading && (
            <LoadingState phase={phase} playlistSize={playlistSize} />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {!loading && emotion && playlist?.length > 0 && (
            <motion.section
              className="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <EmotionBadge
                emotion={emotion.label}
                intensity={emotion.intensity}
                targetValence={emotion.target_valence}
                count={playlist.length}
              />
              <motion.h2
                className="results__title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Your {playlist.length}-song playlist
              </motion.h2>
              <div className="playlist-list">
                {playlist.map((song, i) => (
                  <PlaylistCard
                    key={`${song.title}-${song.artist}-${i}`}
                    song={song}
                    index={i}
                  />
                ))}
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
