import { useRef, useState } from "react";

import { sendChat } from "@/lib/chat.functions";
import {
  canSendMessage,
  detectSensitiveData,
  parseModelReply,
  redactSensitiveData,
  type ChatErrorCode,
  type ChatMessage,
  type ChatStatus,
  type SensitiveKind,
} from "@/lib/nexa-chat";

export interface SensitiveWarning {
  kinds: SensitiveKind[];
  original: string;
}

/**
 * Estado de UNA conversación. Vive solo en la memoria de esta pestaña: cada persona que abre
 * Nexa tiene su propia conversación y el servidor no guarda nada entre solicitudes.
 */
export function useNexaChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState<ChatStatus>("idle");
  const [errorCode, setErrorCode] = useState<ChatErrorCode | null>(null);
  const [sensitiveWarning, setSensitiveWarning] = useState<SensitiveWarning | null>(null);
  const nextId = useRef(1);
  // Ignora respuestas que llegan después de «Nueva conversación».
  const conversationRef = useRef(0);

  async function requestReply(history: ChatMessage[]) {
    const conversation = conversationRef.current;
    setStatus("typing");
    setErrorCode(null);

    let result: Awaited<ReturnType<typeof sendChat>>;
    try {
      result = await sendChat({
        data: { messages: history.map(({ role, content }) => ({ role, content })) },
      });
    } catch {
      result = { ok: false, error: "upstream" };
    }
    if (conversation !== conversationRef.current) return;

    if (!result.ok) {
      setErrorCode(result.error);
      setStatus("error");
      return;
    }

    const reply = parseModelReply(result.content);
    setMessages((current) => [
      ...current,
      {
        id: nextId.current++,
        role: "assistant",
        content: reply.content,
        model: result.model,
        ...(reply.source ? { source: reply.source } : {}),
        ...(reply.isHonestError ? { isHonestError: true } : {}),
      },
    ]);
    setStatus("idle");
  }

  function pushUserMessage(content: string, redacted: boolean) {
    const userMessage: ChatMessage = {
      id: nextId.current++,
      role: "user",
      content,
      ...(redacted ? { redacted: true } : {}),
    };
    const history = [...messages, userMessage];
    setMessages(history);
    setDraft("");
    setSensitiveWarning(null);
    void requestReply(history);
  }

  /** Intenta enviar. Si detecta datos privados, se detiene y muestra el aviso. */
  function sendMessage(content: string) {
    const message = content.trim();
    if (!canSendMessage(message, status)) return;

    const kinds = detectSensitiveData(message);
    if (kinds.length > 0) {
      setSensitiveWarning({ kinds, original: message });
      return;
    }
    pushUserMessage(message, false);
  }

  /** Envía la versión con los datos privados reemplazados por [DATO OCULTO]. */
  function sendRedacted() {
    if (!sensitiveWarning) return;
    pushUserMessage(redactSensitiveData(sensitiveWarning.original), true);
  }

  function editSensitiveMessage() {
    setSensitiveWarning(null);
    document.getElementById("nexa-message")?.focus();
  }

  function retry() {
    if (messages.at(-1)?.role === "user") void requestReply(messages);
  }

  function dismissError() {
    setStatus("idle");
    setErrorCode(null);
  }

  function startNewChat() {
    conversationRef.current += 1;
    setMessages([]);
    setDraft("");
    setStatus("idle");
    setErrorCode(null);
    setSensitiveWarning(null);
    nextId.current = 1;
  }

  return {
    messages,
    draft,
    status,
    errorCode,
    sensitiveWarning,
    setDraft,
    sendMessage,
    sendRedacted,
    editSensitiveMessage,
    retry,
    dismissError,
    startNewChat,
  };
}
