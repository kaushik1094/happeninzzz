import { motion } from "framer-motion";
import {
  Heart,
  Cake,
  Flower2,
  Gem,
  Baby,
  PartyPopper,
  Music4,
  Camera,
} from "lucide-react";
import { GoldFlourish } from "./Ornaments";

const services = [
  {
    icon: Heart,
    title: "Weddings",
    desc: "Mandap design, reception staging, sangeet & full ceremony orchestration.",
  },
  {
    icon: Gem,
    title: "Engagements",
    desc: "Intimate ring ceremonies styled with elegance and personal touch.",
  },
  {
    icon: Flower2,
    title: "Haldi & Mehendi",
    desc: "Vibrant traditional setups bursting with marigold, fabric & florals.",
  },
  {
    icon: Cake,
    title: "Birthdays",
    desc: "Themed décor, custom cakes & dreamy backdrops for every age.",
  },
  {
    icon: Baby,
    title: "Baby Showers",
    desc: "Soft pastels, balloon installations & keepsake-worthy memories.",
  },
  {
    icon: PartyPopper,
    title: "Receptions",
    desc: "Statement stages, lounge styling & curated guest experiences.",
  },
  {
    icon: Music4,
    title: "Sangeet & Cocktails",
    desc: "High-energy nights — DJs, lighting, dance floors & entertainment.",
  },
  {
    icon: Camera,
    title: "Photo & Video",
    desc: "Trusted partners for cinematic films and editorial photography.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-28 md:py-36 bg-gradient-to-b from-cream via-blush-50 to-cream overflow-hidden"
    >
      {/* deco rings */}
      <div className="absolute -left-40 top-1/3 w-96 h-96 border border-gold-400/15 rounded-full" />
      <div className="absolute -right-32 top-2/3 w-72 h-72 border border-emerald-sage/15 rounded-full" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-gold-500 mb-3">
            What we craft
          </p>
          <h2 className="heading-serif text-4xl md:text-6xl text-emerald-deep">
            Every <em className="font-script gold-text not-italic">celebration</em>,
            curated.
          </h2>
          <GoldFlourish className="w-40 h-7 mx-auto mt-6" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: (i % 4) * 0.1, duration: 0.6 }}
              whileHover={{ y: -8, rotate: -0.5 }}
              className="group relative bg-white/70 backdrop-blur border border-white/80 rounded-2xl p-7 overflow-hidden cursor-default"
              style={{ boxShadow: "0 18px 50px -25px rgba(15,58,46,0.25)" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-deep to-emerald-forest opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-deep to-emerald-forest text-gold-400 flex items-center justify-center mb-5 group-hover:bg-gradient-to-br group-hover:from-gold-400 group-hover:to-gold-500 group-hover:text-emerald-deep transition-colors duration-500 shadow-lg">
                  <s.icon size={22} />
                </div>
                <h3 className="font-serif text-2xl text-emerald-deep group-hover:text-cream transition-colors duration-500 mb-2">
                  {s.title}
                </h3>
                <p className="text-emerald-deep/70 group-hover:text-cream/85 transition-colors duration-500 text-sm leading-relaxed">
                  {s.desc}
                </p>
              </div>
              <div className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-blush-200/40 blur-2xl group-hover:bg-gold-400/30 transition" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
