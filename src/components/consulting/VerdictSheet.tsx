import type { ConsultingContent } from "@/lib/consulting/content";

type Sheet = ConsultingContent["sample"]["sheet"];

const BARS: number[][] = [
    [72, 48],
    [88, 64, 76],
    [58, 40],
    [80, 66],
];

/**
 * The signature visual: a one-page verdict drawn in HTML (no image → no LCP cost).
 * Always labelled as a template; contents are redacted bars, never invented client data.
 */
export function VerdictSheet({ sheet, size = "md", stamp = true }: { sheet: Sheet; size?: "sm" | "md"; stamp?: boolean }) {
    const pad = size === "sm" ? "p-5 sm:p-6" : "p-6 sm:p-9";
    return (
        <div className="relative" aria-label={`${sheet.heading} — ${sheet.tag}`} role="img">
            {/* paper behind (depth, desktop only) */}
            <div aria-hidden className="hidden sm:block absolute inset-0 translate-x-3 translate-y-3 rotate-[1.6deg] rounded-[6px] bg-sheet/70 border border-line" />
            <div className={`relative rounded-[6px] bg-sheet border border-line shadow-[0_30px_60px_-30px_rgb(21_23_26/0.35)] ${pad}`}>
                <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                        <div className="font-display text-[1.375rem] leading-none font-semibold tracking-tight text-ink">GDI</div>
                        <div className="mt-2 gdi-label text-muted">{sheet.heading}</div>
                    </div>
                    <span className="shrink-0 rounded-full border border-dashed border-line-strong px-2.5 py-1 text-[12px] font-semibold uppercase tracking-[0.06em] text-muted">{sheet.tag}</span>
                </div>

                <div className="mt-5 border-t border-ink/80" />

                <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="gdi-label text-muted mr-1">{sheet.verdictLabel}</span>
                    {sheet.verdicts.map((v, i) => (
                        <span
                            key={v}
                            className={
                                i === 1
                                    ? "rounded-[4px] border-2 border-change px-2 py-0.5 text-sm font-bold uppercase tracking-[0.06em] text-change"
                                    : "px-1 text-sm font-semibold uppercase tracking-[0.06em] text-ink/35 line-through decoration-1"
                            }
                        >
                            {v}
                        </span>
                    ))}
                </div>

                <ol className="mt-6 space-y-5">
                    {sheet.rows.map((row, i) => (
                        <li key={row} className="grid grid-cols-[2rem_1fr] gap-x-2">
                            <span className="font-display text-base leading-6 text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                            <div className="min-w-0">
                                <div className="text-[15px] font-semibold leading-6 text-ink">{row}</div>
                                <div className="mt-2 space-y-1.5">
                                    {BARS[i % BARS.length].map((w, j) => (
                                        <span key={j} className="gdi-redact" style={{ width: `${w}%` }} />
                                    ))}
                                </div>
                            </div>
                        </li>
                    ))}
                </ol>

                <div className="mt-7 flex items-end justify-between border-t border-line pt-4">
                    <span className="gdi-redact w-24" />
                    <span className="text-[12px] font-medium tabular-nums text-muted">1 / 1</span>
                </div>

                {stamp && (
                    <div aria-hidden className="pointer-events-none absolute bottom-16 right-5 hidden rotate-[-8deg] bg-sheet/80 rounded-[6px] border-[3px] border-change/80 px-3 py-1.5 sm:block">
                        <span className="block text-lg font-extrabold uppercase tracking-[0.14em] text-change/85">{sheet.verdicts[1]}</span>
                    </div>
                )}
            </div>
        </div>
    );
}
