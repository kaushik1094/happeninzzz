import { Phone, MessageCircle, Heart } from "lucide-react";
import { GoldFlourish } from "./Ornaments";
import InstagramIcon from "./icons/InstagramIcon";

export default function Footer() {
  return (
    <footer className="relative bg-cream py-14 border-t border-gold-400/20">
      <div className="mx-auto max-w-6xl px-6 lg:px-10 text-center">
        <div className="font-script text-emerald-deep text-5xl md:text-6xl">
          Happeninzzz
        </div>
        <div className="text-[10px] tracking-[0.4em] uppercase text-gold-600 mt-1">
          A moment you cherish
        </div>
        <GoldFlourish className="w-40 h-7 mx-auto mt-5" />

        <div className="mt-8 flex items-center justify-center gap-3">
          <SocialIcon
            href="https://www.instagram.com/happeninzzz/"
            label="Instagram"
          >
            <InstagramIcon size={16} />
          </SocialIcon>
          <SocialIcon href="tel:+917997998779" label="Call">
            <Phone size={16} />
          </SocialIcon>
          <SocialIcon
            href="https://wa.me/917997998779"
            label="WhatsApp"
          >
            <MessageCircle size={16} />
          </SocialIcon>
        </div>

        <p className="mt-8 text-sm text-emerald-deep/60">
          © {new Date().getFullYear()} Rahul's Happeninzzz · All celebrations
          reserved.
        </p>
        <p className="mt-1 text-xs text-emerald-deep/40 inline-flex items-center gap-1">
          Crafted with <Heart size={12} className="text-blush-400 fill-blush-400" /> in India
        </p>
      </div>
    </footer>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      aria-label={label}
      className="w-10 h-10 rounded-full border border-gold-400/40 flex items-center justify-center text-emerald-deep hover:bg-emerald-deep hover:text-gold-400 hover:border-emerald-deep transition"
    >
      {children}
    </a>
  );
}
