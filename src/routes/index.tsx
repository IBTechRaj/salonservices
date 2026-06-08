import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Trust } from "@/components/site/Trust";
import { Services } from "@/components/site/Services";
import { WhyUs } from "@/components/site/WhyUs";
import { Portfolio } from "@/components/site/Portfolio";
import { SamplePosters } from "@/components/site/SamplePosters";
import { Process } from "@/components/site/Process";
import { Testimonials } from "@/components/site/Testimonials";
import { CTA } from "@/components/site/CTA";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GroomWell Digital Services — Helping Salons Grow Digitally" },
      {
        name: "description",
        content:
          "GroomWell helps beauty salons grow online with websites, Google visibility, social media marketing, appointment booking and digital branding.",
      },
      { property: "og:title", content: "GroomWell Digital Services" },
      { property: "og:description", content: "Helping salons grow digitally — websites, branding, social media, and online bookings." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Trust />
        <Services />
        <WhyUs />
        <Portfolio />
        <SamplePosters />
        <Process />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
