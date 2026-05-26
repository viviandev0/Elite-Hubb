import smartphone from "@/assets/cat-smartphone.jpg";
import earbuds from "@/assets/cat-earbuds.jpg";
import headset from "@/assets/cat-headset.jpg";
import smartwatch from "@/assets/cat-smartwatch.jpg";
import speaker from "@/assets/cat-speaker.jpg";
import charger from "@/assets/cat-charger.jpg";
import cases from "@/assets/cat-cases.jpg";
import laptop from "@/assets/cat-laptop.jpg";

const imgs = [smartphone, earbuds, headset, smartwatch, speaker, charger, cases, laptop];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 lg:py-32 bg-card/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div>
            <span className="text-xs font-medium tracking-widest text-accent uppercase">
              Product Gallery
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              A closer look.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            Premium gadgets, shot in detail. Tap any item to enquire.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {imgs.map((src, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-2xl border border-border bg-card group ${
                i % 5 === 0 ? "md:row-span-2 md:col-span-2 aspect-square" : "aspect-square"
              }`}
            >
              <img
                src={src}
                alt="Premium gadget product"
                width={800}
                height={800}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/5 rounded-2xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
