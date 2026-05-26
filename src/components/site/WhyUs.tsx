import { BadgeCheck, Truck, Tags, ShieldCheck, Headphones, MapPinned } from "lucide-react";

const items = [
  { i: BadgeCheck, t: "Original Products", d: "100% authentic, sealed and verified before sale." },
  { i: Truck, t: "Fast Delivery", d: "Same-day pickup, swift dispatch nationwide." },
  { i: Tags, t: "Affordable Prices", d: "Premium gadgets at the best market rates." },
  { i: ShieldCheck, t: "Trusted Service", d: "Thousands of satisfied repeat customers." },
  { i: Headphones, t: "Friendly Support", d: "Real humans on WhatsApp, ready to help." },
  { i: MapPinned, t: "Nationwide Delivery", d: "We ship anywhere in the country." },
];

export function WhyUs() {
  return (
    <section id="why" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-medium tracking-widest text-accent uppercase">
            Why Choose Us
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Built on trust. Powered by quality.
          </h2>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((it) => (
            <div
              key={it.t}
              className="group p-7 rounded-2xl border border-border bg-card/60 backdrop-blur hover:border-primary/40 hover:bg-card transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 grid place-items-center mb-5 group-hover:bg-primary/20 transition">
                <it.i className="w-6 h-6 text-primary" strokeWidth={1.8} />
              </div>
              <h3 className="font-display font-semibold text-lg">{it.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{it.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
