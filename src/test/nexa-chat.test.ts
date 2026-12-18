import { describe, expect, it } from "vitest";

import {
  canSendMessage,
  detectSensitiveData,
  MAX_MESSAGE_LENGTH,
  parseModelReply,
  redactSensitiveData,
  REDACTED_TOKEN,
} from "@/lib/nexa-chat";

describe("reglas de envío", () => {
  it("no permite mensajes vacíos, demasiado largos ni envíos mientras responde", () => {
    expect(canSendMessage("   \n", "idle")).toBe(false);
    expect(canSendMessage("a".repeat(MAX_MESSAGE_LENGTH + 1), "idle")).toBe(false);
    expect(canSendMessage("Hola", "typing")).toBe(false);
    expect(canSendMessage("  Hola Nexa  ", "idle")).toBe(true);
  });
});

describe("datos privados", () => {
  it("detecta documento, tarjeta, correo, teléfono y clave", () => {
    expect(detectSensitiveData("mi cédula es 1023456789")).toContain(
      "número de documento o cuenta",
    );
    expect(detectSensitiveData("cédula 1.023.456.789")).toContain("número de documento o cuenta");
    expect(detectSensitiveData("tarjeta 4111 1111 1111 1111")).toContain("tarjeta bancaria");
    expect(detectSensitiveData("escríbeme a ana@correo.com")).toContain("correo electrónico");
    expect(detectSensitiveData("mi celular es 300 123 4567")).toContain("teléfono");
    expect(detectSensitiveData("la clave del banco es 4590")).toContain("contraseña o clave");
  });

  it("no marca mensajes normales", () => {
    expect(detectSensitiveData("Ayúdame a planificar 30 minutos de estudio en 2026")).toEqual([]);
    expect(detectSensitiveData("¿Por qué el cielo es azul?")).toEqual([]);
  });

  it("oculta los datos sin perder el resto del mensaje", () => {
    const out = redactSensitiveData("Mi cédula es 1023456789 y mi clave es 4590, ¿tengo deudas?");
    expect(out).not.toContain("1023456789");
    expect(out).not.toContain("4590");
    expect(out).toContain(REDACTED_TOKEN);
    expect(out).toContain("¿tengo deudas?");
  });
});

describe("respuesta del modelo", () => {
  it("separa la línea FUENTE y solo acepta enlaces https", () => {
    const reply = parseModelReply(
      "La luz azul se dispersa más.\n\nFUENTE: NASA Space Place | https://spaceplace.nasa.gov/blue-sky/sp/",
    );
    expect(reply.content).toBe("La luz azul se dispersa más.");
    expect(reply.source).toEqual({
      title: "NASA Space Place",
      url: "https://spaceplace.nasa.gov/blue-sky/sp/",
    });

    expect(parseModelReply("Hola\nFUENTE: Algo | javascript:alert(1)").source).toBeNull();
    expect(parseModelReply("Hola\nFUENTE: Algo | http://inseguro.com").source).toBeNull();
  });

  it("no muestra fuente cuando el modelo dice ninguna", () => {
    const reply = parseModelReply("Aquí tienes un plan.\nFUENTE: ninguna");
    expect(reply.source).toBeNull();
    expect(reply.content).toBe("Aquí tienes un plan.");
  });

  it("marca como error honesto las respuestas que empiezan con «No lo sé»", () => {
    expect(parseModelReply("No lo sé. No tengo datos en tiempo real.").isHonestError).toBe(true);
    expect(parseModelReply("**No lo sé**: no existe ese libro.").isHonestError).toBe(true);
    expect(parseModelReply("El cielo es azul porque…").isHonestError).toBe(false);
  });
});
