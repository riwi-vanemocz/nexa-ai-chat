export const MAX_MESSAGE_LENGTH = 1000;

export type ChatStatus = "idle" | "typing" | "error";

export type StarterPromptId = "study" | "explain" | "brainstorm" | "source" | "honest-error";

export interface DemoSource {
  title: string;
  organization: string;
  url: string;
}

export interface ChatMessage {
  id: number;
  role: "user" | "assistant";
  content: string;
  source?: DemoSource;
  isHonestError?: boolean;
}

export interface StarterPrompt {
  id: StarterPromptId;
  title: string;
  prompt: string;
  response: string;
  source?: DemoSource;
  isHonestError?: boolean;
}

export interface DemoResponse {
  content: string;
  source: DemoSource | null;
  isHonestError: boolean;
}

export const DEMO_SOURCE: DemoSource = {
  title: "¿Por qué el cielo es azul?",
  organization: "NASA Space Place · NASA Ciencia",
  url: "https://spaceplace.nasa.gov/blue-sky/sp/",
};

export const STARTER_PROMPTS: StarterPrompt[] = [
  {
    id: "study",
    title: "Planifica una sesión de estudio",
    prompt: "Ayúdame a planificar una sesión de estudio concentrada de 30 minutos.",
    response:
      "Aquí tienes un ejemplo de plan de estudio de 30 minutos:\n\n1. Define un objetivo claro — 3 minutos\n2. Concéntrate sin distracciones — 20 minutos\n3. Repasa lo que aprendiste — 5 minutos\n4. Anota tu próximo paso — 2 minutos\n\nEste es un ejemplo preescrito de cómo Nexa podría ayudarte.",
  },
  {
    id: "explain",
    title: "Explica un tema de forma sencilla",
    prompt: "Explícame un tema nuevo con palabras sencillas.",
    response:
      "En la versión completa, Nexa podría dividir un tema en ideas pequeñas, usar una analogía cotidiana y comprobar tu comprensión con una pregunta.\n\nPor ahora, esta respuesta preescrita te permite probar la conversación sin una conexión a un modelo de IA.",
  },
  {
    id: "brainstorm",
    title: "Genera ideas para un proyecto",
    prompt: "Ayúdame a generar ideas para un proyecto personal.",
    response:
      "Una lluvia de ideas útil podría comenzar con tres preguntas:\n\n• ¿Qué problema te gustaría resolver?\n• ¿Quién usaría el resultado?\n• ¿Cuál es la versión más pequeña que podrías terminar en una semana?\n\nEste contenido es un ejemplo para la demostración, no una respuesta generada por IA.",
  },
  {
    id: "source",
    title: "Consulta una respuesta con fuente",
    prompt: "¿Por qué el cielo es azul?",
    response:
      "La luz del Sol se dispersa al entrar en la atmósfera. La luz azul se dispersa más que los demás colores porque viaja en ondas más cortas; por eso vemos el cielo azul la mayor parte del tiempo.",
    source: DEMO_SOURCE,
  },
  {
    id: "honest-error",
    title: "Ver ejemplo de error honesto",
    prompt: "¿Puedes verificar una afirmación sin datos suficientes?",
    response:
      "Este es un ejemplo de error honesto: en esta demo no dispongo de información suficiente ni puedo verificar esa afirmación. No inventaré una respuesta ni una fuente. Para comprobarla, consulta una fuente institucional confiable o habla con una persona.",
    isHonestError: true,
  },
];

export function canSendMessage(draft: string, status: ChatStatus) {
  const trimmedLength = draft.trim().length;
  return trimmedLength > 0 && trimmedLength <= MAX_MESSAGE_LENGTH && status !== "typing";
}

export function getDemoResponse(message: string): DemoResponse {
  const starter = STARTER_PROMPTS.find((item) => item.prompt === message);

  if (!starter) {
    return {
      content:
        "Esta es una respuesta de demostración; Nexa todavía no está conectada a un modelo de IA. No puedo generar ni verificar una respuesta real a tu consulta en esta versión. Puedes continuar escribiendo para recorrer la maqueta o probar las opciones de demostración.",
      source: null,
      isHonestError: false,
    };
  }

  return {
    content: starter.response,
    source: starter.source ?? null,
    isHonestError: starter.isHonestError ?? false,
  };
}

export function getDemoReply(message: string) {
  return getDemoResponse(message).content;
}
