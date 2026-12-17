import { describe, expect, it } from "vitest";

import {
  canSendMessage,
  getDemoReply,
  getDemoResponse,
  MAX_MESSAGE_LENGTH,
  STARTER_PROMPTS,
} from "@/lib/nexa-demo";

describe("Nexa demo message rules", () => {
  it("does not allow an empty or whitespace-only message", () => {
    expect(canSendMessage("", "idle")).toBe(false);
    expect(canSendMessage("   \n", "idle")).toBe(false);
  });

  it("allows a non-empty message within the character limit", () => {
    expect(canSendMessage("  Hello Nexa  ", "idle")).toBe(true);
    expect(canSendMessage("a".repeat(MAX_MESSAGE_LENGTH), "idle")).toBe(true);
  });

  it("does not allow sending while a demo reply is pending", () => {
    expect(canSendMessage("Hello", "typing")).toBe(false);
  });

  it("does not allow a message beyond the character limit", () => {
    expect(canSendMessage("a".repeat(MAX_MESSAGE_LENGTH + 1), "idle")).toBe(false);
  });

  it("uses a starter's pre-written response only for its exact prompt", () => {
    const starter = STARTER_PROMPTS[0];
    expect(starter).toBeDefined();
    if (!starter) return;

    expect(getDemoReply(starter.prompt)).toBe(starter.response);
    expect(getDemoReply("A different question")).not.toBe(starter.response);
  });

  it("returns the verified static source with the culture question", () => {
    const starter = STARTER_PROMPTS.find((item) => item.id === "source");
    expect(starter).toBeDefined();
    if (!starter) return;

    const response = getDemoResponse(starter.prompt);
    expect(response.source?.url).toBe("https://spaceplace.nasa.gov/blue-sky/sp/");
    expect(response.source?.organization).toContain("NASA");
    expect(response.isHonestError).toBe(false);
  });

  it("marks the honest error scenario without inventing a source", () => {
    const starter = STARTER_PROMPTS.find((item) => item.id === "honest-error");
    expect(starter).toBeDefined();
    if (!starter) return;

    const response = getDemoResponse(starter.prompt);
    expect(response.isHonestError).toBe(true);
    expect(response.source).toBeNull();
    expect(response.content).toContain("No inventaré una respuesta ni una fuente");
  });

  it("keeps manual replies deterministic and clearly disconnected from AI", () => {
    const first = getDemoResponse("Esta es una consulta propia");
    const second = getDemoResponse("Esta es una consulta propia");

    expect(first).toEqual(second);
    expect(first.content).toContain("respuesta de demostración");
    expect(first.content).toContain("no está conectada a un modelo de IA");
    expect(first.source).toBeNull();
  });
});
