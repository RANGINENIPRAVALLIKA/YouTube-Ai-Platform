import { GraduationCap } from "lucide-react";
import { APP_NAME } from "../../constants/app.constants.js";

export function BrandMark({ compact = false }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-primary text-white shadow-soft">
        <GraduationCap size={20} aria-hidden="true" />
      </div>
      {!compact && (
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold leading-5 text-foreground">
            {APP_NAME}
          </p>
          <p className="text-xs leading-4 text-foreground/55">Learning OS</p>
        </div>
      )}
    </div>
  );
}
