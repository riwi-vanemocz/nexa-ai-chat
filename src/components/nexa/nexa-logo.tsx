import { Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";

interface NexaLogoProps {
  className?: string;
  iconClassName?: string;
}

export function NexaLogo({ className, iconClassName }: NexaLogoProps) {
  return (
    <span
      className={cn(
        "inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-xs",
        className,
      )}
      aria-hidden="true"
    >
      <Sparkles className={cn("size-5", iconClassName)} strokeWidth={1.8} />
    </span>
  );
}
