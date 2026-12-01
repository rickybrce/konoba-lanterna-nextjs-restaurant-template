"use client";
import { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import { MapPinIcon } from "@heroicons/react/24/outline";

type MapEmbedProps = {
  // Address or place to show, e.g. "Slavonska avenija 50, Zagreb"
  query: string;
  // Accessible title for the iframe
  title: string;
  // Texts for the placeholder shown until marketing cookies are accepted
  consent: { text: string; button: string; openLink: string };
  className?: string;
  zoom?: number;
};

const MAX_AGE = 15552000; // same as the cookie banner (180 days)

// Google Maps embed (no API key). Google sets its own cookies, so the map only loads
// once the visitor has accepted marketing cookies in the cookie banner; until then a
// placeholder offers to accept them or open the location on Google Maps instead.
export default function MapEmbed({ query, title, consent, className = "", zoom = 15 }: MapEmbedProps) {
  const [cookies, setCookie, removeCookie] = useCookies(["cookies-marketing", "cookies-marketing-off", "cookies-acceptance"]);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const allowed = mounted && (cookies["cookies-marketing"] === true || cookies["cookies-marketing"] === "true");
  const q = encodeURIComponent(query);
  const embedSrc = `https://maps.google.com/maps?q=${q}&z=${zoom}&hl=en&output=embed`;
  const linkHref = `https://www.google.com/maps/search/?api=1&query=${q}`;

  const accept = () => {
    setCookie("cookies-marketing", true, { path: "", maxAge: MAX_AGE });
    setCookie("cookies-acceptance", true, { path: "", maxAge: MAX_AGE });
    removeCookie("cookies-marketing-off", { path: "" });
    document.querySelector(".cookies-popup")?.classList.add("hidden");
  };

  return (
    <div className={`relative overflow-hidden bg-neutral-800 ${className}`}>
      {allowed ? (
        <iframe
          src={embedSrc}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center p-6 text-center text-white/70">
          <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:32px_32px]" aria-hidden="true" />
          <div className="relative flex max-w-sm flex-col items-center gap-4">
            <MapPinIcon className="h-10 w-10 text-brand" aria-hidden="true" />
            <p className="text-sm leading-6">{consent.text}</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={accept}
                className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-on-brand transition hover:opacity-90"
              >
                {consent.button}
              </button>
              <a href={linkHref} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-white underline underline-offset-4 hover:text-brand">
                {consent.openLink}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
