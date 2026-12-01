import type { CSSProperties } from "react";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth" style={{ "--font-sans": '"Plus Jakarta Sans Variable"' } as CSSProperties}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
