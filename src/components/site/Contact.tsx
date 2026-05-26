import { MessageCircle, Phone, Instagram, Mail, MapPin } from "lucide-react";
import {
  WHATSAPP_URL,
  PHONE_TEL,
  PHONE_DISPLAY,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
  EMAIL,
  STORE_ADDRESS,
  MAPS_URL,
} from "@/lib/contact";

export function Contact() {
  const items = [
    { i: MessageCircle, label: "WhatsApp", value: "Chat instantly", href: WHATSAPP_URL, ext: true, highlight: true },
    { i: Phone, label: "Call", value: PHONE_DISPLAY, href: PHONE_TEL },
    { i: Instagram, label: "Instagram", value: INSTAGRAM_HANDLE, href: INSTAGRAM_URL, ext: true },
    { i: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  ];

  return (
    <section id="contact" className="py-24 lg:py-32 bg-card/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-medium tracking-widest text-accent uppercase">
            Get in Touch
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Let's talk gadgets.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Reach out on WhatsApp for the fastest response, or drop by the store.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            {items.map((it) => (
              <a
                key={it.label}
                href={it.href}
                {...(it.ext ? { target: "_blank", rel: "noreferrer" } : {})}
                className={`flex items-center gap-4 p-5 rounded-2xl border transition group ${
                  it.highlight
                    ? "bg-whatsapp/10 border-whatsapp/40 hover:bg-whatsapp/20"
                    : "bg-card/60 border-border hover:border-primary/40"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl grid place-items-center ${
                    it.highlight ? "bg-whatsapp text-whatsapp-foreground" : "bg-primary/10 text-primary"
                  }`}
                >
                  <it.i className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">
                    {it.label}
                  </div>
                  <div className="font-medium mt-0.5">{it.value}</div>
                </div>
                <span className="text-muted-foreground group-hover:text-foreground transition">→</span>
              </a>
            ))}

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 p-5 rounded-2xl border border-border bg-card/60 hover:border-primary/40 transition group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary grid place-items-center">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="text-xs text-muted-foreground uppercase tracking-wider">
                  Visit Store
                </div>
                <div className="font-medium mt-0.5">{STORE_ADDRESS}</div>
              </div>
              <span className="text-muted-foreground group-hover:text-foreground transition">→</span>
            </a>
          </div>

          <div className="rounded-2xl overflow-hidden border border-border bg-card min-h-[400px] relative">
            <iframe
              title="Store location"
              src="https://www.google.com/maps?q=Ikeja+Lagos&output=embed"
              className="w-full h-full min-h-[400px] grayscale-[0.4] contrast-[1.05]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
