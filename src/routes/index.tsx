import { createFileRoute } from "@tanstack/react-router";

import { NexaApp } from "@/components/nexa/nexa-app";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nexa — Your Personal AI Assistant" },
      {
        name: "description",
        content:
          "Try Nexa’s welcoming, privacy-conscious chat interface in a local-only demo mode.",
      },
      { property: "og:title", content: "Nexa — Your Personal AI Assistant" },
      {
        property: "og:description",
        content: "A personal AI chatbot learning project, currently in interface demo mode.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <NexaApp />;
}
