import { MessageCircle, ArrowRight, Instagram, Calendar, Star } from "lucide-react";
import heroImg from "@/assets/hero-salon.jpg";
import { WHATSAPP_URL } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-hero pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/70 px-4 py-1.5 text-xs font-semibold text-primary backdrop-blur">
            <Star className="h-3.5 w-3.5 fill-primary" /> Helping Salons Grow Digitally
          </span>

          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
            Grow Your <span className="text-gradient-primary">Salon Business</span> Online
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            We help salons attract more customers through websites, Google visibility, social media
            marketing, appointment booking, and digital branding.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition hover:scale-[1.02]"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white/70 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition hover:border-primary/40 hover:text-primary"
            >
              View Our Services <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-muted-foreground">
            <span>✓ Trusted by salon owners</span>
            <span>✓ Affordable plans</span>
            <span>✓ Quick setup</span>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-glow sm:aspect-[5/5] lg:aspect-[4/5]">
            <img
              src={heroImg}
              alt="Salon owner managing her business online with GroomWell"
              className="h-full w-full object-cover"
              width={1280}
              height={1280}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
          </div>

          {/* Floating cards */}
          <div className="glass-card animate-float absolute -left-4 top-10 hidden rounded-2xl p-3 shadow-soft sm:flex sm:items-center sm:gap-3 lg:-left-8">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-pink-400 to-purple-500 text-white">
              <Instagram className="h-5 w-5" />
            </div>
            <div className="text-left">
              <p className="text-xs font-semibold">new followers</p>
              <p className="text-[10px] text-muted-foreground">This week</p>
            </div>
          </div>

          <div
            className="glass-card animate-float absolute -right-2 top-1/2 hidden rounded-2xl p-3 shadow-soft sm:flex sm:items-center sm:gap-3 lg:-right-6"
            style={{ animationDelay: "1.2s" }}
          >
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-accent-foreground">
              <Calendar className="h-5 w-5" />
            </div>
            <div className="text-left">
              <p className="text-xs font-semibold">New Booking</p>
              <p className="text-[10px] text-muted-foreground">Hair Spa · 4:30 PM</p>
            </div>
          </div>

          <div
            className="glass-card animate-float absolute -bottom-4 left-6 hidden rounded-2xl p-3 shadow-soft sm:flex sm:items-center sm:gap-3 lg:left-10"
            style={{ animationDelay: "0.6s" }}
          >
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-yellow-100 text-yellow-600">
              <Star className="h-5 w-5 fill-yellow-500" />
            </div>
            <div className="text-left">
              <p className="text-xs font-semibold">5.0 Google Review</p>
              <p className="text-[10px] text-muted-foreground">"Loved the service!"</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
