"use client";

import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { levelFor } from "@/lib/levels";
import { useProgress } from "@/lib/progress";
import { MODULES, scenarios } from "@/lib/scenarios";

export function DashboardView() {
  const progress = useProgress();
  if (!progress.ready) {
    return (
      <main>
        <SiteHeader muted />
        <p className="px-8 py-16 font-mono text-xs uppercase tracking-[0.16em] text-muted">Cargando perfil</p>
      </main>
    );
  }
  const level = levelFor(progress.xp);
  const phishing = progress.categoryStats("phishing");
  const nextScenario = scenarios.find((scenario) => !progress.bestFor(scenario.id)) ?? scenarios[0];

  return (
    <main>
      <SiteHeader muted />
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Panel</p>
            <h1 className="mt-2 text-3xl font-medium tracking-tight">Tu perfil de detección</h1>
          </div>
          <button
            type="button"
            onClick={progress.reset}
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted hover:text-ink"
          >
            Borrar progreso local
          </button>
        </div>

        <section className="mt-8 grid gap-3 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="rounded-xl border border-line bg-panel p-5">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
                  {level.current.name}
                </p>
                <p className="mt-2 text-4xl font-medium tabular-nums">{progress.xp} XP</p>
              </div>
              <p className="text-right text-sm text-muted">
                {level.next ? `Siguiente: ${level.next.name} · ${level.next.min} XP` : "Nivel máximo del MVP"}
              </p>
            </div>
            <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-panel-2">
              <div className="h-full bg-teal" style={{ width: `${level.progress * 100}%` }} />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              El XP sale de la mejor tentativa de cada escenario: detectar la amenaza, marcar cada
              señal y cerrar el caso. Fallar resta poco. El objetivo es entender y repetir.
            </p>
          </article>

          <article className="rounded-xl border border-line bg-panel p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Phishing</p>
            <p className="mt-3 text-3xl font-medium tabular-nums">
              {phishing.total === 0 ? 0 : Math.round((phishing.detected / phishing.total) * 100)}%
            </p>
            <p className="mt-1 text-sm text-muted">detección sobre los 5 escenarios</p>
            <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-muted">Jugados</dt>
                <dd className="mt-1 font-mono">
                  {phishing.played}/{phishing.total}
                </dd>
              </div>
              <div>
                <dt className="text-muted">Señales, media</dt>
                <dd className="mt-1 font-mono">{Math.round(phishing.signalRate * 100)}%</dd>
              </div>
            </dl>
            <Link
              href={`/modules/phishing/${nextScenario.id}`}
              className="mt-5 inline-flex rounded-md bg-teal px-3 py-2 text-sm font-medium text-bg"
            >
              {phishing.played === 0 ? "Empezar" : "Continuar"} · {nextScenario.title}
            </Link>
          </article>
        </section>

        <section className="mt-8">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Módulos</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {MODULES.map((module) => {
              const stats = progress.categoryStats(module.category);
              const card = (
                <article className="h-full rounded-lg border border-line bg-panel p-4">
                  <div className="flex items-center justify-between">
                    <h3>{module.title}</h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      {module.phase}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted">{module.summary}</p>
                  <p className="mt-4 font-mono text-xs text-teal">
                    {module.available
                      ? `${stats.detected}/${stats.total} detectados`
                      : "Aún no hay escenarios"}
                  </p>
                </article>
              );
              return module.available ? (
                <Link key={module.category} href="/modules/phishing" className="hover:opacity-90">
                  {card}
                </Link>
              ) : (
                <div key={module.category} className="opacity-60">
                  {card}
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-8 pb-12">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            Casos de phishing
          </h2>
          <ul className="mt-3 divide-y divide-line overflow-hidden rounded-lg border border-line">
            {scenarios.map((scenario, index) => {
              const best = progress.bestFor(scenario.id);
              return (
                <li key={scenario.id}>
                  <Link
                    href={`/modules/phishing/${scenario.id}`}
                    className="flex items-center justify-between gap-4 bg-panel px-4 py-3 hover:bg-panel-2"
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs text-muted">{String(index + 1).padStart(2, "0")}</span>
                      <span>{scenario.title}</span>
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                      {best
                        ? `${best.result === "success" ? "Detectado" : "Reintentar"} · ${best.xp} XP`
                        : scenario.difficulty === "easy"
                          ? "Fácil"
                          : scenario.difficulty === "medium"
                            ? "Media"
                            : "Difícil"}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </main>
  );
}
