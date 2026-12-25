"use client";

import { useState } from "react";

type Row = { label: string; values: [string, string, string, string] };

/** Phone view of the comparison: choose one alternative; GDI stays in the right column. */
export function CompareSwitcher({ cols, rows, label }: { cols: [string, string, string, string]; rows: Row[]; label: string }) {
    const [k, setK] = useState(0);
    const others = cols.slice(0, 3);

    return (
        <div>
            <p id="compare-with" className="gdi-label text-muted">{label}</p>
            <div role="group" aria-labelledby="compare-with" className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-paper-2 p-1">
                {others.map((o, i) => (
                    <button
                        key={o}
                        type="button"
                        aria-pressed={k === i}
                        onClick={() => setK(i)}
                        className={`min-h-11 rounded-lg px-2 text-[14px] font-semibold leading-tight transition-colors ${k === i ? "bg-sheet text-ink shadow-[0_1px_2px_rgb(20_24_38/0.12)]" : "text-muted hover:text-ink"}`}
                    >
                        {o}
                    </button>
                ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-x-3 border-b border-line pb-3">
                <span className="text-[14px] font-semibold text-muted">{cols[k]}</span>
                <span className="font-display text-xl leading-none text-ink">{cols[3]}</span>
            </div>
            <dl>
                {rows.map((r) => (
                    <div key={r.label} className="border-b border-line py-4">
                        <dt className="text-[15px] font-semibold leading-6 text-ink">{r.label}</dt>
                        <dd className="mt-2 grid grid-cols-2 gap-x-3 text-[15px] leading-6">
                            <span className="text-ink-2">{r.values[k]}</span>
                            <span className="rounded-md bg-ink px-2.5 py-1 font-semibold text-white">{r.values[3]}</span>
                        </dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}
