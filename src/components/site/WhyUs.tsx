import { Check } from "lucide-react";

const points = [
  { t: "We understand salon businesses", d: "Years of working with beauty and wellness brands." },
  { t: "Affordable digital solutions", d: "Plans that fit small and growing salons." },
  { t: "Personalized support", d: "Real humans, real conversations on WhatsApp." },
  { t: "Easy setup process", d: "We do the heavy lifting—you focus on customers." },
  { t: "Professional branding help", d: "Logos, colors, posters that look premium." },
  { t: "Ongoing promotional support", d: "Festive posters and campaigns every month." },
];

export function WhyUs() {
  return (
    <section id="why" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Why Choose Us</span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">
              Built for salons. <br />
              <span className="text-gradient-primary">Made to grow you.</span>
            </h2>
            <p className="mt-5 text-muted-foreground">
              We blend salon-industry understanding with modern digital tools, so your business
              looks premium online and reaches more local customers every month.
            </p>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {points.map((p) => (
              <li
                key={p.t}
                className="flex gap-3 rounded-2xl border border-border bg-card p-5 transition hover:border-primary/30 hover:shadow-soft"
              >
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-primary text-primary-foreground">
                  <Check className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold">{p.t}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{p.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
