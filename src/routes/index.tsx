import { createFileRoute } from "@tanstack/react-router";
import { KestrelHome } from "../components/kestrel-home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kestrel Vault — Modern Business Banking & Treasury" },
      {
        name: "description",
        content:
          "Business checking, corporate cards, and global treasury management built for freelancers, growing teams, and enterprises.",
      },
      { property: "og:title", content: "Kestrel Vault — Modern Business Banking & Treasury" },
      {
        property: "og:description",
        content:
          "Modern business banking with real-time spend controls, automated treasury, and multi-currency accounts.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <KestrelHome />;
}
