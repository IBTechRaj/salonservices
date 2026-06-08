import { MessageCircle, ClipboardList, Wand2, TrendingUp } from "lucide-react";

const steps = [
  { icon: MessageCircle, t: "Contact Us", d: "Reach out on WhatsApp and tell us about your salon." },
  { icon: ClipboardList, t: "Share Salon Details", d: "Send your services, photos, and goals—we'll guide you." },
  { icon: Wand2, t: "We Create Your Digital Presence", d: "Website, posters, Google profile, and branding." },
  { icon: TrendingUp, t: "Start Attracting Customers", d: "Watch new bookings and visibility grow online." },
];

export function Process() {
  return (
    <section id="process" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">How It Works</span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">
            A simple <span className="text-gradient-primary">4-step process</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div
              key={s.t}
              className="relative rounded-3xl border border-border bg-card p-7 shadow-soft transition hover:-translate-y-1 hover:border-primary/30"
            >
              <div className="absolute -top-4 right-6 rounded-full bg-gradient-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                Step {i + 1}
              </div>
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-primary">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
