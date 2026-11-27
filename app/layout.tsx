import type { Metadata } from "next";
import localFont from "next/font/local";
import { ProgressProvider } from "@/lib/progress";
import "./globals.css";

const sans = localFont({
  src: "./fonts/ibm-plex-sans-latin.woff2",
  weight: "400 600",
  variable: "--font-plex-sans",
  display: "swap",
});

const mono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-regular-latin.woff2", weight: "400" },
    { path: "./fonts/ibm-plex-mono-medium-latin.woff2", weight: "500" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CyberSim — Detecta el ataque antes de caer",
  description:
    "Entrenamiento en ciberseguridad con simulaciones. Inspecciona correos, marca señales y decide sin que nada se ejecute de verdad.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${sans.variable} ${mono.variable} antialiased`}>
        <ProgressProvider>
          <div className="relative z-10 min-h-screen">{children}</div>
        </ProgressProvider>
      </body>
    </html>
  );
}
