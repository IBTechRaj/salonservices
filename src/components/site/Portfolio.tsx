import p1 from "@/assets/portfolio-1.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";
import p4 from "@/assets/portfolio-4.jpg";

const items = [
  { img: p1, title: "Instagram Posters", tag: "Social Media" },
  { img: p2, title: "Salon Website Preview", tag: "Web Design" },
  { img: p3, title: "Festival Offer Poster", tag: "Campaign" },
  { img: p4, title: "Brand Identity Pack", tag: "Branding" },
];

export function Portfolio() {
  return (
    <section id="work" className="bg-gradient-soft py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">Our Work</span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">
            Designs that make salons <span className="text-gradient-primary">stand out</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            A glimpse of websites, posters, and campaigns we create for salons.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <div
              key={it.title}
              className={`group relative overflow-hidden rounded-3xl shadow-soft ${
                i === 1 ? "lg:col-span-2 lg:row-span-1" : ""
              }`}
            >
              <img
                src={it.img}
                alt={it.title}
                loading="lazy"
                className="h-72 w-full object-cover transition duration-500 group-hover:scale-105 lg:h-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 translate-y-4 p-5 text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-white/80">{it.tag}</p>
                <p className="mt-1 text-lg font-semibold">{it.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
