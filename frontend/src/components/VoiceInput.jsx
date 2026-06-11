// frontend/src/components/VoiceInput.jsx
import React, { useState, useRef } from "react";
import { motion } from "framer-motion";

/**
 * Voice input button using Web Speech API.
 * Props: onTranscript(text: string) — called with final transcript
 */
export default function VoiceInput({ onTranscript }) {
  const [recording, setRecording] = useState(false);
  const recognitionRef = useRef(null);

  const isSupported =
    typeof window !== "undefined" &&
    ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);

  const start = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SR();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = "en-US";

    rec.onresult = (e) => {
      let transcript = "";
      for (let i = 0; i < e.results.length; i++) {
        transcript += e.results[i][0].transcript;
      }
      onTranscript(transcript);
    };
    rec.onend = () => setRecording(false);

    rec.start();
    recognitionRef.current = rec;
    setRecording(true);
  };

  const stop = () => {
    recognitionRef.current?.stop();
    setRecording(false);
  };

  if (!isSupported) {
    return (
      <span style={{ fontSize: "12px", color: "rgba(248,248,255,0.35)" }}>
        Voice input not supported in this browser
      </span>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      onClick={recording ? stop : start}
      style={{
        display: "flex", alignItems: "center", gap: "8px",
        background: recording ? "rgba(248,113,113,0.12)" : "rgba(6,182,212,0.10)",
        color: recording ? "#F87171" : "#06B6D4",
        border: `1px solid ${recording ? "rgba(248,113,113,0.3)" : "rgba(6,182,212,0.25)"}`,
        borderRadius: "100px", padding: "8px 18px",
        fontSize: "13px", fontWeight: 500, cursor: "pointer",
        fontFamily: "'Space Grotesk', sans-serif",
        animation: recording ? "pulse 1s infinite" : "none",
      }}
    >
      {/* Mic icon */}
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v5M8 23h8" />
      </svg>
      {recording ? "● Stop" : "Voice Input"}
    </motion.button>
  );
}
