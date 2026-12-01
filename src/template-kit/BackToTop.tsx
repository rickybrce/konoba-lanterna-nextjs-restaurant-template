"use client";

import { useEffect, useState } from "react";
import { ArrowUpIcon } from "@heroicons/react/20/solid";

type BackToTopProps = {
  label: string;
};

export default function BackToTop({ label }: BackToTopProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 600);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <a
      href="#"
      aria-label={label}
      title={label}
      className={`fixed bottom-5 right-4 z-30 grid h-12 w-12 place-items-center rounded-full bg-gray-900 text-white shadow-xl shadow-gray-900/20 transition duration-300 hover:-translate-y-1 hover:bg-brand sm:bottom-8 sm:right-6 ${
        visible ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ArrowUpIcon className="h-5 w-5" aria-hidden="true" />
    </a>
  );
}
