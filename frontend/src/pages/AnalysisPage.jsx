// frontend/src/pages/AnalysisPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAnalysis } from "../hooks/useAnalysis";
import GlassCard from "../components/GlassCard";
import VoiceInput from "../components/VoiceInput";

const EXAMPLES = [
  { emoji: "😔", text: "I feel so alone lately. Nobody at school seems to understand me and I just sit in my room every evening wondering if things will ever get better." },
  { emoji: "📚", text: "The exams are crushing me. I haven't slept properly in days and I feel like no matter how hard I study, it's never enough. I'm scared I'll fail." },
  { emoji: "✨", text: "I aced my presentation today! My professor gave me amazing feedback and my classmates were so supportive. I feel incredible right now!" },
  { emoji: "😰", text: "I'm really scared about my future. I don't know what career to choose and everyone around me seems to have it all figured out already." },
  { emoji: "💔", text: "My relationship is falling apart. We keep arguing about everything and I feel like I'm losing the one person who truly knew me." },
];

export default function AnalysisPage() {
  const [text, setText] = useState("");
  const { analyze, loading, error } = useAnalysis();
  const navigate = useNavigate();

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    try {
      await analyze(text.trim());
      navigate("/results");
    } catch (_) {}   // error shown via context
  };

  const handleKeyDown = (e) => {
    if (e.ctrlKey && e.key === "Enter") handleAnalyze();
  };

  return (
    <div style={{ maxWidth: "780px", margin: "0 auto", padding: "2.5rem 1.5rem" }}>
      {/* Heading */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1
          className="gradient-purple-pink"
          style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "2.2rem", marginBottom: "0.4rem" }}
        >
          Analyze Your Mind
        </h1>
        <p style={{ color: "rgba(248,248,255,0.45)", marginBottom: "2rem" }}>
          Type freely — our AI listens without judgment and detects what's beneath your words.
        </p>
      </motion.div>

      {/* Toolbar */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
        style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1rem", flexWrap: "wrap" }}
      >
        <VoiceInput onTranscript={(t) => setText(t)} />
        <span style={{ fontSize: "12px", color: "rgba(248,248,255,0.3)" }}>or type below · Ctrl+Enter to analyze</span>
      </motion.div>

      {/* Example chips */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
        style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "1.25rem" }}
      >
        <span style={{ fontSize: "12px", color: "rgba(248,248,255,0.35)", alignSelf: "center" }}>Try an example:</span>
        {EXAMPLES.map(({ emoji, text: ex }) => (
          <motion.button
            key={emoji}
            whileHover={{ scale: 1.04, borderColor: "rgba(155,92,246,0.45)" }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setText(ex)}
            style={{
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)",
              borderRadius: "100px", padding: "5px 14px", fontSize: "12px", fontWeight: 500,
              color: "rgba(248,248,255,0.5)", cursor: "pointer",
              fontFamily: "'Space Grotesk', sans-serif", transition: "all 0.2s",
            }}
          >
            {emoji} {ex.slice(0, 28)}…
          </motion.button>
        ))}
      </motion.div>

      {/* Main textarea card */}
      <GlassCard delay={0.2} style={{ padding: "1.5rem" }}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={"Share what's on your mind…\n\nHow are you feeling today? What's been weighing on you, exciting you, or keeping you up at night?\n\nMindScope listens without judgment. ✨"}
          style={{
            width: "100%", minHeight: "180px", resize: "vertical",
            background: "transparent", border: "none", outline: "none",
            color: "#F8F8FF", fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "1.05rem", lineHeight: 1.75,
          }}
        />

        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          marginTop: "1rem", paddingTop: "1rem", borderTop: "1px solid rgba(255,255,255,0.07)",
        }}>
          <span style={{ fontSize: "12px", color: "rgba(248,248,255,0.3)" }}>
            {text.length} / 2000 characters
          </span>

          <motion.button
            whileHover={{ scale: 1.04, boxShadow: "0 0 35px rgba(155,92,246,0.55)" }}
            whileTap={{ scale: 0.97 }}
            onClick={handleAnalyze}
            disabled={loading || !text.trim()}
            style={{
              display: "flex", alignItems: "center", gap: "10px",
              background: "linear-gradient(135deg, #9B5CF6, #EC4899)",
              color: "#fff", border: "none", borderRadius: "100px",
              padding: "12px 30px", fontSize: "0.95rem", fontWeight: 700,
              cursor: loading || !text.trim() ? "not-allowed" : "pointer",
              opacity: !text.trim() ? 0.5 : 1,
              fontFamily: "'Space Grotesk', sans-serif",
              boxShadow: "0 0 20px rgba(155,92,246,0.3)",
            }}
          >
            {loading ? (
              <>
                <div style={{ width: 18, height: 18, border: "2px solid rgba(255,255,255,0.3)", borderTop: "2px solid #fff", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                Analyzing…
              </>
            ) : (
              <>
                Analyze
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </>
            )}
          </motion.button>
        </div>
      </GlassCard>

      {/* Error */}
      {error && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          style={{
            marginTop: "1rem", background: "rgba(248,113,113,0.10)",
            border: "1px solid rgba(248,113,113,0.25)", borderRadius: "14px",
            padding: "1rem 1.25rem", color: "#FCA5A5", fontSize: "14px",
          }}
        >
          ⚠️ {error}
        </motion.div>
      )}

      {/* Privacy note */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}
        style={{
          marginTop: "1.5rem", background: "rgba(155,92,246,0.06)",
          border: "1px solid rgba(155,92,246,0.15)", borderRadius: "14px",
          padding: "1rem 1.25rem",
        }}
      >
        <p style={{ fontSize: "13px", color: "rgba(196,160,248,0.75)", lineHeight: 1.7 }}>
          🔒 <strong style={{ color: "rgba(196,160,248,0.95)" }}>Your privacy matters.</strong>{" "}
          MindScope is a self-reflection tool, not a substitute for professional mental health care.
          If you're in crisis, please reach out to a counselor or helpline immediately.
        </p>
      </motion.div>

      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
