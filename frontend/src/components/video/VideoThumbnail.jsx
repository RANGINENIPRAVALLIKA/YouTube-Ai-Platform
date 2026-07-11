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
    <div className="overflow-hidden rounded-xl">
      <img
        src={src}
        alt={title}
        className="aspect-video w-full scale-100 object-cover transition-transform duration-500 ease-premium group-hover:scale-105"
        loading="lazy"
      />
    </div>
  );
}
