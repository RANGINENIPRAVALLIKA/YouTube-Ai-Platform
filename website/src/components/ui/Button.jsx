import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const variants = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  ghost: "btn-ghost",
};

export default function Button({
  children,
  variant = "primary",
  to,
  href,
  onClick,
  type = "button",
  className = "",
  icon: Icon,
  iconRight: IconRight = ArrowRight,
  showIcon = true,
  ...props
}) {
  const classes = `${variants[variant]} ${className}`;

  const content = (
    <>
      {Icon && <Icon className="h-4 w-4" />}
      {children}
      {showIcon && variant !== "ghost" && <IconRight className="h-4 w-4" />}
      {href && variant === "ghost" && <ArrowUpRight className="h-3.5 w-3.5" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} {...props}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} onClick={onClick} {...props}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} className={classes} onClick={onClick} {...props}>
      {content}
    </button>
  );
}
