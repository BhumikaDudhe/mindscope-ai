// frontend/src/components/Navbar.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const LINKS = [
  { to: "/analyze",   label: "Analyze" },
  { to: "/results",   label: "Results" },
  { to: "/dashboard", label: "Dashboard" },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(6,3,15,0.85)",
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        display: "flex", alignItems: "center",
        justifyContent: "space-between",
        padding: "0.9rem 2rem",
      }}
    >
      {/* Logo */}
      <Link to="/" style={{ textDecoration: "none" }}>
        <span
          className="gradient-purple-pink"
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800, fontSize: "1.25rem",
          }}
        >
          MindScope AI
        </span>
      </Link>

      {/* Nav links */}
      <div style={{ display: "flex", gap: "6px" }}>
        {LINKS.map(({ to, label }) => {
          const active = pathname === to;
          return (
            <Link key={to} to={to} style={{ textDecoration: "none" }}>
              <motion.span
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: "inline-block",
                  padding: "7px 18px",
                  borderRadius: "100px",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  background: active ? "rgba(155,92,246,0.15)" : "transparent",
                  border: active ? "1px solid rgba(155,92,246,0.35)" : "1px solid transparent",
                  color: active ? "#C4A0F8" : "rgba(248,248,255,0.5)",
                }}
              >
                {label}
              </motion.span>
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}
