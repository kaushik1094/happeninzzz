import { motion } from "framer-motion";
import { Heart, Sparkles, Crown } from "lucide-react";
import { GoldFlourish } from "./Ornaments";

const pillars = [
  {
    icon: Heart,
    title: "Crafted with love",
    text: "Every event we plan begins with your story. We listen, we co-create, and we translate emotion into atmosphere.",
  },
  {
    icon: Sparkles,
    title: "Detail obsessed",
    text: "From the way petals fall to the warmth of the lights — nothing is by accident. Everything is by design.",
  },
  {
    icon: Crown,
    title: "Effortless luxury",
    text: "We handle the chaos so you live the moment. Décor, florals, lighting, vendors — orchestrated end‑to‑end.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />

      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-gold-500 mb-3">
            Who we are
          </p>
          <h2 className="heading-serif text-4xl md:text-6xl text-emerald-deep">
            A studio of <em className="font-script gold-text not-italic">moments</em>
          </h2>
          <GoldFlourish className="w-40 h-7 mx-auto mt-6" />
          <p className="mt-8 max-w-2xl mx-auto font-serif text-lg text-emerald-deep/75 leading-relaxed">
            Founded by <span className="font-medium">Rahul Tadaka</span>,
            Happeninzzz is a boutique event house dedicated to weaving
            unforgettable celebrations across India. Born out of a love for
            beauty, hospitality, and the art of gathering — we transform
            venues into living poems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              whileHover={{ y: -6 }}
              className="group relative glass-card rounded-2xl p-8 overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-blush-200/40 blur-2xl group-hover:bg-gold-400/30 transition-colors duration-700" />
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-emerald-deep text-gold-400 flex items-center justify-center mb-5 group-hover:rotate-6 transition">
                  <p.icon size={20} />
                </div>
                <h3 className="font-serif text-2xl text-emerald-deep mb-3">
                  {p.title}
                </h3>
                <p className="text-emerald-deep/70 leading-relaxed">{p.text}</p>
              </div>
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-gold-400 to-emerald-forest group-hover:w-full transition-all duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
