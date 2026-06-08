import { Sparkles, Instagram, MessageCircle } from "lucide-react";
import { WHATSAPP_URL, INSTAGRAM_URL } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="text-gradient-primary">GroomWell</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Digital growth services designed exclusively for salons, spas and beauty studios.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold">Quick Links</p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><a className="hover:text-primary" href="#services">Services</a></li>
            <li><a className="hover:text-primary" href="#why">Why Us</a></li>
            <li><a className="hover:text-primary" href="#work">Our Work</a></li>
            <li><a className="hover:text-primary" href="#process">Process</a></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold">Services</p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>Salon Website Design</li>
            <li>Google Business Profile</li>
            <li>Online Booking</li>
            <li>Social Media Branding</li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold">Get in Touch</p>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-primary">
                <MessageCircle className="h-4 w-4" /> WhatsApp Contact
              </a>
            </li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-primary">
                <Instagram className="h-4 w-4" /> Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-muted-foreground sm:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} GroomWell Digital Services. All rights reserved.</p>
          <p>Powered by <span className="text-gradient-primary font-semibold">GroomWell</span></p>
        </div>
      </div>
    </footer>
  );
}
