// frontend/src/pages/DashboardPage.jsx
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  Cell, Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis, YAxis,
} from "recharts";
import GlassCard from "../components/GlassCard";
import { useAnalysis } from "../hooks/useAnalysis";

const EMOTION_COLORS = {
  joy: "#34D399", sadness: "#60A5FA", anger: "#F87171",
  fear: "#FBBF24", anxiety: "#C084FC", love: "#F472B6", neutral: "#94A3B8",
};
const EMOTION_EMOJI = {
  joy: "😊", sadness: "😢", anger: "😠", fear: "😨", anxiety: "😰", love: "💕", neutral: "😐",
};
function cap(s) { return s ? s[0].toUpperCase() + s.slice(1) : "—"; }
function pct(n) { return Math.round((n || 0) * 100); }

export default function DashboardPage() {
  const { history, fetchStats } = useAnalysis();
const [stats, setStats] = useState(null);

useEffect(() => {
  fetchStats()
    .then(setStats)
    .catch(() => setStats(null));
}, [fetchStats]);

  // Use session history if backend stats unavailable
  const total = stats?.total_analyses ?? history.length;

  const emotionCounts = {};
  history.forEach((r) => {
    emotionCounts[r.top_emotion] = (emotionCounts[r.top_emotion] || 0) + 1;
  });
  const topEmotion = Object.entries(emotionCounts).sort((a, b) => b[1] - a[1])[0]?.[0];

  const positiveCount = history.filter((r) => r.sentiment.label === "POSITIVE").length;
  const posRate = history.length ? Math.round((positiveCount / history.length) * 100) : 0;

  const riskCounts = history.reduce((acc, r) => {
    acc[r.risk.level] = (acc[r.risk.level] || 0) + 1;
    return acc;
  }, {});
  const topRisk = Object.entries(riskCounts).sort((a, b) => b[1] - a[1])[0]?.[0];

  // Charts from session history
  const emotionPieData = Object.entries(emotionCounts).map(([label, count]) => ({
    name: cap(label), value: count, color: EMOTION_COLORS[label] || "#888",
  }));

  const sentimentBarData = history.slice(-10).map((r, i) => ({
    name: `#${i + 1}`,
    value: r.sentiment.label === "POSITIVE" ? pct(r.sentiment.score) : -pct(r.sentiment.score),
    label: r.sentiment.label,
  }));

  const riskBarData = [
    { name: "Low", value: riskCounts.LOW || 0, fill: "#34D399" },
    { name: "Medium", value: riskCounts.MEDIUM || 0, fill: "#FBBF24" },
    { name: "High", value: riskCounts.HIGH || 0, fill: "#F87171" },
  ];

  const STAT_CARDS = [
    { label: "Total Analyses", value: total || 0, color: "#C4A0F8" },
    { label: "Top Emotion", value: topEmotion ? `${EMOTION_EMOJI[topEmotion]} ${cap(topEmotion)}` : "—", color: EMOTION_COLORS[topEmotion] || "#F8F8FF" },
    { label: "Positive Rate", value: history.length ? `${posRate}%` : "—", color: posRate >= 50 ? "#34D399" : "#F87171" },
    { label: "Common Risk", value: topRisk || "—", color: topRisk === "LOW" ? "#34D399" : topRisk === "MEDIUM" ? "#FBBF24" : "#F87171" },
  ];

  const tooltipStyle = {
    background: "#0F0A1E", border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: "10px", color: "#F8F8FF", fontSize: "12px",
  };

  return (
    <div style={{ maxWidth: "920px", margin: "0 auto", padding: "2.5rem 1.5rem" }}>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1
          className="gradient-cyan-indigo"
          style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "2.2rem", marginBottom: "0.4rem" }}
        >
          Wellness Dashboard
        </h1>
        <p style={{ color: "rgba(248,248,255,0.4)", marginBottom: "2rem" }}>
          {history.length === 0
            ? "No analyses yet — go analyze some text to see your trends here!"
            : `Showing insights from ${history.length} session analyse${history.length !== 1 ? "s" : ""}.`}
        </p>
      </motion.div>

      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
        {STAT_CARDS.map(({ label, value, color }, i) => (
          <GlassCard key={label} delay={i * 0.07}>
            <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(248,248,255,0.4)", marginBottom: "6px" }}>{label}</div>
            <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "1.6rem", color }}>{value}</div>
          </GlassCard>
        ))}
      </div>

      {/* Charts grid */}
      {history.length === 0 ? (
        <GlassCard delay={0.3} style={{ textAlign: "center", padding: "4rem" }}>
          <p style={{ fontSize: "3rem", marginBottom: "1rem" }}>📊</p>
          <p style={{ fontSize: "1rem", color: "rgba(248,248,255,0.4)", lineHeight: 1.7 }}>
            Your analytics will appear here once you've completed at least one analysis.
          </p>
        </GlassCard>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "1rem" }}>

          {/* Emotion Pie */}
          <GlassCard delay={0.2}>
            <div style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(248,248,255,0.4)", marginBottom: "1rem" }}>Emotion Distribution</div>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={emotionPieData} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={3} dataKey="value">
                  {emotionPieData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "11px", color: "rgba(248,248,255,0.5)" }} />
              </PieChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Risk Distribution */}
          <GlassCard delay={0.25}>
            <div style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(248,248,255,0.4)", marginBottom: "1rem" }}>Risk Distribution</div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={riskBarData} barSize={40}>
                <XAxis dataKey="name" tick={{ fill: "rgba(248,248,255,0.5)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "rgba(248,248,255,0.4)", fontSize: 10 }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {riskBarData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Sentiment History (full width) */}
          <GlassCard delay={0.3} style={{ gridColumn: "1 / -1" }}>
            <div style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(248,248,255,0.4)", marginBottom: "1rem" }}>Sentiment History (last 10)</div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={sentimentBarData} barSize={28}>
                <XAxis dataKey="name" tick={{ fill: "rgba(248,248,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[-100, 100]} tick={{ fill: "rgba(248,248,255,0.4)", fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip formatter={(v) => `${Math.abs(v)}%`} contentStyle={tooltipStyle} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {sentimentBarData.map((entry, i) => (
                    <Cell key={i} fill={entry.value >= 0 ? "#34D399" : "#F87171"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Recent emotion log */}
          <GlassCard delay={0.35} style={{ gridColumn: "1 / -1" }}>
            <div style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(248,248,255,0.4)", marginBottom: "1rem" }}>Recent Emotion Log</div>
            <ul style={{ listStyle: "none" }}>
              {history.slice(0, 8).map((r, i) => (
                <li key={i} style={{
                  display: "flex", alignItems: "center", gap: "12px",
                  padding: "9px 0", borderBottom: i < Math.min(history.length - 1, 7) ? "1px solid rgba(255,255,255,0.06)" : "none",
                  fontSize: "13px",
                }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: EMOTION_COLORS[r.top_emotion] || "#888", flexShrink: 0 }} />
                  <span style={{ flex: 1, color: "rgba(248,248,255,0.75)" }}>{r.text.slice(0, 70)}{r.text.length > 70 ? "…" : ""}</span>
                  <span style={{ color: EMOTION_COLORS[r.top_emotion] || "#888", fontWeight: 600, flexShrink: 0 }}>
                    {EMOTION_EMOJI[r.top_emotion]} {cap(r.top_emotion)}
                  </span>
                  <span style={{ color: "rgba(248,248,255,0.25)", fontSize: "11px", flexShrink: 0 }}>{r.sentiment.label === "POSITIVE" ? "✅" : "❌"}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
