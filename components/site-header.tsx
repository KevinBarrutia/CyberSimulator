import Link from "next/link";

export function SiteHeader({ muted = false }: { muted?: boolean }) {
  return (
    <header className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
      <Link href="/" className="flex items-center gap-3">
        <span className="grid h-8 w-8 place-items-center rounded-md border border-line bg-panel font-mono text-xs text-teal">
          CS
        </span>
        <span className="text-sm font-medium tracking-[0.18em]">CYBERSIM</span>
      </Link>
      <div className="flex items-center gap-3 sm:gap-5">
        <p className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-muted sm:block">
          {muted ? "Simulación · sin tráfico real" : "Nada se ejecuta fuera de la pantalla"}
        </p>
        <Link
          href="/dashboard"
          className="rounded-md border border-line bg-panel px-3 py-1.5 text-sm text-ink hover:border-teal/50"
        >
          Panel
        </Link>
      </div>
    </header>
  );
}
