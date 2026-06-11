// frontend/src/components/GlassCard.jsx
import React from "react";
import { motion } from "framer-motion";

/**
 * Glassmorphism card with optional hover glow.
 * Props: children, style, glowColor, delay, className, onClick
 */
export default function GlassCard({
  children,
  style = {},
  glowColor = "rgba(155,92,246,0.2)",
  delay = 0,
  className = "",
  onClick,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -3, boxShadow: `0 8px 40px ${glowColor}` }}
      onClick={onClick}
      className={`glass ${className}`}
      style={{
        padding: "1.25rem 1.5rem",
        cursor: onClick ? "pointer" : "default",
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}
