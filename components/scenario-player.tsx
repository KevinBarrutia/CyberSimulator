"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useMemo, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { outcomeFor } from "@/lib/scenario-engine";
import { gradeAttempt, useProgress } from "@/lib/progress";
import { getScenario, scenarios } from "@/lib/scenarios";
import type { Inspectable, Scenario } from "@/types/scenario";

function flagKey(item: Inspectable) {
  return item.signalId ?? item.id;
}

export function ScenarioPlayer({ id }: { id: string }) {
  const scenario = getScenario(id);
  if (!scenario) {
    return (
      <main>
        <SiteHeader muted />
        <p className="px-8 py-16 text-muted">Ese escenario no está en el módulo.</p>
      </main>
    );
  }
  return <Player key={scenario.id} scenario={scenario} />;
}

function Player({ scenario }: { scenario: Scenario }) {
  const progress = useProgress();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [flagged, setFlagged] = useState<string[]>([]);
  const [actionId, setActionId] = useState<string | null>(null);

  const active = scenario.inspectables.find((item) => item.id === activeId) ?? null;
  const index = scenarios.findIndex((item) => item.id === scenario.id);
  const next = scenarios[index + 1];

  const grade = useMemo(() => {
    if (!actionId) return null;
    return gradeAttempt(scenario, actionId, flagged);
  }, [actionId, flagged, scenario]);

  function toggleFlag(item: Inspectable) {
    const key = flagKey(item);
    setFlagged((current) =>
      current.includes(key) ? current.filter((id) => id !== key) : [...current, key],
    );
  }

  if (grade) {
    const outcome = outcomeFor(scenario, grade.result);
    const detected = scenario.signals.filter((signal) => grade.detectedIds.includes(signal.id));
    const missed = scenario.signals.filter((signal) => grade.missedIds.includes(signal.id));
    const falseMarks = grade.falsePositiveIds.length;

    return (
      <main>
        <SiteHeader muted />
        <div className="mx-auto max-w-3xl px-5 py-8 sm:px-8">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Caso {String(index + 1).padStart(2, "0")} · {scenario.title}
            </p>
            <h1
              className={`mt-3 text-4xl font-medium tracking-tight ${
                grade.result === "failure"
                  ? "text-danger"
                  : grade.result === "success"
                    ? "text-ok"
                    : "text-amber"
              }`}
            >
              {outcome.headline}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">{outcome.summary}</p>
            <ol className="mt-6 space-y-3">
              {outcome.steps.map((step, stepIndex) => (
                <li key={step} className="flex gap-3 text-sm leading-relaxed">
                  <span className="font-mono text-xs text-muted">{String(stepIndex + 1).padStart(2, "0")}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <section className="mt-8 rounded-xl border border-line bg-panel p-5">
              <div className="flex items-baseline justify-between">
                <h2 className="text-sm uppercase tracking-[0.14em] text-muted">Señales</h2>
                <p className="font-mono text-lg text-teal">+{grade.xp} XP</p>
              </div>
              <ul className="mt-4 space-y-3">
                {detected.map((signal) => (
                  <li key={signal.id}>
                    <p className="text-sm text-ok">Marcada · {signal.label}</p>
                    <p className="mt-1 text-sm text-muted">{signal.explanation}</p>
                  </li>
                ))}
                {missed.map((signal) => (
                  <li key={signal.id}>
                    <p className="text-sm text-amber">No vista · {signal.label}</p>
                    <p className="mt-1 text-sm text-muted">{signal.explanation}</p>
                  </li>
                ))}
                {scenario.signals.length === 0 && (
                  <li className="text-sm text-muted">
                    Este correo no tenía señales de phishing. Marcar piezas sanas resta puntuación.
                  </li>
                )}
                {falseMarks > 0 && (
                  <li className="text-sm text-danger">
                    {falseMarks} marca{falseMarks === 1 ? "" : "s"} en datos que no eran una señal.
                  </li>
                )}
              </ul>
            </section>

            <div className="mt-6 flex flex-wrap gap-3 pb-12">
              <button
                type="button"
                onClick={() => {
                  setActionId(null);
                  setFlagged([]);
                  setActiveId(null);
                }}
                className="rounded-md border border-line px-4 py-2 text-sm"
              >
                Repetir caso
              </button>
              {next && (
                <Link href={`/modules/phishing/${next.id}`} className="rounded-md bg-teal px-4 py-2 text-sm font-medium text-bg">
                  Siguiente caso
                </Link>
              )}
              <Link href="/modules/phishing" className="rounded-md px-4 py-2 text-sm text-muted">
                Volver al módulo
              </Link>
            </div>
          </motion.div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col">
      <SiteHeader muted />
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pb-6 sm:px-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              Phishing · {String(index + 1).padStart(2, "0")}/05
            </p>
            <h1 className="mt-1 text-xl">{scenario.title}</h1>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">{scenario.briefing}</p>
        </div>

        <div className="grid min-h-[560px] flex-1 overflow-hidden rounded-xl border border-line bg-panel lg:grid-cols-[220px_1fr_300px]">
          <aside className="border-b border-line p-3 lg:border-b-0 lg:border-r">
            <p className="px-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Entrada</p>
            <div className="mt-2 rounded-md bg-panel-2 px-3 py-3">
              <p className="truncate text-sm">{scenario.content.fromName}</p>
              <p className="mt-1 line-clamp-2 text-xs text-muted">{scenario.content.subject}</p>
            </div>
            <p className="mt-4 px-2 text-xs leading-relaxed text-muted">
              Un mensaje sin leer. El resto de la bandeja no forma parte del caso.
            </p>
          </aside>

          <article className="min-w-0 p-5 sm:p-6">
            <h2 className="text-2xl leading-snug">{scenario.content.subject}</h2>
            <button
              type="button"
              onClick={() => setActiveId("sender")}
              className={`mt-4 w-full rounded-md border px-3 py-2 text-left ${
                activeId === "sender" ? "border-teal/60" : "border-line"
              }`}
            >
              <span className="block text-sm">{scenario.content.fromName}</span>
              <span className="mt-1 block break-all font-mono text-xs text-muted">
                {scenario.content.fromAddress}
              </span>
              <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-teal">
                Inspeccionar remitente
              </span>
            </button>
            <p className="mt-3 font-mono text-xs text-muted">
              Para: {scenario.content.to} · {scenario.content.date}
            </p>
            {scenario.content.replyTo !== scenario.content.fromAddress && (
              <p className="mt-1 font-mono text-xs text-amber">Reply-To: {scenario.content.replyTo}</p>
            )}

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed">
              {scenario.content.blocks.map((block, blockIndex) => {
                if (block.type === "text") {
                  const inspectId = block.inspectId;
                  if (!inspectId) return <p key={blockIndex}>{block.text}</p>;
                  return (
                    <button
                      key={blockIndex}
                      type="button"
                      onClick={() => setActiveId(inspectId)}
                      className={`block w-full rounded-md border px-3 py-2 text-left ${
                        activeId === inspectId ? "border-teal/60" : "border-transparent hover:border-line"
                      }`}
                    >
                      {block.text}
                      <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.14em] text-teal">
                        Inspeccionar este párrafo
                      </span>
                    </button>
                  );
                }
                if (block.type === "link") {
                  return (
                    <button
                      key={block.id}
                      type="button"
                      onClick={() => setActiveId(block.id)}
                      className="block rounded-md bg-panel-2 px-4 py-2 text-sm text-teal underline decoration-teal/40"
                    >
                      {block.label}
                    </button>
                  );
                }
                return (
                  <button
                    key={block.id}
                    type="button"
                    onClick={() => setActiveId(block.id)}
                    className="flex w-full items-center justify-between rounded-md border border-line px-3 py-2 text-left"
                  >
                    <span>
                      <span className="block text-sm">{block.name}</span>
                      <span className="font-mono text-[11px] text-muted">{block.meta}</span>
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-teal">
                      Inspeccionar
                    </span>
                  </button>
                );
              })}
            </div>
          </article>

          <aside className="border-t border-line bg-panel-2 p-4 lg:border-t-0 lg:border-l">
            {active ? (
              <motion.div key={active.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-teal">{active.label}</p>
                {active.quote && (
                  <p className="mt-3 text-sm leading-relaxed text-muted">«{active.quote}»</p>
                )}
                <dl className="mt-4 space-y-3">
                  {active.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                        {fact.label}
                      </dt>
                      <dd
                        className={`mt-1 break-all text-sm ${
                          fact.tone === "bad"
                            ? "text-danger"
                            : fact.tone === "good"
                              ? "text-ok"
                              : "text-ink"
                        }`}
                      >
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <button
                  type="button"
                  onClick={() => toggleFlag(active)}
                  className={`mt-5 w-full rounded-md border px-3 py-2 text-sm ${
                    flagged.includes(flagKey(active))
                      ? "border-amber bg-amber/10 text-amber"
                      : "border-line"
                  }`}
                >
                  {flagged.includes(flagKey(active)) ? "Señal marcada" : "Marcar como señal"}
                </button>
              </motion.div>
            ) : (
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Inspección</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Pulsa el remitente, un párrafo marcado, el enlace o el adjunto. Aquí verás el dato
                  real y podrás marcarlo como señal.
                </p>
              </div>
            )}
            <p className="mt-6 font-mono text-[11px] text-muted">
              Señales marcadas: {flagged.length}
            </p>
          </aside>
        </div>

        <div className="mt-4 flex flex-col gap-3 rounded-xl border border-line bg-panel p-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="px-2 text-sm text-muted">Elige una respuesta. Abrir no carga ninguna web externa.</p>
          <div className="flex flex-wrap gap-2">
            {scenario.actions.map((action) => (
              <button
                key={action.id}
                type="button"
                onClick={() => {
                  progress.record(gradeAttempt(scenario, action.id, flagged));
                  setActionId(action.id);
                }}
                className="rounded-md border border-line bg-panel-2 px-3 py-2 text-sm hover:border-teal/50"
              >
                {action.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
