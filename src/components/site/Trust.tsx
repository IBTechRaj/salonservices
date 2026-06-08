import { useEffect, useRef, useState } from "react";
import { Sparkles, Smartphone, Megaphone, CalendarCheck, Palette } from "lucide-react";

const badges = [
  { icon: Sparkles, label: "Digital Solutions for Salons" },
  { icon: Palette, label: "Professional Branding" },
  { icon: Smartphone, label: "Mobile-Friendly Websites" },
  { icon: Megaphone, label: "Social Media Marketing" },
  { icon: CalendarCheck, label: "Online Booking" },
];

const counters = [
  { value: 120, suffix: "+", label: "Salons Supported" },
  { value: 850, suffix: "+", label: "Posters Created" },
  { value: 75, suffix: "+", label: "Websites Designed" },
  { value: 200, suffix: "+", label: "Digital Campaigns" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started.current) {
            started.current = true;
            const duration = 1400;
            const start = performance.now();
            const tick = (t: number) => {
              const p = Math.min((t - start) / duration, 1);
              setN(Math.floor(p * value));
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.4 },
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="text-gradient-primary font-display text-4xl font-bold sm:text-5xl">
      {n}
      {suffix}
    </span>
  );
}

export function Trust() {
  return (
    <section className="border-y border-border bg-white py-14">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {badges.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-2 text-xs font-medium text-foreground/80"
            >
              <Icon className="h-4 w-4 text-primary" />
              {label}
            </span>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {counters.map((c) => (
            <div key={c.label} className="rounded-2xl bg-gradient-soft p-6 text-center shadow-soft">
              <Counter value={c.value} suffix={c.suffix} />
              <p className="mt-2 text-xs font-medium text-muted-foreground sm:text-sm">{c.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
