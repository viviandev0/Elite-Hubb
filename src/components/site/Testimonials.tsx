import { Star } from "lucide-react";

const reviews = [
  {
    n: "Adaeze O.",
    r: "Got my iPhone here and the experience was top-notch. Genuine product, fair price, and delivery was super fast.",
  },
  {
    n: "Tunde A.",
    r: "Been buying my accessories from Elite Gadget Hub for over a year. Always original, always reliable.",
  },
  {
    n: "Chiamaka N.",
    r: "Loved the AirPods! The team helped me pick the right model and even followed up after delivery.",
  },
  {
    n: "Samuel K.",
    r: "Best gadget plug in town. Honest pricing and they actually pick up the phone.",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-medium tracking-widest text-accent uppercase">
            Testimonials
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Loved by our customers.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {reviews.map((r) => (
            <figure
              key={r.n}
              className="p-7 rounded-2xl border border-border bg-card/60 backdrop-blur flex flex-col"
            >
              <div className="flex gap-0.5 text-accent mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <blockquote className="text-sm text-muted-foreground leading-relaxed flex-1">
                "{r.r}"
              </blockquote>
              <figcaption className="mt-5 pt-5 border-t border-border">
                <div className="font-semibold text-sm">{r.n}</div>
                <div className="text-xs text-muted-foreground">Verified customer</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
