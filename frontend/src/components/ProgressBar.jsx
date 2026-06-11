// frontend/src/components/ProgressBar.jsx
import { useEffect, useState } from "react";

/**
 * Animated progress bar.
 * Props: value (0-100), color (CSS string), height (px)
 */
export default function ProgressBar({
  value = 0,
  color = "linear-gradient(90deg, #9B5CF6, #EC4899)",
  height = 6,
}) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setWidth(value), 80);
    return () => clearTimeout(t);
  }, [value]);

  return (
    <div
      style={{
        background: "rgba(255,255,255,0.08)",
        borderRadius: "100px",
        height: `${height}px`,
        overflow: "hidden",
        marginTop: "8px",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${width}%`,
          background: color,
          borderRadius: "100px",
          transition: "width 0.9s cubic-bezier(0.4,0,0.2,1)",
        }}
      />
    </div>
  );
}
