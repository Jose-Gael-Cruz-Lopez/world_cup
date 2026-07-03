import { useState, useEffect } from "react";
import { motion } from "motion/react";

// Card spec (from Figma)
const CARD = 154;
const GAP = 17.6;
const RADIUS = 26.4;
const PITCH = CARD + GAP; // 171.6 - distance between adjacent cards

// Slow, steady downward drift: seconds to travel exactly one card+gap.
const SECONDS_PER_TILE = 7;

function Card() {
  return (
    <div
      style={{
        boxSizing: "border-box",
        width: CARD,
        height: CARD,
        background: "#FFFFFF",
        border: "0.707672px solid rgba(255, 255, 255, 0.05)",
        boxShadow: "0px 4.4px 15px rgba(0, 0, 0, 0.2)",
        borderRadius: RADIUS,
        position: "relative",
        flex: "none",
      }}
    >
      {/* Inner sheen: subtle diagonal gradient overlay */}
      <div
        style={{
          position: "absolute",
          width: 152.9,
          height: 152.9,
          left: 0.55,
          top: 0.55,
          borderRadius: RADIUS,
          background:
            "linear-gradient(135deg, rgba(255, 255, 255, 0.02) 0%, rgba(0, 0, 0, 0) 100%)",
        }}
      />
    </div>
  );
}

export default function TileGrid() {
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const update = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  if (!size.w) return null;

  // Enough columns/rows to cover the whole viewport, plus buffer for the loop.
  const cols = Math.ceil(size.w / PITCH) + 1;
  const rows = Math.ceil(size.h / PITCH) + 3;

  // Center the columns so the grid bleeds symmetrically off both side edges.
  const gridW = cols * PITCH - GAP;
  const startX = (size.w - gridW) / 2;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* A single animated wrapper drives the whole grid, so every column shares
          one transform and they stay perfectly in sync. Drifts down by exactly
          one card+gap, then loops - seamless because the pattern repeats every PITCH. */}
      <motion.div
        className="absolute inset-0"
        animate={{ y: [0, PITCH] }}
        transition={{
          duration: SECONDS_PER_TILE,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop",
        }}
      >
        {Array.from({ length: cols }).map((_, c) => (
          <div
            key={c}
            style={{
              position: "absolute",
              left: startX + c * PITCH,
              top: -PITCH, // start one row above the top edge so the loop never shows a gap
              width: CARD,
              display: "flex",
              flexDirection: "column",
              gap: GAP,
            }}
          >
            {Array.from({ length: rows }).map((_, r) => (
              <Card key={r} />
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
