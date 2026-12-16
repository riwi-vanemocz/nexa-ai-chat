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
    title: "Plan a study session",
    prompt: "Help me plan a focused 30-minute study session.",
    response:
      "Here’s a sample 30-minute study plan:\n\n1. Choose one clear goal — 3 minutes\n2. Focus without distractions — 20 minutes\n3. Review what you learned — 5 minutes\n4. Write down your next step — 2 minutes\n\nThis is a pre-written example of how Nexa could help.",
  },
  {
    id: "explain",
    title: "Explain a topic simply",
    prompt: "Explain a new topic to me in simple terms.",
    response:
      "In the full version, Nexa could break a topic into small ideas, use an everyday analogy, and check your understanding with a question.\n\nFor now, this pre-written reply lets you try the conversation layout without an AI connection.",
  },
  {
    id: "brainstorm",
    title: "Brainstorm a project",
    prompt: "Help me brainstorm a personal project idea.",
    response:
      "A useful brainstorm could start with three questions:\n\n• What problem would you enjoy solving?\n• Who would use the result?\n• What is the smallest version you could finish in a week?\n\nThis is sample content for the demo, not an AI-generated answer.",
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
    "Thanks for trying Nexa’s interface demo. I can’t answer your message yet, but this shows where a response will appear after an AI model is selected and connected."
  );
}
