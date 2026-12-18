import { ArrowLeft, UserRound } from "lucide-react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

/**
 * Canal humano real. Déjalo en null si todavía no hay uno: nunca se muestra un contacto inventado.
 */
const HUMAN_CONTACT: { label: string; href: string } | null = null;

interface HumanHelpDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function HumanHelpDialog({ open, onOpenChange }: HumanHelpDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="rounded-2xl border-border bg-card p-5 sm:p-6"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          document.getElementById("nexa-message")?.focus();
        }}
      >
        <DialogHeader>
          <div className="mb-2 flex size-10 items-center justify-center rounded-xl bg-lavender-soft text-primary">
            <UserRound className="size-5" aria-hidden="true" />
          </div>
          <DialogTitle className="text-xl text-foreground">Hablar con una persona</DialogTitle>
          <DialogDescription className="leading-6">
            Si Nexa no resolvió tu duda o el tema es delicado, una persona puede ayudarte.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 text-sm leading-6 text-muted-foreground">
          {HUMAN_CONTACT ? (
            <p>
              Escríbele al equipo de Nexa:{" "}
              <a
                href={HUMAN_CONTACT.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary underline underline-offset-4"
              >
                {HUMAN_CONTACT.label}
              </a>
              . Respondemos en horario hábil. Al escribir, no incluyas datos sensibles.
            </p>
          ) : (
            <p>
              Contacta a la persona responsable de este proyecto por el canal en el que conociste
              Nexa. Nexa no envía solicitudes automáticamente.
            </p>
          )}
          <p>
            Para temas de salud, dinero o asuntos legales, acude a un profesional. Nexa solo da
            información general.
          </p>
        </div>

        <div
          role="note"
          className="rounded-xl border border-border bg-lavender-soft/60 p-3 text-xs leading-5 text-muted-foreground"
        >
          <strong>¿Es una emergencia?</strong> No esperes respuesta por este medio: llama a la línea
          de emergencias de tu país (123 en Colombia).
        </div>

        <DialogClose asChild>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Volver al chat
          </button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
