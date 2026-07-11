import { Youtube } from "lucide-react";

export function VideoThumbnail({ src, title }) {
  if (!src) {
    return (
      <div className="flex aspect-video items-center justify-center rounded-xl bg-foreground/10 text-foreground/35">
        <Youtube size={36} aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={title}
      className="aspect-video w-full rounded-xl object-cover"
      loading="lazy"
    />
  );
}
