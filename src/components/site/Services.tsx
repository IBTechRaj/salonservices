import {
  Globe, MapPin, CalendarCheck, ImageIcon, Instagram, Star,
} from "lucide-react";

const services = [
  { icon: Globe, title: "Salon Website Design", desc: "Beautiful and mobile-friendly websites for your salon." },
  { icon: MapPin, title: "Google Business Profile", desc: "Help customers discover your salon on Google Maps and local search." },
  { icon: CalendarCheck, title: "Online Appointment Booking", desc: "Allow customers to book appointments easily online." },
  { icon: ImageIcon, title: "Instagram & WhatsApp Posters", desc: "Professional festival, offer, and promotional posters for your customers." },
  { icon: Instagram, title: "Social Media Branding", desc: "Grow your salon presence on Instagram and social media." },
  { icon: Star, title: "GroomWell Salon Listing", desc: "Get listed on GroomWell and increase your salon visibility." },
];

export function Services() {
  return (
    <section id="services" className="bg-gradient-soft py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">Our Services</span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">
            Everything your salon needs to <span className="text-gradient-primary">shine online</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Practical, affordable digital services designed for beauty salons, spas and makeup studios.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-7 transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-glow"
            >
              <div className="absolute inset-0 -z-10 opacity-0 transition group-hover:opacity-100 bg-gradient-hero" />
              <div className="mb-5 inline-grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-soft transition group-hover:scale-110">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
