import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X, ExternalLink, Camera } from "lucide-react";
import stageDecor from "../assets/gallery/stage-decor.png";
import crystalStrands from "../assets/gallery/crystal-strands.png";
import { GoldFlourish } from "./Ornaments";

type Item = {
  src: string;
  title: string;
  category: string;
  span?: string;
};

const items: Item[] = [
  {
    src: stageDecor,
    title: "Marigold & Rose Stage",
    category: "Wedding · Stage Décor",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: crystalStrands,
    title: "Crystal Cascade",
    category: "Reception · Detailing",
  },
];

const placeholders = [
  {
    title: "Floral Mandap",
    category: "Wedding",
    gradient: "from-blush-200 via-blush-100 to-gold-400/30",
  },
  {
    title: "Golden Hour Reception",
    category: "Reception",
    gradient: "from-emerald-sage/40 via-cream to-gold-400/30",
  },
  {
    title: "Haldi Sunshine",
    category: "Haldi",
    gradient: "from-gold-400/40 via-blush-100 to-blush-200",
  },
  {
    title: "Engagement Glow",
    category: "Engagement",
    gradient: "from-emerald-deep/30 via-emerald-sage/30 to-cream",
  },
];

export default function Gallery() {
  const [open, setOpen] = useState<Item | null>(null);

  return (
    <section
      id="gallery"
      className="relative py-28 md:py-36 bg-cream overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-gold-500 mb-3">
            Our world
          </p>
          <h2 className="heading-serif text-4xl md:text-6xl text-emerald-deep">
            Moments we've
            <em className="font-script gold-text not-italic ml-3">styled</em>
          </h2>
          <GoldFlourish className="w-40 h-7 mx-auto mt-6" />
          <p className="mt-6 max-w-xl mx-auto text-emerald-deep/70 font-serif text-lg italic">
            A glimpse into the love, light & little details we put into every
            stage we create.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[14rem] md:auto-rows-[16rem] gap-4 md:gap-5">
          {/* Real photos */}
          {items.map((it, i) => (
            <motion.button
              key={it.title}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              onClick={() => setOpen(it)}
              className={`group relative overflow-hidden rounded-2xl shadow-elegant ${
                it.span ?? "col-span-2"
              }`}
            >
              <img
                src={it.src}
                alt={it.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/80 via-emerald-deep/20 to-transparent opacity-90 group-hover:opacity-100 transition" />
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 text-left text-cream">
                <p className="text-[10px] tracking-[0.3em] uppercase text-gold-400 mb-1">
                  {it.category}
                </p>
                <h3 className="font-serif text-2xl md:text-3xl">{it.title}</h3>
              </div>
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-cream/85 backdrop-blur flex items-center justify-center text-emerald-deep opacity-0 group-hover:opacity-100 transition">
                <Camera size={15} />
              </div>
            </motion.button>
          ))}

          {/* Stylized placeholders */}
          {placeholders.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.7 }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-2xl border border-gold-400/25"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${p.gradient}`}
              />
              <div className="absolute inset-0 grain opacity-40" />
              {/* decorative SVG */}
              <svg
                viewBox="0 0 200 200"
                className="absolute inset-0 w-full h-full opacity-30 group-hover:opacity-60 transition-opacity duration-700"
                aria-hidden
              >
                <circle cx="100" cy="100" r="70" fill="none" stroke="#0f3a2e" strokeWidth="0.6" />
                <circle cx="100" cy="100" r="50" fill="none" stroke="#b8862c" strokeWidth="0.5" />
                <circle cx="100" cy="100" r="30" fill="none" stroke="#0f3a2e" strokeWidth="0.4" />
              </svg>
              <div className="relative h-full flex flex-col items-center justify-center text-center p-5">
                <div className="font-script text-emerald-deep/80 text-3xl">
                  {p.category}
                </div>
                <div className="mt-2 text-[10px] tracking-[0.3em] uppercase text-gold-600">
                  Coming soon
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-12 text-center"
        >
          <a
            href="https://www.instagram.com/happeninzzz/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-emerald-deep hover:text-gold-600 font-medium transition group"
          >
            See the full story on Instagram
            <ExternalLink
              size={16}
              className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform"
            />
          </a>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[100] bg-emerald-deep/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full"
            >
              <button
                onClick={() => setOpen(null)}
                className="absolute -top-12 right-0 text-cream hover:text-gold-400 transition"
                aria-label="Close"
              >
                <X size={28} />
              </button>
              <img
                src={open.src}
                alt={open.title}
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="mt-4 text-cream text-center">
                <p className="text-[10px] tracking-[0.3em] uppercase text-gold-400">
                  {open.category}
                </p>
                <h3 className="font-serif text-2xl mt-1">{open.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
