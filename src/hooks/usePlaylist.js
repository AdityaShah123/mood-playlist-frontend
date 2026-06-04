import { useState } from "react";
import client from "../api/client";

export function usePlaylist() {
  const [playlist, setPlaylist] = useState(null);
  const [emotion, setEmotion] = useState(null);
  const [playlistSize, setPlaylistSize] = useState(20);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [phase, setPhase] = useState("idle");

  async function waitForModels(maxAttempts = 15) {
    for (let i = 0; i < maxAttempts; i++) {
      await new Promise((r) => setTimeout(r, 5000));
      const health = await client.get("/health");
      if (health.data.models_loaded) return;
    }
    throw new Error("Server is still loading models. Please try again in a minute.");
  }

  async function generate(prompt, size = playlistSize) {
    setLoading(true);
    setError(null);
    setPlaylist(null);
    setEmotion(null);

    try {
      setPhase("checking");
      const health = await client.get("/health");
      if (!health.data.models_loaded) {
        setPhase("warming");
        await waitForModels();
      }

      setPhase("generating");
      const response = await client.post("/generate", {
        prompt,
        playlist_size: size,
      });
      setPlaylist(response.data.playlist);
      setEmotion({
        label: response.data.emotion,
        intensity: response.data.intensity,
        target_valence: response.data.target_valence,
      });
      setPhase("done");
    } catch (err) {
      const message =
        err.response?.data?.detail ||
        err.message ||
        "Something went wrong. Try again.";
      setError(typeof message === "string" ? message : JSON.stringify(message));
      setPhase("error");
    } finally {
      setLoading(false);
    }
  }

  return {
    playlist,
    emotion,
    playlistSize,
    setPlaylistSize,
    loading,
    error,
    phase,
    generate,
  };
}
