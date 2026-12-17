import { useEffect, useRef, useState } from "react";

import {
  canSendMessage,
  getDemoResponse,
  STARTER_PROMPTS,
  type ChatMessage,
  type ChatStatus,
} from "@/lib/nexa-demo";

const DEMO_RESPONSE_DELAY_MS = 900;

/**
 * Local-only conversation state for the interface demo.
 * Replace the timer and getDemoResponse call with a server request in a later
 * iteration. No message is transmitted or persisted here.
 */
export function useDemoChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState<ChatStatus>("idle");
  const [lastUserMessage, setLastUserMessage] = useState("");
  const nextId = useRef(1);
  const responseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (responseTimer.current) {
        clearTimeout(responseTimer.current);
      }
    };
  }, []);

  function clearPendingResponse() {
    if (responseTimer.current) {
      clearTimeout(responseTimer.current);
      responseTimer.current = null;
    }
  }

  function queueDemoReply(message: string) {
    clearPendingResponse();
    setStatus("typing");
    responseTimer.current = setTimeout(() => {
      const reply = getDemoResponse(message);
      const assistantMessage: ChatMessage = {
        id: nextId.current++,
        role: "assistant",
        content: reply.content,
        ...(reply.source ? { source: reply.source } : {}),
        ...(reply.isHonestError ? { isHonestError: true } : {}),
      };

      setMessages((current) => [...current, assistantMessage]);
      setStatus("idle");
      responseTimer.current = null;
    }, DEMO_RESPONSE_DELAY_MS);
  }

  function sendMessage(content: string) {
    const message = content.trim();
    if (!canSendMessage(message, status)) return;

    clearPendingResponse();
    const userMessage: ChatMessage = {
      id: nextId.current++,
      role: "user",
      content: message,
    };

    setMessages((current) => [...current, userMessage]);
    setLastUserMessage(message);
    setDraft("");
    queueDemoReply(message);
  }

  function retryDemoReply() {
    if (lastUserMessage) queueDemoReply(lastUserMessage);
  }

  function previewError() {
    clearPendingResponse();

    if (messages.length === 0) {
      const example = STARTER_PROMPTS[0];
      if (example) {
        setMessages([{ id: nextId.current++, role: "user", content: example.prompt }]);
        setLastUserMessage(example.prompt);
      }
    }

    setStatus("error");
  }

  function dismissError() {
    setStatus("idle");
  }

  function startNewChat() {
    clearPendingResponse();
    setMessages([]);
    setDraft("");
    setLastUserMessage("");
    setStatus("idle");
    nextId.current = 1;
  }

  return {
    messages,
    draft,
    status,
    setDraft,
    sendMessage,
    retryDemoReply,
    previewError,
    dismissError,
    startNewChat,
  };
}
