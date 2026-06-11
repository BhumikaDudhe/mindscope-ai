// frontend/src/pages/ResultsPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { useAnalysis } from "../hooks/useAnalysis";
import GlassCard from "../components/GlassCard";
import ProgressBar from "../components/ProgressBar";
import RiskMeter from "../components/RiskMeter";

const EMOTION_COLORS = {
  joy: "#34D399", sadness: "#60A5FA", anger: "#F87171",
  fear: "#FBBF24", anxiety: "#C084FC", love: "#F472B6", neutral: "#94A3B8",
};
const EMOTION_EMOJI = {
  joy: "😊", sadness: "😢", anger: "😠", fear: "😨", anxiety: "😰", love: "💕", neutral: "😐",
};

function cap(s) { return s ? s[0].toUpperCase() + s.slice(1) : ""; }
function pct(n) { return Math.round((n || 0) * 100); }

export default function ResultsPage() {
  const { result } = useAnalysis();
  const navigate = useNavigate();

  if (!result) {
    return (
      <div style={{ textAlign: "center", padding: "4rem 2rem", color: "rgba(248,248,255,0.45)" }}>
        <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>No analysis yet.</p>
        <button
          onClick={() => navigate("/analyze")}
          style={{
            background: "linear-gradient(135deg,#9B5CF6,#EC4899)", color: "#fff",
            border: "none", borderRadius: "100px", padding: "12px 28px",
            fontSize: "0.95rem", fontWeight: 700, cursor: "pointer",
            fontFamily: "'Space Grotesk',sans-serif",
          }}
        >
          Go Analyze →
        </button>
      </div>
    );
  }

  const { sentiment, emotions, top_emotion, intent, toxicity, risk, text } = result;
  const sentPos = sentiment.label === "POSITIVE";
  const topEmotion = emotions[0];
  const sortedIntents = [...intent].sort((a, b) => b.score - a.score);

  // Chart data
  const emotionChartData = emotions.map((e) => ({
    subject: cap(e.label), value: pct(e.score), fullMark: 100,
  }));
  const intentChartData = sortedIntents.slice(0, 5).map((i) => ({
    name: cap(i.label), value: pct(i.score),
  }));
  const pieData = emotions.map((e) => ({ name: cap(e.label), value: pct(e.score) }));

  // Download report
  const downloadReport = () => {
    const lines = [
      "MINDSCOPE AI — WELLNESS REPORT",
      `Generated: ${new Date().toLocaleString()}`,
      "",
      `Text: "${text}"`,
      "",
      `Sentiment: ${sentiment.label} (${pct(sentiment.score)}%)`,
      `Top Emotion: ${cap(top_emotion)}`,
      `Top Intent: ${cap(result.top_intent)}`,
      `Toxicity: ${toxicity.label}`,
      `Risk Level: ${risk.level} — ${risk.reason}`,
      "",
      "Crisis resources (if needed):",
      "iCall India: 9152987821",
      "988 Lifeline (US): 988",
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "mindscope-report.txt";
    a.click();
  };

  return (
    <div style={{ maxWidth: "920px", margin: "0 auto", padding: "2.5rem 1.5rem" }}>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1
          className="gradient-purple-pink"
          style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "2.2rem", marginBottom: "0.4rem" }}
        >
          Your Analysis
        </h1>
        <p style={{ color: "rgba(248,248,255,0.4)", marginBottom: "2rem", fontSize: "14px" }}>
          "{text.slice(0, 100)}{text.length > 100 ? "…" : ""}"
        </p>
      </motion.div>

      {/* Top 4 cards grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "1rem", marginBottom: "1rem" }}>

        {/* Sentiment */}
        <GlassCard delay={0.05}>
          <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(248,248,255,0.4)", marginBottom: "0.6rem" }}>Sentiment</div>
          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: "1.5rem", color: sentPos ? "#34D399" : "#F87171" }}>
            {sentPos ? "😊 Positive" : "😔 Negative"}
          </div>
          <div style={{ fontSize: "13px", color: "rgba(248,248,255,0.4)", marginTop: "4px" }}>Confidence: {pct(sentiment.score)}%</div>
          <ProgressBar value={pct(sentiment.score)} color={sentPos ? "#34D399" : "#F87171"} />
        </GlassCard>

        {/* Top Emotion */}
        <GlassCard delay={0.1}>
          <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(248,248,255,0.4)", marginBottom: "0.6rem" }}>Top Emotion</div>
          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: "1.4rem", color: EMOTION_COLORS[top_emotion] || "#C4A0F8" }}>
            {EMOTION_EMOJI[top_emotion] || "🧠"} {cap(top_emotion)}
          </div>
          <div style={{ fontSize: "13px", color: "rgba(248,248,255,0.4)", marginTop: "4px" }}>Score: {pct(topEmotion?.score)}%</div>
          <ProgressBar value={pct(topEmotion?.score)} color={EMOTION_COLORS[top_emotion] || "#C4A0F8"} />
        </GlassCard>

        {/* Toxicity */}
        <GlassCard delay={0.15}>
          <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(248,248,255,0.4)", marginBottom: "0.6rem" }}>Toxicity</div>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "6px 16px", borderRadius: "100px", fontSize: "14px", fontWeight: 700,
            background: toxicity.label === "NON-TOXIC" ? "rgba(52,211,153,0.12)" : "rgba(248,113,113,0.12)",
            color: toxicity.label === "NON-TOXIC" ? "#34D399" : "#F87171",
            border: `1px solid ${toxicity.label === "NON-TOXIC" ? "rgba(52,211,153,0.25)" : "rgba(248,113,113,0.25)"}`,
            marginTop: "6px",
          }}>
            {toxicity.label === "NON-TOXIC" ? "✓" : "⚠"} {toxicity.label}
          </span>
          <div style={{ fontSize: "13px", color: "rgba(248,248,255,0.4)", marginTop: "10px" }}>Score: {pct(toxicity.score)}%</div>
          <ProgressBar value={pct(toxicity.score)} color={toxicity.label === "TOXIC" ? "#F87171" : "#34D399"} />
        </GlassCard>

        {/* Risk */}
        <GlassCard delay={0.2}>
          <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(248,248,255,0.4)", marginBottom: "0.75rem" }}>Risk Level</div>
          <RiskMeter level={risk.level} reason={risk.reason} />
        </GlassCard>
      </div>

      {/* Intent full-width */}
      <GlassCard delay={0.25} style={{ marginBottom: "1rem" }}>
        <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(248,248,255,0.4)", marginBottom: "1rem" }}>Intent Classification</div>
        {sortedIntents.map((item, i) => (
          <div key={item.label} style={{ marginBottom: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "4px" }}>
              <span style={{ fontWeight: 500, color: i === 0 ? "#C4A0F8" : "#F8F8FF" }}>{cap(item.label)}</span>
              <span style={{ color: "rgba(248,248,255,0.4)" }}>{pct(item.score)}%</span>
            </div>
            <ProgressBar value={pct(item.score)} color={i === 0 ? "linear-gradient(90deg,#9B5CF6,#06B6D4)" : "rgba(155,92,246,0.4)"} height={5} />
          </div>
        ))}
      </GlassCard>

      {/* Charts */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "1rem", marginBottom: "1.5rem" }}>

        <GlassCard delay={0.3}>
          <div style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(248,248,255,0.4)", marginBottom: "1rem" }}>Emotion Radar</div>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={emotionChartData}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "rgba(248,248,255,0.5)", fontSize: 11 }} />
              <Radar name="Emotion" dataKey="value" stroke="#9B5CF6" fill="#9B5CF6" fillOpacity={0.25} />
            </RadarChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard delay={0.35}>
          <div style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(248,248,255,0.4)", marginBottom: "1rem" }}>Emotion Distribution</div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={EMOTION_COLORS[emotions[i]?.label] || "#888"} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => `${v}%`} contentStyle={{ background: "#0F0A1E", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "10px", color: "#F8F8FF", fontSize: "12px" }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "11px", color: "rgba(248,248,255,0.5)" }} />
            </PieChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard delay={0.4} style={{ gridColumn: "1 / -1" }}>
          <div style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(248,248,255,0.4)", marginBottom: "1rem" }}>Intent Confidence</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={intentChartData} layout="vertical" margin={{ left: 20 }}>
              <XAxis type="number" domain={[0, 100]} tick={{ fill: "rgba(248,248,255,0.4)", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" width={130} tick={{ fill: "rgba(248,248,255,0.6)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v) => `${v}%`} contentStyle={{ background: "#0F0A1E", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "10px", color: "#F8F8FF", fontSize: "12px" }} />
              <Bar dataKey="value" radius={[0, 6, 6, 0]} fill="url(#intentGrad)" />
              <defs>
                <linearGradient id="intentGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#6366F1" />
                  <stop offset="100%" stopColor="#06B6D4" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Crisis resources if medium/high risk */}
      {risk.level !== "LOW" && risk.resources && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          style={{ background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.2)", borderRadius: "16px", padding: "1.25rem 1.5rem", marginBottom: "1.5rem" }}
        >
          <p style={{ fontWeight: 700, color: "#FCA5A5", marginBottom: "0.75rem" }}>
            🚨 It sounds like you might need some support. You're not alone.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {risk.resources.map((r) => (
              <span key={r.name} style={{ background: "rgba(248,113,113,0.12)", border: "1px solid rgba(248,113,113,0.2)", borderRadius: "100px", padding: "5px 14px", fontSize: "12px", fontWeight: 600, color: "#FCA5A5" }}>
                {r.name}: {r.contact}
              </span>
            ))}
          </div>
        </motion.div>
      )}

      {/* Actions */}
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        <motion.button
          whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
          onClick={() => navigate("/analyze")}
          style={{ background: "linear-gradient(135deg,#9B5CF6,#EC4899)", color: "#fff", border: "none", borderRadius: "100px", padding: "12px 28px", fontSize: "0.95rem", fontWeight: 700, cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif" }}
        >
          Analyze Again
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          onClick={downloadReport}
          style={{ background: "transparent", color: "rgba(248,248,255,0.55)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "100px", padding: "12px 24px", fontSize: "0.95rem", fontWeight: 500, cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif" }}
        >
          ⬇ Download Report
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          onClick={() => navigate("/dashboard")}
          style={{ background: "transparent", color: "rgba(248,248,255,0.55)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "100px", padding: "12px 24px", fontSize: "0.95rem", fontWeight: 500, cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif" }}
        >
          View Dashboard →
        </motion.button>
      </div>
    </div>
  );
}
