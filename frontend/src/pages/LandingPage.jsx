// frontend/src/pages/LandingPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const FEATURES = [
  { icon: "🧠", label: "Emotion Detection" },
  { icon: "📊", label: "Sentiment Analysis" },
  { icon: "🎯", label: "Intent Classification" },
  { icon: "🛡️", label: "Risk Detection" },
  { icon: "🎙️", label: "Voice Input" },
  { icon: "📈", label: "Analytics Dashboard" },
];

const ORB_STYLES = [
  { width: 500, height: 500, background: "#9B5CF6", top: -150, left: -150, delay: 0 },
  { width: 400, height: 400, background: "#EC4899", bottom: -80, right: -100, delay: -3 },
  { width: 300, height: 300, background: "#06B6D4", top: "45%", left: "45%", delay: -5 },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        textAlign: "center", padding: "2rem", position: "relative", overflow: "hidden",
        background: "#06030F",
      }}
    >
      {/* Ambient orbs */}
      {ORB_STYLES.map((orb, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -30, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 8 + i, delay: orb.delay, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            width: orb.width, height: orb.height,
            borderRadius: "50%",
            background: orb.background,
            filter: "blur(90px)", opacity: 0.18,
            top: orb.top, left: orb.left,
            bottom: orb.bottom, right: orb.right,
            pointerEvents: "none",
          }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        style={{ position: "relative", zIndex: 1, maxWidth: "760px" }}
      >
        {/* Badge */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(155,92,246,0.12)",
            border: "1px solid rgba(155,92,246,0.28)",
            color: "#C4A0F8", fontSize: "12px", fontWeight: 600,
            letterSpacing: "0.08em", textTransform: "uppercase",
            padding: "7px 18px", borderRadius: "100px", marginBottom: "1.75rem",
          }}
        >
          <span style={{
            width: 7, height: 7, borderRadius: "50%", background: "#9B5CF6",
            animation: "pulse 2s infinite",
          }} />
          AI-Powered Emotional Wellness
        </motion.div>

        {/* Headline */}
        <h1
          className="gradient-purple-pink"
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(2.4rem, 6vw, 4.5rem)",
            fontWeight: 800, lineHeight: 1.08,
            letterSpacing: "-0.025em",
            marginBottom: "1.25rem",
          }}
        >
          Understand your emotions<br />with AI
        </h1>

        <p style={{
          fontSize: "1.1rem", color: "rgba(248,248,255,0.5)",
          lineHeight: 1.75, maxWidth: "480px", margin: "0 auto 2.5rem",
        }}>
          MindScope analyzes your words to detect sentiment, emotions, and intent
          — a safe space for students to explore their mental wellness.
        </p>

        {/* CTAs */}
        <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap", marginBottom: "3rem" }}>
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: "0 0 50px rgba(155,92,246,0.6)" }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/analyze")}
            style={{
              background: "linear-gradient(135deg, #9B5CF6, #EC4899)",
              color: "#fff", border: "none", borderRadius: "100px",
              padding: "15px 36px", fontSize: "1rem", fontWeight: 700,
              cursor: "pointer", fontFamily: "'Space Grotesk', sans-serif",
              boxShadow: "0 0 30px rgba(155,92,246,0.45)",
              display: "flex", alignItems: "center", gap: "10px",
            }}
          >
            Start Analysis
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/dashboard")}
            style={{
              background: "transparent", color: "rgba(248,248,255,0.55)",
              border: "1px solid rgba(255,255,255,0.12)", borderRadius: "100px",
              padding: "15px 30px", fontSize: "1rem", fontWeight: 500,
              cursor: "pointer", fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            View Dashboard
          </motion.button>
        </div>

        {/* Feature pills */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center" }}>
          {FEATURES.map(({ icon, label }) => (
            <motion.span
              key={label}
              whileHover={{ scale: 1.06, borderColor: "rgba(155,92,246,0.4)" }}
              style={{
                display: "inline-flex", alignItems: "center", gap: "6px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "rgba(248,248,255,0.55)",
                fontSize: "13px", fontWeight: 500,
                padding: "7px 16px", borderRadius: "100px",
                cursor: "default", transition: "all 0.2s",
              }}
            >
              {icon} {label}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
