import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { GoldFlourish } from "./Ornaments";

const reviews = [
  {
    name: "Priya & Arjun",
    event: "Wedding · Hyderabad",
    text: "Rahul and his team turned our wedding into a fairytale. Every petal, every light — perfect. Our guests are still talking about it.",
  },
  {
    name: "The Reddy Family",
    event: "Engagement · Visakhapatnam",
    text: "From concept to execution, Happeninzzz was effortless. Stress-free, gorgeous and so heartfelt. Truly a moment we cherish.",
  },
  {
    name: "Sneha M.",
    event: "Baby Shower · Bengaluru",
    text: "I cannot recommend them enough. The décor felt dreamy yet personal. Rahul listens, designs, and delivers magic.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-28 md:py-36 bg-marble-blush overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-gold-500 mb-3">
            Kind words
          </p>
          <h2 className="heading-serif text-4xl md:text-6xl text-emerald-deep">
            Stories from our
            <em className="font-script gold-text not-italic ml-3">families</em>
          </h2>
          <GoldFlourish className="w-40 h-7 mx-auto mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              whileHover={{ y: -6 }}
              className="relative bg-white/75 backdrop-blur border border-white/80 rounded-2xl p-8 shadow-[0_20px_50px_-25px_rgba(15,58,46,0.25)]"
            >
              <Quote
                size={36}
                className="text-gold-400/60 absolute -top-4 left-6"
              />
              <div className="flex gap-1 text-gold-400 mb-3">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={14} fill="currentColor" />
                ))}
              </div>
              <blockquote className="font-serif italic text-emerald-deep/85 text-lg leading-relaxed">
                "{r.text}"
              </blockquote>
              <figcaption className="mt-6 pt-5 border-t border-gold-400/25">
                <div className="font-medium text-emerald-deep">{r.name}</div>
                <div className="text-xs tracking-wider uppercase text-gold-600 mt-0.5">
                  {r.event}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
