import { ArrowLeft, UserRound } from "lucide-react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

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
            Esta es la salida de ayuda humana prevista para Nexa.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 text-sm leading-6 text-muted-foreground">
          <p>
            El canal humano todavía no está conectado en esta maqueta. En la versión real se
            configurará un canal oficial para solicitar ayuda.
          </p>
          <p>
            Aquí no se muestra un correo, teléfono o contacto inventado y no se ha enviado ninguna
            solicitud. Esta pantalla solo permite recorrer el flujo y volver al chat.
          </p>
        </div>

        <div
          role="note"
          className="rounded-xl border border-border bg-lavender-soft/60 p-3 text-xs leading-5 text-muted-foreground"
        >
          Si Nexa no puede ayudarte en la demostración, consulta una fuente confiable o acude a una
          persona por un canal que ya conozcas fuera de esta maqueta.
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
