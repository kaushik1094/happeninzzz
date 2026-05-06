import { motion } from "framer-motion";

const items = [
  "Weddings",
  "Engagements",
  "Haldi",
  "Mehendi",
  "Receptions",
  "Birthdays",
  "Baby Showers",
  "Sangeet",
  "Cocktails",
];

export default function Marquee() {
  return (
    <div className="relative bg-emerald-deep text-cream py-6 overflow-hidden border-y border-gold-400/30">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,168,87,0.12),transparent_60%)]" />
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        className="flex gap-12 whitespace-nowrap"
      >
        {[...items, ...items, ...items].map((it, i) => (
          <span
            key={i}
            className="font-serif italic text-2xl md:text-3xl flex items-center gap-12"
          >
            {it}
            <span className="text-gold-400">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
