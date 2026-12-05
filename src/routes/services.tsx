import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Building2,
  Fan,
  Gauge,
  House,
  Lamp,
  MessageCircle,
  Phone,
  Plug,
  ShieldCheck,
  Store,
  Wrench,
  Zap,
} from "lucide-react";
import { CallBar } from "@/components/site/CallBar";
import { PHONE_DISPLAY, TEL_LINK, WHATSAPP_LINK } from "@/components/site/contact-info";
import { areaPages } from "@/data/areas-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Electrical Services Ahmedabad | Zuber Shaikh" },
      {
        name: "description",
        content:
          "Electrical services in Ahmedabad for home wiring, fan repair, light fitting, MCB, inverter, panel board, shop and commercial electrical work.",
      },
      { property: "og:title", content: "Electrical Services Ahmedabad | Zuber Shaikh" },
      {
        property: "og:description",
        content:
          "Local electrician in Ahmedabad for home, shop and commercial wiring, fitting, repair and maintenance.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://zuberelectrician06.vercel.app/services" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://zuberelectrician06.vercel.app/services" }],
  }),
  component: ServicesPage,
});

const services = [
  {
    icon: House,
    title: "Ghar Ki Complete Wiring",
    text: "Naye ghar ki puri wiring, old wiring repair, switch-board, sockets aur earthing.",
  },
  {
    icon: Fan,
    title: "Fan, Light & Fitting",
    text: "Ceiling fan, exhaust fan, LED lights, chandelier, geyser aur AC point fitting.",
  },
  {
    icon: Gauge,
    title: "MCB, DB & Panel Board",
    text: "MCB change, distribution board fitting, panel board aur main line ka kaam.",
  },
  {
    icon: Plug,
    title: "Inverter & Stabilizer",
    text: "Inverter fitting, battery connection, stabilizer aur voltage problem solution.",
  },
  {
    icon: Store,
    title: "Shop & Showroom",
    text: "Dukan ki lighting, display board, show window wiring aur complete electrical setup.",
  },
  {
    icon: Building2,
    title: "Commercial & Office",
    text: "Office, warehouse aur commercial buildings ki wiring, lighting aur load management.",
  },
  {
    icon: Wrench,
    title: "Repair & Fault Finding",
    text: "Short circuit, MCB tripping, power cut, current leak — har fault ka quick solution.",
  },
  {
    icon: Lamp,
    title: "Decorative Lighting",
    text: "Shadi, function aur festival ke liye decorative lights aur temporary wiring.",
  },
  {
    icon: ShieldCheck,
    title: "Safety Check",
    text: "Puri ghar ya shop ka electrical safety audit — wiring, earthing aur load check.",
  },
];

function ServicesPage() {
  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            Our Services
          </p>
          <h1 className="mt-3 text-5xl md:text-6xl">Electrical Services in Ahmedabad</h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Ahmedabad mein home electrician, shop ya commercial electrician chahiye? Zuber
            Shaikh wiring, MCB, inverter, fan-light fitting aur electrical repair ka kaam ITI
            training aur 7 saal ke tajurbe ke saath karte hain.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="rounded-lg border border-border bg-card p-6">
              <s.icon className="size-8 text-primary" />
              <h3 className="mt-4 text-xl">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>

        <section className="mt-14 border-t border-border pt-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            Service Areas
          </p>
          <h2 className="mt-2 text-3xl">Gomtipur ke aas-paas service</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Ghar, shop aur flat ke electrical kaam ke liye in nearby areas mein call ya WhatsApp karein.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm">
            {areaPages.map((area) => (
              <Link key={area.slug} to={area.slug} className="font-semibold text-primary hover:underline">
                Electrician in {area.area}
              </Link>
            ))}
          </div>
        </section>

        <div className="mt-12 flex flex-col items-center gap-4 rounded-lg border border-primary/30 bg-surface p-8 text-center">
          <Zap className="size-10 text-primary" />
          <h2 className="text-3xl">Kaam Karwana Hai?</h2>
          <p className="max-w-md text-muted-foreground">
            Ek call pe Zuber bhai aapke ghar ya dukan pahunch jayenge.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={TEL_LINK}
              className="inline-flex items-center gap-2 rounded bg-primary px-6 py-3 font-bold text-primary-foreground"
            >
              <Phone className="size-5" /> {PHONE_DISPLAY}
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-whatsapp px-6 py-3 font-bold text-whatsapp"
            >
              <MessageCircle className="size-5" /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      <CallBar />
    </div>
  );
}
