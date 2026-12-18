import { ShieldCheck, UserRound } from "lucide-react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface PrivacyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onHumanHelp: () => void;
}

const SECTIONS = [
  {
    id: "ia",
    title: "Estás hablando con una IA",
    text: "Las respuestas las genera un modelo de lenguaje (Nemotron 3 Ultra de NVIDIA, con Nemotron 3.5 Super VL como respaldo) a través de OpenRouter. Puede equivocarse, tener información desactualizada o malinterpretar tu pregunta.",
  },
  {
    id: "veracidad",
    title: "Cómo evitamos datos inventados",
    text: "Nexa está instruida para responder «No lo sé» cuando no tenga información fiable y para no inventar cifras, nombres ni enlaces. Las fuentes se muestran como «sugeridas por la IA» y solo si son enlaces https válidos. Aun así, verifica siempre los datos importantes.",
  },
  {
    id: "datos",
    title: "Tus datos",
    text: "No hay cuentas, base de datos ni historial guardado: la conversación vive solo en esta pestaña y desaparece al actualizar o al pulsar «Nueva conversación». Cada mensaje se envía a OpenRouter y al proveedor del modelo para generar la respuesta; los modelos gratuitos pueden registrar las solicitudes según sus propias políticas.",
  },
  {
    id: "sensibles",
    title: "Datos sensibles",
    text: "Antes de enviar, Nexa busca patrones de documentos, tarjetas, correos, teléfonos y contraseñas, te avisa y te permite editarlos u ocultarlos. El servidor los vuelve a ocultar. Esta detección no es perfecta: evita escribir información privada.",
  },
  {
    id: "impacto",
    title: "Temas de alto impacto",
    text: "En salud, dinero o temas legales Nexa da solo información general y te recomienda acudir a un profesional. En una emergencia, llama a la línea de emergencias de tu país (123 en Colombia).",
  },
];

export function PrivacyDialog({ open, onOpenChange, onHumanHelp }: PrivacyDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        id="nexa-privacy-dialog"
        className="max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl border-border bg-card p-5 sm:p-6"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          document.getElementById("nexa-message")?.focus();
        }}
      >
        <DialogHeader>
          <div className="mb-2 flex size-10 items-center justify-center rounded-xl bg-lavender-soft text-primary">
            <ShieldCheck className="size-5" aria-hidden="true" />
          </div>
          <DialogTitle className="text-xl text-foreground">
            Privacidad y límites de Nexa
          </DialogTitle>
          <DialogDescription className="leading-6">
            Qué hace Nexa con tus mensajes y por qué puede equivocarse.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 text-sm leading-6 text-muted-foreground">
          {SECTIONS.map((section) => (
            <section key={section.id} aria-labelledby={`privacy-${section.id}`}>
              <h3 id={`privacy-${section.id}`} className="font-bold text-foreground">
                {section.title}
              </h3>
              <p className="mt-1">{section.text}</p>
            </section>
          ))}
        </div>

        <div className="grid gap-2 border-t border-border pt-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => {
              onOpenChange(false);
              onHumanHelp();
            }}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-3 py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-lavender-soft focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
          >
            <UserRound className="size-3.5" aria-hidden="true" />
            Hablar con una persona
          </button>
          <DialogClose asChild>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
            >
              Entendido
            </button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
