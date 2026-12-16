import { describe, expect, it } from "vitest";

import { canSendMessage, getDemoReply, MAX_MESSAGE_LENGTH, STARTER_PROMPTS } from "@/lib/nexa-demo";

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
});
