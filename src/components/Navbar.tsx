import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/85 backdrop-blur-lg shadow-[0_2px_30px_-10px_rgba(15,58,46,0.18)] border-b border-gold-400/20"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 flex items-center justify-between h-20">
        {/* Brand mark */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gold-400/30 blur-md group-hover:bg-gold-400/50 transition" />
            <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-emerald-deep to-emerald-forest flex items-center justify-center shadow-lg">
              <span className="font-script text-gold-400 text-2xl leading-none -mt-1">
                H
              </span>
            </div>
          </div>
          <div className="hidden sm:block leading-tight">
            <div className="font-script text-emerald-deep text-2xl">
              Happeninzzz
            </div>
            <div className="text-[10px] tracking-[0.3em] uppercase text-gold-500">
              by Rahul
            </div>
          </div>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-9">
          {links.map((l, i) => (
            <motion.li
              key={l.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.07 }}
            >
              <a
                href={l.href}
                className="relative text-sm tracking-wide text-emerald-deep/80 hover:text-emerald-deep font-medium group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-gold-400 to-emerald-forest group-hover:w-full transition-all duration-500" />
              </a>
            </motion.li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="tel:+917997998779"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-deep text-cream text-sm font-medium hover:bg-emerald-forest transition shadow-elegant group"
        >
          <Phone size={15} className="group-hover:rotate-12 transition" />
          +91 79979 98779
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-emerald-deep p-2"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-cream/95 backdrop-blur border-t border-gold-400/20"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-serif text-2xl text-emerald-deep border-b border-gold-400/20 pb-3"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="tel:+917997998779"
                className="mt-2 inline-flex items-center justify-center gap-2 py-3 rounded-full bg-emerald-deep text-cream"
              >
                <Phone size={16} /> +91 79979 98779
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
