import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (l) => Math.round(l).toLocaleString());

  useEffect(() => {
    if (inView) {
      const ctrl = animate(count, to, { duration: 2.2, ease: "easeOut" });
      return ctrl.stop;
    }
  }, [inView, to, count]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

const stats = [
  { value: 350, suffix: "+", label: "Events Curated" },
  { value: 12, suffix: "+", label: "Cities Reached" },
  { value: 6, suffix: " yrs", label: "Of Beautiful Stories" },
  { value: 100, suffix: "%", label: "Heart, Always" },
];

export default function Stats() {
  return (
    <section className="relative py-20 bg-emerald-deep text-cream overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(212,168,87,0.18),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(245,177,180,0.14),transparent_55%)]" />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-10 grid grid-cols-2 md:grid-cols-4 gap-10">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.7 }}
            className="text-center"
          >
            <div className="font-serif text-5xl md:text-6xl gold-text font-light">
              <Counter to={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-2 text-xs tracking-[0.3em] uppercase text-cream/70">
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
