import { motion } from "framer-motion";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1920&q=80&auto=format&fit=crop";

export default function HeroBackground() {
  return (
    <div className="hero-bg" aria-hidden="true">
      <div
        className="hero-bg__image"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
      />
      <div className="hero-bg__overlay" />
      <motion.div
        className="orb orb-1"
        animate={{ x: [0, 80, -40, 0], y: [0, -60, 40, 0], scale: [1, 1.2, 0.9, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="orb orb-2"
        animate={{ x: [0, -100, 50, 0], y: [0, 70, -30, 0], scale: [1, 0.85, 1.15, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="orb orb-3"
        animate={{ x: [0, 60, -80, 0], y: [0, 40, 80, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="hero-bg__grain" />
    </div>
  );
}
