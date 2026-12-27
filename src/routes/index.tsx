import { createFileRoute } from "@tanstack/react-router";
import { KestrelHome } from "../components/kestrel-home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kestrel Vault — Fictional Banking Design Concept" },
      {
        name: "description",
        content: "Explore Kestrel Vault, a clearly labelled fictional banking homepage concept. Not a real bank; no accounts or financial services are offered.",
      },
      { property: "og:title", content: "Kestrel Vault — Fictional Banking Design Concept" },
      {
        property: "og:description",
        content: "A warm, modern financial homepage design study with fictional personas and no real banking services.",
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
