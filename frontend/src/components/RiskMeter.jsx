// frontend/src/components/RiskMeter.jsx
import React from "react";
import { motion } from "framer-motion";

const RISK_CONFIG = {
  LOW:    { color: "#34D399", pct: 15,  emoji: "✅", label: "Low Risk" },
  MEDIUM: { color: "#FBBF24", pct: 50,  emoji: "⚠️", label: "Medium Risk" },
  HIGH:   { color: "#F87171", pct: 85,  emoji: "🚨", label: "High Risk" },
};

export default function RiskMeter({ level = "LOW", reason = "" }) {
  const cfg = RISK_CONFIG[level] || RISK_CONFIG.LOW;

  return (
    <div>
      {/* Level badge */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
        <span style={{ fontSize: "1.6rem" }}>{cfg.emoji}</span>
        <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: "1.4rem", color: cfg.color }}>
          {cfg.label}
        </span>
      </div>

      {/* Track */}
      <div style={{ position: "relative", height: "10px", borderRadius: "100px", overflow: "hidden", background: "rgba(255,255,255,0.08)" }}>
        {/* Colour segments */}
        <div style={{ position: "absolute", inset: 0, display: "flex" }}>
          <div style={{ flex: 1, background: "rgba(52,211,153,0.25)" }} />
          <div style={{ flex: 1, background: "rgba(251,191,36,0.25)" }} />
          <div style={{ flex: 1, background: "rgba(248,113,113,0.25)" }} />
        </div>
        {/* Marker */}
        <motion.div
          initial={{ left: "0%" }}
          animate={{ left: `${cfg.pct}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{
            position: "absolute", top: "50%", transform: "translate(-50%,-50%)",
            width: "14px", height: "14px", borderRadius: "50%",
            background: cfg.color, boxShadow: `0 0 10px ${cfg.color}`,
            border: "2px solid rgba(6,3,15,0.8)",
          }}
        />
      </div>

      {/* Reason */}
      {reason && (
        <p style={{
          marginTop: "10px", fontSize: "13px", lineHeight: 1.6,
          color: "rgba(248,248,255,0.5)",
          background: "rgba(255,255,255,0.04)", borderRadius: "10px", padding: "8px 12px",
        }}>
          {reason}
        </p>
      )}
    </div>
  );
}
