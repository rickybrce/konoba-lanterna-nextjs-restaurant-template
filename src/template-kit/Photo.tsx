import Image from "next/image";
import { PhotoIcon } from "@heroicons/react/24/outline";

type PhotoProps = {
  src?: string;
  alt?: string;
  // Shown on the placeholder until a real image is set (e.g. "Hero 1920×1080")
  label: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  tone?: "light" | "dark";
};

// Renders the image, or a styled placeholder when no src is set yet
export default function Photo({
  src,
  alt = "",
  label,
  className = "",
  imageClassName = "",
  sizes = "100vw",
  priority = false,
  tone = "light",
}: PhotoProps) {
  // Keep the caller's absolute/fixed positioning (e.g. full-bleed hero); otherwise position relative
  const position = /\b(absolute|fixed)\b/.test(className) ? "" : "relative";

  if (src) {
    return (
      <div className={`${position} overflow-hidden ${className}`}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${imageClassName}`} />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt || label}
      className={`${position} overflow-hidden ${
        tone === "dark" ? "bg-neutral-800 text-white/40" : "bg-neutral-200 text-neutral-500"
      } ${className}`}
    >
      <div className={`absolute inset-0 ${imageClassName}`}>
        <div className="absolute inset-0 bg-gradient-to-br from-brand/30 via-transparent to-accent/25" />
        <div className="absolute inset-0 opacity-[0.12] [background-image:repeating-linear-gradient(135deg,currentColor_0_1px,transparent_1px_14px)]" />
      </div>
      <div className="absolute inset-0 grid place-items-center p-4 text-center">
        <div className="flex flex-col items-center gap-2">
          <PhotoIcon className="h-8 w-8" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">{label}</span>
        </div>
      </div>
    </div>
  );
}
