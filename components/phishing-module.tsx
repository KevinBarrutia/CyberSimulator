"use client";

import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { useProgress } from "@/lib/progress";
import { scenarios } from "@/lib/scenarios";

const difficultyLabel = {
  easy: "Fácil",
  medium: "Media",
  hard: "Difícil",
} as const;

export function PhishingModule() {
  const progress = useProgress();
  if (!progress.ready) {
    return (
      <main>
        <SiteHeader muted />
        <p className="px-8 py-16 font-mono text-xs uppercase tracking-[0.16em] text-muted">Cargando módulo</p>
      </main>
    );
  }
  const stats = progress.categoryStats("phishing");

  return (
    <main>
      <SiteHeader muted />
      <div className="mx-auto max-w-3xl px-5 py-8 sm:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-teal">Módulo · phishing</p>
        <h1 className="mt-3 text-4xl font-medium tracking-tight">Cinco correos. Una bandeja.</h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Cuatro son intentos de phishing y uno es un aviso legítimo de la empresa. Inspecciona
          remitente, texto y URL real antes de reportar o abrir. Nada navega fuera de CyberSim.
        </p>
        <p className="mt-4 font-mono text-xs text-muted">
          {stats.detected}/{stats.total} detectados · señales {Math.round(stats.signalRate * 100)}%
        </p>

        <ol className="mt-8 space-y-3 pb-16">
          {scenarios.map((scenario, index) => {
            const best = progress.bestFor(scenario.id);
            return (
              <li key={scenario.id}>
                <Link
                  href={`/modules/phishing/${scenario.id}`}
                  className="block rounded-xl border border-line bg-panel p-5 hover:border-teal/40"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                        Caso {String(index + 1).padStart(2, "0")} · {difficultyLabel[scenario.difficulty]}
                      </p>
                      <h2 className="mt-2 text-xl">{scenario.title}</h2>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{scenario.briefing}</p>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-teal">
                      {best ? `${best.xp} XP` : "Nuevo"}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </main>
  );
}
