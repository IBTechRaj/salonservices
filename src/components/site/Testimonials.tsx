import { Star } from "lucide-react";

const items = [
  { name: "Priya Sharma", role: "Owner, Bloom Beauty Studio", text: "GroomWell helped improve our online visibility and customer engagement. We're getting more bookings every week.", initial: "P" },
  { name: "Anjali Verma", role: "Founder, Glow Salon & Spa", text: "Very professional posters and digital support. Our Instagram looks premium now and customers notice.", initial: "A" },
  { name: "Rhea Kapoor", role: "Owner, The Makeup Loft", text: "Customers can now easily find our salon online and book appointments. Highly recommended!", initial: "R" },
];

export function Testimonials() {
  return (
    <section className="bg-gradient-soft py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">Testimonials</span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">
            Loved by <span className="text-gradient-primary">salon owners</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map((t) => (
            <figure
              key={t.name}
              className="rounded-3xl border border-border bg-card p-7 shadow-soft transition hover:-translate-y-1 hover:shadow-glow"
            >
              <div className="flex gap-1 text-yellow-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-500" />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-foreground/85">"{t.text}"</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-primary font-semibold text-primary-foreground">
                  {t.initial}
                </span>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
