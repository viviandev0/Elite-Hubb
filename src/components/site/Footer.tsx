import { Zap, MessageCircle, Phone, Instagram, Mail } from "lucide-react";
import {
  WHATSAPP_URL,
  PHONE_TEL,
  PHONE_DISPLAY,
  INSTAGRAM_URL,
  EMAIL,
  STORE_ADDRESS,
} from "@/lib/contact";

export function Footer() {
  return (
    <footer className="border-t border-border py-14">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl bg-[image:var(--gradient-primary)] grid place-items-center">
              <Zap className="w-5 h-5 text-primary-foreground" strokeWidth={2.5} />
            </span>
            <span className="font-display font-semibold text-lg">Elite Gadget Hub</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-sm">
            Your trusted plug for original phones, accessories and gadgets.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-sm mb-4">Explore</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#about" className="hover:text-foreground">About</a></li>
            <li><a href="#products" className="hover:text-foreground">Products</a></li>
            <li><a href="#why" className="hover:text-foreground">Why Us</a></li>
            <li><a href="#gallery" className="hover:text-foreground">Gallery</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-sm mb-4">Reach Us</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-foreground"><MessageCircle className="w-4 h-4" /> WhatsApp</a></li>
            <li><a href={PHONE_TEL} className="inline-flex items-center gap-2 hover:text-foreground"><Phone className="w-4 h-4" /> {PHONE_DISPLAY}</a></li>
            <li><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-foreground"><Instagram className="w-4 h-4" /> Instagram</a></li>
            <li><a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 hover:text-foreground"><Mail className="w-4 h-4" /> {EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-10 pt-6 border-t border-border flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Elite Gadget Hub. All rights reserved.</p>
        <p>{STORE_ADDRESS}</p>
      </div>
    </footer>
  );
}
