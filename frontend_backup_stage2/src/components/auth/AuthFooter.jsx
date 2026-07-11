import { Link } from "react-router-dom";

export function AuthFooter({ prompt, linkLabel, to }) {
  return (
    <p className="mt-6 text-center text-sm text-foreground/62">
      {prompt}{" "}
      <Link
        to={to}
        className="font-medium text-primary transition hover:text-primary/80 focus:outline-none focus:ring-2 focus:ring-primary/30"
      >
        {linkLabel}
      </Link>
    </p>
  );
}
