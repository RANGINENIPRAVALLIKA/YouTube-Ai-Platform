import { Loader2 } from "lucide-react";

export function LoadingButton({ children, isLoading, ...props }) {
  return (
    <button
      type="submit"
      disabled={isLoading || props.disabled}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-primary/90 focus:outline-none focus:ring-4 focus:ring-primary/25 disabled:cursor-not-allowed disabled:opacity-65"
      {...props}
    >
      {isLoading && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
      <span>{children}</span>
    </button>
  );
}
