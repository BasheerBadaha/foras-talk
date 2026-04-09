import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Adapt or Fall Behind — Foras.ps",
  description: "How Smart Professionals Use AI Without Losing Their Value",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, background: '#0a0a0a', overflow: 'hidden' }}>{children}</body>
    </html>
  );
}
