import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { ProgressProvider } from "@/lib/progress";
import "./globals.css";

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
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
