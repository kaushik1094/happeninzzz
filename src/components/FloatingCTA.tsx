import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { MessageCircle, Phone, Plus } from "lucide-react";

export default function FloatingCTA() {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3"
        >
          <AnimatePresence>
            {open && (
              <>
                <motion.a
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  href="https://wa.me/917997998779"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-cream text-emerald-deep shadow-elegant border border-gold-400/30"
                >
                  <span className="text-sm font-medium">WhatsApp</span>
                  <span className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center">
                    <MessageCircle size={16} />
                  </span>
                </motion.a>
                <motion.a
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: 0.05 }}
                  href="tel:+917997998779"
                  className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-cream text-emerald-deep shadow-elegant border border-gold-400/30"
                >
                  <span className="text-sm font-medium">Call Rahul</span>
                  <span className="w-9 h-9 rounded-full bg-emerald-deep text-gold-400 flex items-center justify-center">
                    <Phone size={15} />
                  </span>
                </motion.a>
              </>
            )}
          </AnimatePresence>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpen((v) => !v)}
            aria-label="Quick contact"
            className="relative w-14 h-14 rounded-full bg-gradient-to-br from-emerald-deep to-emerald-forest text-gold-400 flex items-center justify-center shadow-glow-gold"
          >
            <span className="absolute inset-0 rounded-full bg-gold-400/30 animate-ping" />
            <motion.span animate={{ rotate: open ? 45 : 0 }} className="relative">
              <Plus size={22} />
            </motion.span>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
