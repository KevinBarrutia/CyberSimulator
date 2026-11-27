import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SIGNAL_CRITERIA } from "@/lib/criteria";
import { MODULES } from "@/lib/scenarios";

const steps = [
  {
    index: "01",
    title: "Llega un caso",
    text: "Una bandeja, un remitente, un enlace. El escenario es un JSON: la interfaz solo lo representa.",
  },
  {
    index: "02",
    title: "Inspeccionas",
    text: "Abres el dominio, el Reply-To y la URL real. Marcas las señales que ves, no un acierto a ciegas.",
  },
  {
    index: "03",
    title: "Decides",
    text: "Reportar, abrir o dejarlo. Si caes, ves qué habría pasado. Si aciertas, la puntuación cuenta cada señal.",
  },
];

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-8 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:pt-16">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-teal">
            Entrenamiento · módulo phishing
          </p>
          <h1 className="mt-4 max-w-xl text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
            Aprende a detectar un ataque antes de caer en él.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            CyberSim no es un curso de diapositivas. Te sienta delante de un correo y te pide
            decidir. La puntuación mira qué señales viste, no solo si pulsaste el botón correcto.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/modules/phishing"
              className="rounded-md bg-teal px-4 py-2.5 text-sm font-medium text-bg hover:bg-teal/90"
            >
              Entrar al módulo
            </Link>
            <Link
              href="/dashboard"
              className="rounded-md border border-line px-4 py-2.5 text-sm text-ink hover:border-teal/40"
            >
              Ver el panel
            </Link>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
            {[
              ["5", "escenarios"],
              ["0", "archivos reales"],
              ["local", "progreso en este navegador"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="font-mono text-xl text-ink">{value}</dt>
                <dd className="mt-1 text-xs leading-snug text-muted">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <MailPreview />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8" id="metodo">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Método</h2>
        <div className="mt-4 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
          {steps.map((step) => (
            <article key={step.index} className="bg-panel p-6">
              <p className="font-mono text-xs text-teal">{step.index}</p>
              <h3 className="mt-3 text-lg">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8" id="senales">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              Criterios de señal
            </h2>
            <p className="mt-3 max-w-xl text-2xl leading-snug">
              Una señal es un hecho comprobable, no una corazonada.
            </p>
          </div>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {SIGNAL_CRITERIA.map((criterion) => (
            <li key={criterion.id} className="rounded-lg border border-line bg-panel/80 p-4">
              <p className="text-sm font-medium">{criterion.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{criterion.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-8 pb-20 sm:px-8" id="modulos">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Módulos</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((module) => (
            <article key={module.category} className="rounded-lg border border-line bg-panel p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-base">{module.title}</h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  {module.phase}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{module.summary}</p>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-teal">
                {module.available ? "Disponible" : "Bloqueado"}
              </p>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-line px-5 py-6 text-sm text-muted sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>CyberSim · público general · progreso en localStorage.</p>
          <p>Marcas, dominios y personas son ficticios. Ningún enlace sale de la simulación.</p>
        </div>
      </footer>
    </main>
  );
}

function MailPreview() {
  return (
    <div className="rounded-xl border border-line bg-panel shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Correo · sim</p>
      </div>
      <div className="space-y-4 p-5">
        <p className="text-lg leading-snug">Acción requerida: su cuenta se bloqueará hoy</p>
        <div className="rounded-md border border-line bg-panel-2 px-3 py-2">
          <p className="text-sm">Banco Litoral</p>
          <p className="mt-1 font-mono text-xs text-danger">alertas@banco-litoral-seguro.com</p>
        </div>
        <p className="text-sm leading-relaxed text-muted">
          Si no verifica su identidad en las próximas 2 horas, su cuenta quedará suspendida.
        </p>
        <div className="rounded-md border border-dashed border-amber/50 bg-amber/5 px-3 py-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-amber">URL real</p>
          <p className="mt-1 break-all font-mono text-xs text-ink">https://banco-litoral-seguro.com/verificar</p>
        </div>
        <p className="font-mono text-[11px] text-muted">Dominio oficial en la simulación: bancolitoral.es</p>
      </div>
    </div>
  );
}
