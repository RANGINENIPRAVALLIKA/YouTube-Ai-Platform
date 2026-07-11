import { Loader2 } from "lucide-react";

export function LoadingButton({ children, isLoading, ...props }) {
  return (
    <button
      type="submit"
      disabled={isLoading || props.disabled}
      className="btn-primary w-full"
      {...props}
    >
      {isLoading && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
      <span>{children}</span>
    </button>
  );
}
