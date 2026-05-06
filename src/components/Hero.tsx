import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, Sparkles } from "lucide-react";
import logo from "../assets/logo.png";
import { LeafSprig, GoldFlourish, CornerSparkles } from "./Ornaments";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yLogo = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yLeafL = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const yLeafR = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen overflow-hidden bg-marble-blush grain"
    >
      {/* layered painted blobs */}
      <div className="absolute -top-40 -left-40 w-[28rem] h-[28rem] rounded-full bg-blush-200/60 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-[32rem] h-[32rem] rounded-full bg-gold-400/20 blur-3xl" />
      <div className="absolute top-1/3 right-10 w-72 h-72 rounded-full bg-emerald-sage/15 blur-3xl" />

      {/* leaf sprigs corners */}
      <motion.div
        style={{ y: yLeafL }}
        className="absolute top-0 left-0 w-64 md:w-80 lg:w-96 pointer-events-none"
      >
        <LeafSprig className="w-full h-auto" />
      </motion.div>
      <motion.div
        style={{ y: yLeafR }}
        className="absolute bottom-0 right-0 w-64 md:w-80 lg:w-96 pointer-events-none"
      >
        <LeafSprig className="w-full h-auto" flip />
      </motion.div>

      <CornerSparkles className="absolute inset-0 pointer-events-none" />

      {/* content */}
      <motion.div
        style={{ opacity, y: yLogo }}
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 backdrop-blur border border-gold-400/30 text-gold-600 text-xs tracking-[0.3em] uppercase mb-8"
        >
          <Sparkles size={12} />
          Luxury Event Curators
          <Sparkles size={12} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: "blur(20px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative max-w-3xl w-full"
        >
          <div className="absolute inset-0 -z-10 bg-white/30 blur-2xl rounded-full" />
          <img
            src={logo}
            alt="Rahul's Happeninzzz — A moment you cherish"
            className="w-full h-auto drop-shadow-[0_20px_40px_rgba(15,58,46,0.25)]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="mt-6"
        >
          <GoldFlourish className="w-48 h-8 mx-auto" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-6 max-w-xl text-emerald-deep/75 font-serif text-lg md:text-xl italic"
        >
          Weddings, engagements, haldi, birthdays & every milestone in between
          — designed with soul, styled with grace.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-emerald-deep text-cream font-medium hover:bg-emerald-forest transition shadow-elegant"
          >
            Plan Your Event
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
          <a
            href="#gallery"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-emerald-deep/30 text-emerald-deep font-medium hover:bg-emerald-deep hover:text-cream transition"
          >
            View Gallery
          </a>
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-emerald-deep/70"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
