import { APP_NAME } from "../../constants/app.constants.js";

export function Footer() {
  return (
    <footer className="border-t border-border px-4 py-4 text-xs text-foreground/50 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-medium text-foreground/60">{APP_NAME}</span>
        <span>Frontend foundation ready for future product modules.</span>
      </div>
    </footer>
  );
}
