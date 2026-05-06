import { motion } from "framer-motion";
import { useState } from "react";
import { Phone, MessageCircle, Mail, MapPin, Send, Check } from "lucide-react";
import { GoldFlourish, LeafSprig } from "./Ornaments";
import InstagramIcon from "./icons/InstagramIcon";

const PHONE = "+917997998779";
const PHONE_DISPLAY = "+91 79979 98779";
const INSTA = "https://www.instagram.com/happeninzzz/";
const WHATSAPP = `https://wa.me/917997998779?text=${encodeURIComponent(
  "Hi Rahul! I'd love to plan an event with Happeninzzz."
)}`;

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    eventType: "Wedding",
    date: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Rahul!%0A%0AName: ${form.name}%0APhone: ${form.phone}%0AEvent: ${form.eventType}%0ADate: ${form.date}%0A%0A${form.message}`;
    window.open(`https://wa.me/917997998779?text=${text}`, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section
      id="contact"
      className="relative py-28 md:py-36 bg-emerald-deep text-cream overflow-hidden"
    >
      {/* deco */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,168,87,0.15),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(245,177,180,0.12),transparent_55%)]" />
      <div className="absolute -top-10 -left-10 w-72 opacity-30 hidden md:block">
        <LeafSprig />
      </div>
      <div className="absolute -bottom-10 -right-10 w-72 opacity-30 hidden md:block">
        <LeafSprig flip />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-gold-400 mb-3">
            Let's create magic
          </p>
          <h2 className="heading-serif text-4xl md:text-6xl">
            Begin your{" "}
            <em className="font-script gold-text not-italic">moment</em>
          </h2>
          <GoldFlourish className="w-40 h-7 mx-auto mt-6" />
          <p className="mt-6 max-w-xl mx-auto font-serif text-lg text-cream/80 italic">
            Tell us a little about your day — Rahul will be in touch within 24
            hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Contact info card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 space-y-4"
          >
            <a
              href={`tel:${PHONE}`}
              className="group flex items-center gap-4 p-5 rounded-2xl bg-cream/5 hover:bg-cream/10 border border-cream/10 hover:border-gold-400/40 transition"
            >
              <div className="w-12 h-12 rounded-full bg-gold-400/15 flex items-center justify-center text-gold-400 group-hover:bg-gold-400 group-hover:text-emerald-deep transition">
                <Phone size={18} />
              </div>
              <div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-gold-400">
                  Call Rahul
                </div>
                <div className="font-serif text-xl">{PHONE_DISPLAY}</div>
              </div>
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 p-5 rounded-2xl bg-cream/5 hover:bg-cream/10 border border-cream/10 hover:border-gold-400/40 transition"
            >
              <div className="w-12 h-12 rounded-full bg-gold-400/15 flex items-center justify-center text-gold-400 group-hover:bg-gold-400 group-hover:text-emerald-deep transition">
                <MessageCircle size={18} />
              </div>
              <div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-gold-400">
                  WhatsApp
                </div>
                <div className="font-serif text-xl">Message us instantly</div>
              </div>
            </a>
            <a
              href={INSTA}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 p-5 rounded-2xl bg-cream/5 hover:bg-cream/10 border border-cream/10 hover:border-gold-400/40 transition"
            >
              <div className="w-12 h-12 rounded-full bg-gold-400/15 flex items-center justify-center text-gold-400 group-hover:bg-gold-400 group-hover:text-emerald-deep transition">
                <InstagramIcon size={18} />
              </div>
              <div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-gold-400">
                  Instagram
                </div>
                <div className="font-serif text-xl">@happeninzzz</div>
              </div>
            </a>
            <div className="flex items-center gap-4 p-5 rounded-2xl bg-cream/5 border border-cream/10">
              <div className="w-12 h-12 rounded-full bg-gold-400/15 flex items-center justify-center text-gold-400">
                <MapPin size={18} />
              </div>
              <div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-gold-400">
                  Based in
                </div>
                <div className="font-serif text-xl">India · Available pan-India</div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 bg-cream/5 backdrop-blur border border-cream/10 rounded-3xl p-8 md:p-10 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field
                label="Your name"
                value={form.name}
                onChange={(v) => setForm({ ...form, name: v })}
                required
              />
              <Field
                label="Phone"
                value={form.phone}
                onChange={(v) => setForm({ ...form, phone: v })}
                type="tel"
                required
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-[10px] tracking-[0.3em] uppercase text-gold-400 mb-2">
                  Event type
                </label>
                <select
                  value={form.eventType}
                  onChange={(e) =>
                    setForm({ ...form, eventType: e.target.value })
                  }
                  className="w-full bg-cream/5 border border-cream/15 rounded-xl px-4 py-3 text-cream focus:outline-none focus:border-gold-400 transition"
                >
                  {[
                    "Wedding",
                    "Engagement",
                    "Haldi / Mehendi",
                    "Reception",
                    "Birthday",
                    "Baby Shower",
                    "Other",
                  ].map((o) => (
                    <option key={o} className="bg-emerald-deep">
                      {o}
                    </option>
                  ))}
                </select>
              </div>
              <Field
                label="Event date"
                value={form.date}
                onChange={(v) => setForm({ ...form, date: v })}
                type="date"
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.3em] uppercase text-gold-400 mb-2">
                Tell us your vision
              </label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={4}
                placeholder="Themes, guest count, location, anything you've imagined..."
                className="w-full bg-cream/5 border border-cream/15 rounded-xl px-4 py-3 text-cream placeholder:text-cream/40 focus:outline-none focus:border-gold-400 transition resize-none"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-gold-shine text-emerald-deep font-medium shadow-glow-gold hover:shadow-[0_0_60px_rgba(212,168,87,0.6)] transition"
              style={{ backgroundSize: "200% auto" }}
            >
              {submitted ? (
                <>
                  <Check size={18} /> Sent! Opening WhatsApp…
                </>
              ) : (
                <>
                  <Send size={16} /> Send Enquiry via WhatsApp
                </>
              )}
            </motion.button>
            <p className="text-center text-xs text-cream/50">
              Prefer email?{" "}
              <a
                href={`mailto:hello@happeninzzz.in`}
                className="text-gold-400 hover:underline inline-flex items-center gap-1"
              >
                <Mail size={12} /> hello@happeninzzz.in
              </a>
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-[10px] tracking-[0.3em] uppercase text-gold-400 mb-2">
        {label}
        {required && " *"}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full bg-cream/5 border border-cream/15 rounded-xl px-4 py-3 text-cream placeholder:text-cream/40 focus:outline-none focus:border-gold-400 transition"
      />
    </div>
  );
}
