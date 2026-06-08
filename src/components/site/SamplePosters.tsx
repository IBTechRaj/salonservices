import { Calendar, Crown, Gift, Megaphone, Percent, Sparkles } from "lucide-react";

const posters = [
  {
    title: "Diwali Glow-Up Offer",
    tag: "Festival Special",
    tagColor: "bg-amber-400 text-amber-950",
    icon: Sparkles,
    headline: "50% OFF",
    subhead: "On All Hair & Spa Packages",
    offer: "Valid till 15th Nov",
    accent: "#f59e0b",
    bg: "from-amber-50 via-orange-50 to-rose-50",
    border: "border-amber-200",
    shadow: "shadow-amber-200",
  },
  {
    title: "Bridal Glow Package",
    tag: "Wedding Season",
    tagColor: "bg-rose-400 text-rose-950",
    icon: Crown,
    headline: "BRIDAL",
    subhead: "Complete Makeover Package",
    offer: "Starting at ₹9,999",
    accent: "#f43f5e",
    bg: "from-rose-50 via-pink-50 to-fuchsia-50",
    border: "border-rose-200",
    shadow: "shadow-rose-200",
  },
  {
    title: "Grand Opening",
    tag: "Launch Offer",
    tagColor: "bg-primary text-primary-foreground",
    icon: Megaphone,
    headline: "NOW OPEN",
    subhead: "First 50 Clients Get 30% Off",
    offer: "Free Hair Spa Included",
    accent: "#d946ef",
    bg: "from-fuchsia-50 via-purple-50 to-violet-50",
    border: "border-fuchsia-200",
    shadow: "shadow-fuchsia-200",
  },
  {
    title: "Summer Refresh Deal",
    tag: "Seasonal",
    tagColor: "bg-cyan-400 text-cyan-950",
    icon: Percent,
    headline: "30% OFF",
    subhead: "Hair Coloring & Facials",
    offer: "Walk-ins Welcome",
    accent: "#06b6d4",
    bg: "from-cyan-50 via-sky-50 to-blue-50",
    border: "border-cyan-200",
    shadow: "shadow-cyan-200",
  },
  {
    title: "Refer & Earn",
    tag: "Loyalty",
    tagColor: "bg-emerald-400 text-emerald-950",
    icon: Gift,
    headline: "REFER A FRIEND",
    subhead: "Both Get ₹500 Credit",
    offer: "Unlimited Referrals",
    accent: "#10b981",
    bg: "from-emerald-50 via-green-50 to-teal-50",
    border: "border-emerald-200",
    shadow: "shadow-emerald-200",
  },
  {
    title: "New Year Renewal",
    tag: "Annual Offer",
    tagColor: "bg-violet-500 text-white",
    icon: Calendar,
    headline: "YEAR START",
    subhead: "Full Body Spa + Hair Care Combo",
    offer: "Flat 40% Off",
    accent: "#8b5cf6",
    bg: "from-violet-50 via-purple-50 to-indigo-50",
    border: "border-violet-200",
    shadow: "shadow-violet-200",
  },
];

export function SamplePosters() {
  return (
    <section id="posters" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Poster Designs
          </span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">
            Salon posters for <span className="text-gradient-primary">every occasion</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Eye-catching designs for festivals, offers, launches, and seasonal campaigns — tailored for salons.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posters.map((poster) => {
            const Icon = poster.icon;
            return (
              <div
                key={poster.title}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border bg-gradient-to-br ${poster.bg} ${poster.border} p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg`}
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${poster.tagColor}`}
                  >
                    <Icon className="h-3 w-3" />
                    {poster.tag}
                  </span>
                </div>

                <div className="mt-6 flex-1">
                  <h3
                    className="text-2xl font-extrabold tracking-tight"
                    style={{ color: poster.accent }}
                  >
                    {poster.headline}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-foreground/80">
                    {poster.subhead}
                  </p>
                  <p className="mt-4 inline-block rounded-lg bg-white/60 px-3 py-1.5 text-xs font-bold text-foreground/70 backdrop-blur-sm">
                    {poster.offer}
                  </p>
                </div>

                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-20" style={{ backgroundColor: poster.accent }} />
                <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full opacity-10" style={{ backgroundColor: poster.accent }} />

                <div className="mt-6 flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-white/80 shadow-sm flex items-center justify-center text-[10px] font-bold text-foreground/60">
                    GW
                  </div>
                  <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                    Designed by GroomWell
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
