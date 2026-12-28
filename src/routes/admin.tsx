import { createFileRoute } from "@tanstack/react-router";
import { KestrelAdmin } from "../components/kestrel-admin";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Kestrel Vault — Administrator demo" },
      {
        name: "description",
        content:
          "Explore the Kestrel Vault administrator dashboard concept with fictional sample profiles and local demo controls.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Kestrel Vault — Administrator demo" },
      {
        property: "og:description",
        content: "A polished admin dashboard concept for managing fictional sample profiles.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  return <KestrelAdmin />;
}
