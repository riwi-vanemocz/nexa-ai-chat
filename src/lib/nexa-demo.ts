export const MAX_MESSAGE_LENGTH = 1000;

export type ChatStatus = "idle" | "typing" | "error";

export interface ChatMessage {
  id: number;
  role: "user" | "assistant";
  content: string;
}

export interface StarterPrompt {
  id: "study" | "explain" | "brainstorm";
  title: string;
  prompt: string;
  response: string;
}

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
];

export function canSendMessage(draft: string, status: ChatStatus) {
  const trimmedLength = draft.trim().length;
  return trimmedLength > 0 && trimmedLength <= MAX_MESSAGE_LENGTH && status !== "typing";
}

export function getDemoReply(message: string) {
  const starter = STARTER_PROMPTS.find((item) => item.prompt === message);

  return (
    starter?.response ??
    "Gracias por probar la demostración de Nexa. Todavía no puedo responder tu mensaje, pero aquí aparecerá la respuesta cuando se seleccione y conecte un modelo de IA."
  );
}
