import { BrandMark } from "../layout/BrandMark.jsx";

export function AuthHeader({ title, description }) {
  return (
    <div className="mb-8 space-y-6 text-center">
      <div className="flex justify-center">
        <BrandMark />
      </div>
      <div>
        <h1 className="font-display text-3xl italic tracking-tight text-foreground">
          {title}
        </h1>
        <p className="mt-2 text-sm leading-6 text-foreground/60">
          {description}
        </p>
      </div>
    </div>
  );
}
