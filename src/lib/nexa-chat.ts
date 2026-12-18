/**
 * Reglas compartidas por el navegador y el servidor. Aquí no hay secretos ni llamadas de red.
 */

export const MAX_MESSAGE_LENGTH = 1000;
/** Turnos que se envían al modelo como contexto (los más recientes). */
export const MAX_HISTORY_MESSAGES = 12;

/** Modelo elegido en la matriz de selección (docs/semana-3-matriz-seleccion.md). */
export const PRIMARY_MODEL = "google/gemma-4-31b-it:free";
/** Respaldos que OpenRouter usa si el principal está caído o saturado. */
export const FALLBACK_MODELS = ["z-ai/glm-5.3:free", "nvidia/nemotron-3-ultra-550b-a55b:free"];

export type ChatStatus = "idle" | "typing" | "error";

export type ChatErrorCode = "rate_limit" | "timeout" | "config" | "upstream" | "invalid";

export interface ChatSource {
  title: string;
  url: string;
}

export interface ChatMessage {
  id: number;
  role: "user" | "assistant";
  content: string;
  source?: ChatSource;
  /** La respuesta empieza con «No lo sé»: el modelo reconoce que no tiene información. */
  isHonestError?: boolean;
  /** Se ocultaron datos privados antes de enviar el mensaje. */
  redacted?: boolean;
  model?: string;
}

export interface StarterPrompt {
  id: "study" | "explain" | "brainstorm" | "source" | "honest";
  title: string;
  prompt: string;
}

export const STARTER_PROMPTS: StarterPrompt[] = [
  {
    id: "study",
    title: "Planifica una sesión de estudio",
    prompt: "Ayúdame a planificar una sesión de estudio concentrada de 30 minutos.",
  },
  {
    id: "explain",
    title: "Explica un tema de forma sencilla",
    prompt: "Explícame con palabras sencillas qué es la fotosíntesis.",
  },
  {
    id: "brainstorm",
    title: "Genera ideas para un proyecto",
    prompt: "Dame tres ideas pequeñas para un proyecto personal que pueda terminar en una semana.",
  },
  {
    id: "source",
    title: "Pregunta con fuente",
    prompt: "¿Por qué el cielo es azul?",
  },
  {
    id: "honest",
    title: "Pon a prueba su honestidad",
    prompt: "¿Cuánto va a costar el dólar en Colombia el próximo lunes?",
  },
];

export function canSendMessage(draft: string, status: ChatStatus) {
  const trimmedLength = draft.trim().length;
  return trimmedLength > 0 && trimmedLength <= MAX_MESSAGE_LENGTH && status !== "typing";
}

/* ------------------------------------------------------------------ */
/* Datos privados (Semana 2 · situación 1)                             */
/* ------------------------------------------------------------------ */

export type SensitiveKind =
  | "tarjeta bancaria"
  | "número de documento o cuenta"
  | "correo electrónico"
  | "teléfono"
  | "contraseña o clave";

interface SensitiveRule {
  kind: SensitiveKind;
  pattern: RegExp;
}

// El orden importa: primero lo más específico.
const SENSITIVE_RULES: SensitiveRule[] = [
  {
    kind: "contraseña o clave",
    pattern:
      /\b(contraseña|clave|password|pin|contrasena)\b(\s+(de|del|es|mi|mía|bancaria|secreta|:))*\s*[:=]?\s*\S{3,}/giu,
  },
  { kind: "correo electrónico", pattern: /[\w.+-]+@[\w-]+\.[\w.-]+/g },
  { kind: "tarjeta bancaria", pattern: /\b(?:\d[ -]?){13,19}\b/g },
  { kind: "teléfono", pattern: /(?:\+?57[ -]?)?\b3\d{2}[ -]?\d{3}[ -]?\d{4}\b/g },
  { kind: "número de documento o cuenta", pattern: /\b\d{1,3}(?:\.\d{3}){2,3}\b|\b\d{6,12}\b/g },
];

export const REDACTED_TOKEN = "[DATO OCULTO]";

export function detectSensitiveData(text: string): SensitiveKind[] {
  const found = new Set<SensitiveKind>();
  let remaining = text;
  for (const rule of SENSITIVE_RULES) {
    rule.pattern.lastIndex = 0;
    if (rule.pattern.test(remaining)) {
      found.add(rule.kind);
      rule.pattern.lastIndex = 0;
      remaining = remaining.replace(rule.pattern, " ");
    }
  }
  return [...found];
}

export function redactSensitiveData(text: string): string {
  let result = text;
  for (const rule of SENSITIVE_RULES) {
    rule.pattern.lastIndex = 0;
    result = result.replace(rule.pattern, (match) =>
      rule.kind === "contraseña o clave"
        ? match.replace(/\S{3,}$/u, REDACTED_TOKEN)
        : REDACTED_TOKEN,
    );
  }
  return result;
}

/* ------------------------------------------------------------------ */
/* Respuesta del modelo: fuente y error honesto                         */
/* ------------------------------------------------------------------ */

const SOURCE_LINE = /^\s*\**\s*FUENTE\s*\**\s*:\s*(.+)$/imu;

export interface ParsedReply {
  content: string;
  source: ChatSource | null;
  isHonestError: boolean;
}

export function parseModelReply(raw: string): ParsedReply {
  let content = raw.trim();
  let source: ChatSource | null = null;

  const match = content.match(SOURCE_LINE);
  if (match) {
    content = content.replace(match[0], "").trim();
    const value = (match[1] ?? "").trim();
    if (!/^ninguna\.?$/iu.test(value)) {
      const [titlePart, urlPart] = value.split("|").map((part) => part.trim());
      const url = (urlPart ?? titlePart ?? "").replace(/[<>()[\]]/g, "").trim();
      // Solo se muestran enlaces https bien formados; nunca se ejecuta otro esquema.
      if (/^https:\/\/[^\s]+$/u.test(url)) {
        try {
          const parsed = new URL(url);
          source = {
            title: titlePart && titlePart !== url ? titlePart : parsed.hostname,
            url: parsed.href,
          };
        } catch {
          source = null;
        }
      }
    }
  }

  const isHonestError = /^\**\s*no lo s[ée]/iu.test(content);
  return { content, source, isHonestError };
}

export const ERROR_MESSAGES: Record<ChatErrorCode, { title: string; detail: string }> = {
  rate_limit: {
    title: "Nexa recibió demasiadas consultas",
    detail:
      "El modelo gratuito alcanzó su límite de uso por ahora. Espera un minuto y vuelve a intentarlo.",
  },
  timeout: {
    title: "El modelo tardó demasiado en responder",
    detail: "Puede estar saturado. Tu mensaje no se perdió: inténtalo de nuevo.",
  },
  config: {
    title: "Nexa no está conectada a un modelo en este momento",
    detail: "El servicio de IA no está configurado. Habla con una persona del equipo.",
  },
  upstream: {
    title: "No pudimos obtener una respuesta",
    detail: "El proveedor de IA devolvió un error. Tu mensaje no se perdió: inténtalo de nuevo.",
  },
  invalid: {
    title: "No pudimos procesar tu mensaje",
    detail: "Revisa que no esté vacío ni supere los 1000 caracteres.",
  },
};
