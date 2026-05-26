import { MessageCircle, Phone, MapPin, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-gadgets.jpg";
import { WHATSAPP_URL, PHONE_TEL, MAPS_URL } from "@/lib/contact";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div
        className="absolute inset-0 -z-10"
        style={{ background: "var(--gradient-hero)" }}
      />
      <div className="absolute top-1/3 -left-32 w-96 h-96 rounded-full bg-primary/20 blur-3xl -z-10" />
      <div className="absolute bottom-0 -right-32 w-96 h-96 rounded-full bg-accent/15 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        <div className="reveal">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-card/50 backdrop-blur text-xs text-muted-foreground mb-6">
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            100% Original. Trusted by thousands.
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
            Your Trusted Plug for{" "}
            <span className="bg-[image:var(--gradient-primary)] bg-clip-text text-transparent">
              Phones, Accessories
            </span>{" "}
            & Gadgets
          </h1>

          <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
            Original gadgets, premium accessories and reliable customer service —
            all in one place. From iPhones to AirPods, chargers to smartwatches,
            we've got what you need.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-whatsapp text-whatsapp-foreground font-medium hover:scale-[1.02] transition-transform shadow-[var(--shadow-elegant)]"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
            <a
              href={PHONE_TEL}
              className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 h-12 px-6 rounded-full border border-border bg-card/50 backdrop-blur font-medium hover:bg-card transition"
            >
              <MapPin className="w-5 h-5" />
              Visit Store
            </a>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
            {[
              { v: "5K+", l: "Happy Customers" },
              { v: "100%", l: "Original Stock" },
              { v: "24/7", l: "Support" },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-2xl font-display font-bold">{s.v}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative reveal" style={{ animationDelay: "0.15s" }}>
          <div className="absolute inset-0 bg-[image:var(--gradient-primary)] opacity-20 blur-3xl rounded-full" />
          <div className="relative rounded-3xl overflow-hidden border border-border shadow-[var(--shadow-elegant)]">
            <img
              src={heroImg}
              alt="Premium gadgets: iPhone, AirPods, headphones, smartwatch and Bluetooth speaker"
              width={1600}
              height={1200}
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
