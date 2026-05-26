import smartphone from "@/assets/cat-smartphone.jpg";
import earbuds from "@/assets/cat-earbuds.jpg";
import headset from "@/assets/cat-headset.jpg";
import smartwatch from "@/assets/cat-smartwatch.jpg";
import speaker from "@/assets/cat-speaker.jpg";
import charger from "@/assets/cat-charger.jpg";
import cases from "@/assets/cat-cases.jpg";
import laptop from "@/assets/cat-laptop.jpg";

const categories = [
  { img: smartphone, title: "Smartphones", desc: "iPhone, Samsung & more" },
  { img: earbuds, title: "Earbuds & AirPods", desc: "Premium wireless audio" },
  { img: headset, title: "Headsets", desc: "Over-ear & gaming" },
  { img: smartwatch, title: "Smartwatches", desc: "Stay connected" },
  { img: speaker, title: "Bluetooth Speakers", desc: "Sound that moves you" },
  { img: charger, title: "Chargers & Power Banks", desc: "Fast & reliable" },
  { img: cases, title: "Cases & Pouches", desc: "Style + protection" },
  { img: laptop, title: "Laptop Accessories", desc: "Work essentials" },
];

export function Products() {
  return (
    <section id="products" className="py-24 lg:py-32 bg-card/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="text-xs font-medium tracking-widest text-accent uppercase">
            Products & Services
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Everything you need, in one place.
          </h2>
          <p className="mt-4 text-muted-foreground">
            From the latest flagship phones to everyday essentials — explore our
            curated categories.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((c, i) => (
            <div
              key={c.title}
              className="group relative aspect-square rounded-2xl overflow-hidden border border-border bg-card hover:border-primary/50 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)]"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <img
                src={c.img}
                alt={c.title}
                width={800}
                height={800}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                <h3 className="font-display font-semibold text-base md:text-lg">
                  {c.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
