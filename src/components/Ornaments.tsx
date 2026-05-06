import { motion } from "framer-motion";

export function LeafSprig({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <motion.svg
      viewBox="0 0 240 320"
      className={className}
      initial={{ opacity: 0, scale: 0.85, rotate: flip ? 8 : -8 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
      aria-hidden
    >
      <defs>
        <linearGradient id="leafGrad" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#5b8772" />
          <stop offset="1" stopColor="#1f5d4c" />
        </linearGradient>
        <linearGradient id="petalGrad" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#fbcfd1" />
          <stop offset="1" stopColor="#ed8a8e" />
        </linearGradient>
      </defs>
      {/* main stem */}
      <path
        d="M40 20 Q 70 110 60 200 T 80 310"
        fill="none"
        stroke="#1f5d4c"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* leaves */}
      {[
        { cx: 55, cy: 60, rx: 28, ry: 12, rot: -25 },
        { cx: 85, cy: 95, rx: 36, ry: 14, rot: 35 },
        { cx: 50, cy: 140, rx: 32, ry: 13, rot: -45 },
        { cx: 95, cy: 175, rx: 38, ry: 15, rot: 25 },
        { cx: 55, cy: 220, rx: 30, ry: 12, rot: -30 },
        { cx: 100, cy: 255, rx: 34, ry: 13, rot: 40 },
        { cx: 70, cy: 290, rx: 26, ry: 11, rot: -15 },
      ].map((l, i) => (
        <motion.ellipse
          key={i}
          cx={l.cx}
          cy={l.cy}
          rx={l.rx}
          ry={l.ry}
          fill="url(#leafGrad)"
          opacity="0.9"
          transform={`rotate(${l.rot} ${l.cx} ${l.cy})`}
          initial={{ scale: 0, transformOrigin: `${l.cx}px ${l.cy}px` }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.15 * i, duration: 0.7, ease: "easeOut" }}
        />
      ))}
      {/* pink buds */}
      {[
        { cx: 110, cy: 50, r: 9 },
        { cx: 30, cy: 110, r: 7 },
        { cx: 120, cy: 200, r: 8 },
        { cx: 35, cy: 270, r: 6 },
      ].map((b, i) => (
        <motion.circle
          key={`b${i}`}
          cx={b.cx}
          cy={b.cy}
          r={b.r}
          fill="url(#petalGrad)"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6 + i * 0.18, duration: 0.6 }}
        />
      ))}
    </motion.svg>
  );
}

export function GoldFlourish({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 40"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="gFlour" x1="0" x2="1">
          <stop offset="0" stopColor="#b8862c" stopOpacity="0" />
          <stop offset="0.5" stopColor="#d4a857" />
          <stop offset="1" stopColor="#b8862c" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M10 20 Q 50 5, 90 20 T 190 20"
        fill="none"
        stroke="url(#gFlour)"
        strokeWidth="1.5"
      />
      <circle cx="100" cy="20" r="3" fill="#d4a857" />
      <circle cx="70" cy="20" r="1.5" fill="#d4a857" opacity="0.7" />
      <circle cx="130" cy="20" r="1.5" fill="#d4a857" opacity="0.7" />
    </svg>
  );
}

export function CornerSparkles({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div className={className} aria-hidden>
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 bg-gold-400 rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.5, 1.5, 0.5],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.4,
          }}
        />
      ))}
    </div>
  );
}
