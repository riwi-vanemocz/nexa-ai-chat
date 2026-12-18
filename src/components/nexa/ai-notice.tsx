import { Sparkles } from "lucide-react";

/** Aviso permanente de que se está usando IA (requisito del resumen de decisiones). */
export function AiNotice() {
  return (
    <div role="note" className="border-b border-border bg-lavender-soft">
      <p className="mx-auto flex w-full max-w-[1240px] items-start gap-2 px-4 py-2 text-xs leading-5 text-foreground sm:px-6">
        <Sparkles className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden="true" />
        <span>
          <strong className="text-primary">Estás hablando con una inteligencia artificial.</strong>{" "}
          Las respuestas las genera un modelo de lenguaje a través de OpenRouter y pueden contener
          errores: verifica la información importante.
        </span>
      </p>
    </div>
  );
}
