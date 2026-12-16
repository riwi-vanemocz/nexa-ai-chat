import { createFileRoute } from "@tanstack/react-router";

import { NexaApp } from "@/components/nexa/nexa-app";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nexa — Tu asistente de inteligencia artificial" },
      {
        name: "description",
        content:
          "Prueba la interfaz de conversación de Nexa en una demostración local, con privacidad y sin conexión a un modelo de IA.",
      },
      { property: "og:title", content: "Nexa — Tu asistente de inteligencia artificial" },
      {
        property: "og:description",
        content:
          "Un proyecto personal para aprender sobre asistentes de IA, actualmente en modo de demostración.",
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
