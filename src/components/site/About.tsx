import { ShieldCheck, Truck, Heart } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-xs font-medium tracking-widest text-accent uppercase">
            About Us
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Premium gadgets,{" "}
            <span className="text-muted-foreground">honest service.</span>
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Elite Gadget Hub is your one-stop destination for the latest smartphones,
            audio gear and premium accessories. We source only original products and
            stand behind every item we sell — so you can shop with total confidence.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Whether you're upgrading your phone, hunting for the perfect AirPods, or
            stocking up on chargers and cases — our team is here to help you find
            exactly what you need.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { i: ShieldCheck, t: "Authentic", d: "Only original, verified products." },
            { i: Truck, t: "Nationwide", d: "Fast delivery across the country." },
            { i: Heart, t: "Customer-first", d: "Friendly support, every step." },
            { i: ShieldCheck, t: "Warranty", d: "Backed by manufacturer warranty." },
          ].map((f, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl border border-border bg-card/60 backdrop-blur hover:border-primary/40 transition"
            >
              <f.i className="w-7 h-7 text-accent mb-4" strokeWidth={1.8} />
              <h3 className="font-semibold mb-1">{f.t}</h3>
              <p className="text-sm text-muted-foreground">{f.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
