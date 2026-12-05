import { createFileRoute } from "@tanstack/react-router";
import { AreaDetail } from "@/components/site/AreaDetail";
import { areaPages } from "@/data/areas-data";

const area = areaPages.find((a) => a.slug === "/electrician-in-bapunagar")!;

export const Route = createFileRoute("/electrician-in-bapunagar")({
  head: () => ({
    meta: [
      { title: area.metaTitle },
      { name: "description", content: area.metaDescription },
      { property: "og:title", content: area.metaTitle },
      { property: "og:description", content: area.metaDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `https://zuberelectrician06.vercel.app${area.slug}` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `https://zuberelectrician06.vercel.app${area.slug}` }],
  }),
  component: () => <AreaDetail area={area} />,
});
