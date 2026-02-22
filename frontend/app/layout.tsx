import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Veiled Vibes",
  description: "Connect through vibes. Reveal when it feels right."
};

export default function RootLayout(props: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-background text-white antialiased">
        <div className="relative flex min-h-screen flex-col">
          <div className="pointer-events-none fixed inset-0 bg-gradient-to-br from-accent/20 via-transparent to-accent-soft/10 blur-3xl" />
          <div className="relative flex-1">{props.children}</div>
        </div>
      </body>
    </html>
  );
}
