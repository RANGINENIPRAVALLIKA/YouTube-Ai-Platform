import { GraduationCap } from "lucide-react";
import { APP_NAME } from "../../constants/app.constants.js";

export function BrandMark({ compact = false }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <div className="group relative flex size-10 shrink-0 items-center justify-center">
        <div className="absolute inset-0 rounded-xl bg-gradient-accent bg-[length:160%_160%] opacity-90 transition-[background-position] duration-500 group-hover:bg-right" />
        <div className="absolute inset-[1.5px] rounded-[10px] bg-background" />
        <GraduationCap
          size={19}
          className="relative text-gradient"
          strokeWidth={2.25}
          aria-hidden="true"
        />
      </div>
      {!compact && (
        <div className="min-w-0">
          <p className="truncate font-display text-lg italic leading-5 text-foreground">
            {APP_NAME}
          </p>
          <p className="text-[11px] uppercase tracking-[0.2em] leading-4 text-foreground/45">
            Learning OS
          </p>
        </div>
      )}
    </div>
  );
}
