import Image from "next/image";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import type { ConsultingContent } from "@/lib/consulting/content";
import { FEATURES, OFFICE_MAPS_URL, SAMPLE_VERDICT_IMAGE, TEAM_PHOTOS, type Lang } from "@/lib/consulting/config";
import { WaButton } from "./WaButton";
import { VerdictSheet } from "./VerdictSheet";
import { CompareSwitcher } from "./CompareSwitcher";
import { VerdictForm } from "./VerdictForm";

type C = { c: ConsultingContent };

function SectionTitle({ id, children, className = "" }: { id: string; children: React.ReactNode; className?: string }) {
    return <h2 id={id} className={`gdi-h2 text-ink ${className}`}>{children}</h2>;
}

/* ── 2. Sound familiar? ─────────────────────────────────────────────────── */
export function Pains({ c }: C) {
    return (
        <section className="border-t border-line bg-paper py-16 sm:py-20 lg:py-28" aria-labelledby="pains-title">
            <div className="gdi-wrap">
                <SectionTitle id="pains-title">{c.pains.title}</SectionTitle>
            </div>
            <ul className="gdi-rail mt-8 pb-2 lg:mx-auto lg:mt-12 lg:max-w-[1200px] lg:auto-cols-auto lg:grid-flow-row lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-10">
                {c.pains.items.map((q, i) => (
                    <li key={i} className="flex min-h-[184px] flex-col rounded-xl border border-line bg-sheet p-6 sm:p-7">
                        <span aria-hidden className="font-display text-5xl leading-[0.6] text-go">&ldquo;</span>
                        <p className="mt-4 font-display text-[1.3rem] leading-[1.35] text-ink lg:text-[1.375rem]">{q}</p>
                    </li>
                ))}
            </ul>
            <div className="gdi-wrap mt-8 lg:mt-12">
                <WaButton label={c.pains.cta} text={c.wa.verdict} source="pains" full className="sm:w-auto" />
            </div>
        </section>
    );
}

/* ── 3. How the free verdict works ──────────────────────────────────────── */
export function HowItWorks({ c }: C) {
    return (
        <section id="how" className="scroll-mt-20 bg-sheet py-16 sm:py-20 lg:py-28" aria-labelledby="how-title">
            <div className="gdi-wrap">
                <SectionTitle id="how-title" className="max-w-3xl">{c.how.title}</SectionTitle>
                <ol className="mt-10 grid gap-0 lg:mt-14 lg:grid-cols-3 lg:gap-10">
                    {c.how.steps.map((s, i) => (
                        <li key={s.title} className="relative grid grid-cols-[3.25rem_1fr] gap-x-4 pb-9 last:pb-0 lg:block lg:border-t lg:border-ink lg:pt-6 lg:pb-0">
                            {/* vertical connector on phones */}
                            {i < c.how.steps.length - 1 && <span aria-hidden className="absolute left-[1.6rem] top-14 bottom-1 w-px bg-line lg:hidden" />}
                            <span className="flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-full border border-line-strong font-display text-2xl text-ink lg:h-auto lg:w-auto lg:justify-start lg:border-0 lg:text-[3.5rem] lg:leading-none lg:text-go">
                                {i + 1}
                            </span>
                            <div className="pt-2.5 lg:pt-6">
                                <h3 className="text-xl font-semibold tracking-[-0.01em] text-ink">{s.title}</h3>
                                <p className="mt-2 text-[1.0625rem] leading-[1.6] text-ink-2">{s.text}</p>
                            </div>
                        </li>
                    ))}
                </ol>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6 lg:mt-14">
                    <a href="#form" className="gdi-btn gdi-btn-go w-full sm:w-auto">
                        {c.how.cta}
                        <ArrowRight size={18} aria-hidden />
                    </a>
                    {FEATURES.weeklyLimit && <p className="text-[15px] text-muted">{c.how.limit}</p>}
                </div>
            </div>
        </section>
    );
}

/* ── 4. What you'll get (template until a real anonymised verdict exists) ─ */
export function SampleVerdict({ c }: C) {
    if (!FEATURES.sampleVerdict) return null;
    const real = Boolean(SAMPLE_VERDICT_IMAGE);
    return (
        <section className="bg-paper py-16 sm:py-20 lg:py-28" aria-labelledby="sample-title">
            <div className="gdi-wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-5">
                    <SectionTitle id="sample-title">{c.sample.title}</SectionTitle>
                    <p className="mt-5 text-lg leading-[1.6] text-ink-2">
                        {real ? `${c.sample.realNote} ` : ""}{c.sample.sub}
                    </p>
                    {!real && (
                        <p className="mt-5 border-l-2 border-line-strong pl-4 text-[15px] leading-6 text-muted">{c.sample.templateNote}</p>
                    )}
                    <div className="mt-8">
                        <WaButton label={c.sample.cta} text={c.wa.verdict} source="sample" full className="sm:w-auto" />
                    </div>
                </div>
                <div className="lg:col-span-6 lg:col-start-7">
                    {real ? (
                        <Image src={SAMPLE_VERDICT_IMAGE as string} alt={c.sample.realNote} width={900} height={1270} className="h-auto w-full rounded-md border border-line shadow-xl" sizes="(min-width:1024px) 50vw, 100vw" />
                    ) : (
                        <div className="mx-auto max-w-[30rem] lg:max-w-none">
                            <VerdictSheet sheet={c.sample.sheet} />
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

/* ── 5. Stories [verify] ────────────────────────────────────────────────── */
export function Stories({ c }: C) {
    if (!FEATURES.stories) return null;
    return (
        <section className="border-t border-line bg-paper-2 py-16 sm:py-20 lg:py-28" aria-labelledby="stories-title">
            <div className="gdi-wrap">
                <SectionTitle id="stories-title" className="max-w-4xl">{c.stories.title}</SectionTitle>
                <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-3 lg:gap-6">
                    {c.stories.items.map((s, i) => (
                        <article key={s.title} className="flex flex-col rounded-xl bg-sheet p-6 sm:p-8">
                            <span className="font-display text-lg tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
                            <h3 className="mt-3 font-display text-[1.5rem] leading-[1.2] tracking-[-0.01em] text-ink">{s.title}</h3>
                            <p className="mt-4 text-[1.0625rem] leading-[1.6] text-ink-2">{s.text}</p>
                            <p className="mt-auto pt-6">
                                <span className="block border-t border-line pt-5 text-[15px] font-semibold leading-6 text-ink">{s.lesson}</span>
                            </p>
                        </article>
                    ))}
                </div>
                <div className="mt-10">
                    <WaButton label={c.stories.cta} text={c.wa.verdict} source="stories" full className="sm:w-auto" />
                </div>
            </div>
        </section>
    );
}

/* ── 6. Why not ChatGPT or your vendor ─────────────────────────────────── */
export function Compare({ c }: C) {
    const { cols, rows } = c.compare;
    return (
        <section className="bg-sheet py-16 sm:py-20 lg:py-28" aria-labelledby="compare-title">
            <div className="gdi-wrap">
                <SectionTitle id="compare-title" className="max-w-4xl">{c.compare.title}</SectionTitle>

                {/* phones & tablets: pick one alternative, GDI always visible */}
                <div className="mt-8 lg:hidden">
                    <CompareSwitcher cols={cols} rows={rows} label={c.compare.compareWith} />
                </div>

                {/* desktop: the full table, GDI column set in ink */}
                <div className="mt-14 hidden lg:block">
                    <table className="w-full border-separate border-spacing-0 text-left">
                        <caption className="sr-only">{c.compare.title}</caption>
                        <thead>
                            <tr>
                                <th scope="col" className="w-[28%]"><span className="sr-only">—</span></th>
                                {cols.map((col, i) => (
                                    <th key={col} scope="col" className={`px-5 pb-4 pt-5 align-bottom text-[15px] font-semibold ${i === 3 ? "rounded-t-xl bg-ink font-display text-2xl font-medium text-white" : "text-muted"}`}>{col}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((r, ri) => (
                                <tr key={r.label}>
                                    <th scope="row" className="border-t border-line py-4 pr-6 text-[15px] font-semibold leading-6 text-ink">{r.label}</th>
                                    {r.values.map((v, i) => (
                                        <td
                                            key={i}
                                            className={
                                                i === 3
                                                    ? `border-t border-white/10 bg-ink px-5 py-4 text-[15px] font-semibold leading-6 text-white ${ri === rows.length - 1 ? "rounded-b-xl" : ""}`
                                                    : "border-t border-line px-5 py-4 text-[15px] leading-6 text-ink-2"
                                            }
                                        >
                                            {v}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <figure className="mt-12 border-t border-ink pt-8 lg:mt-16 lg:grid lg:grid-cols-12 lg:gap-10">
                    <blockquote className="font-display text-[1.75rem] leading-[1.2] tracking-[-0.015em] text-ink sm:text-[2.25rem] lg:col-span-8">
                        {c.compare.quote}
                    </blockquote>
                    <div className="mt-8 lg:col-span-4 lg:mt-1 lg:flex lg:justify-end">
                        <WaButton label={c.compare.cta} text={c.wa.verdict} source="compare" full className="sm:w-auto" />
                    </div>
                </figure>
            </div>
        </section>
    );
}

/* ── 7. The GDI team ────────────────────────────────────────────────────── */
export function Team({ c, lang }: C & { lang: Lang }) {
    const [entity, nib, ...addr] = c.team.legal.split(" · ");
    const photos = TEAM_PHOTOS.filter((p) => p.src || FEATURES.photoPlaceholders);
    return (
        <section className="border-t border-line bg-paper py-16 sm:py-20 lg:py-28" aria-labelledby="team-title">
            <div className="gdi-wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-6">
                    <div className="flex items-center gap-4">
                        <Image src="/brand/gdi-avatar-400.jpg" alt="" width={56} height={56} className="h-14 w-14 rounded-full border border-line" />
                        <SectionTitle id="team-title">{c.team.title}</SectionTitle>
                    </div>
                    <p className="mt-7 text-lg leading-[1.65] text-ink-2">{FEATURES.tradingInTeamText ? c.team.p1 : c.team.p1NoTrading}</p>
                    <p className="mt-5 text-lg leading-[1.65] text-ink">{c.team.p2}</p>

                    <dl className="mt-9 divide-y divide-line border-y border-line text-[15px] leading-6">
                        <div className="py-3.5 font-semibold text-ink"><dt className="sr-only">PT</dt><dd>{entity}</dd></div>
                        <div className="py-3.5 tabular-nums text-ink-2"><dt className="sr-only">NIB</dt><dd>{nib}</dd></div>
                        <div className="py-3.5 text-ink-2">
                            <dt className="sr-only">Address</dt>
                            <dd>
                                <a href={OFFICE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="group inline-flex gap-1.5 hover:text-ink">
                                    <span className="gdi-link">{addr.join(" · ")}</span>
                                    <ArrowUpRight size={16} className="mt-1 shrink-0" aria-hidden />
                                </a>
                            </dd>
                        </div>
                    </dl>

                    <div className="mt-9">
                        <WaButton label={c.team.cta} text={c.wa.verdict} source="team" full className="sm:w-auto" />
                    </div>
                </div>

                {photos.length > 0 && (
                    <div className="grid grid-cols-2 gap-3 self-start sm:gap-4 lg:col-span-5 lg:col-start-8">
                        {photos.map((p, i) => (
                            <figure key={i} className={`relative overflow-hidden rounded-xl ${i === 0 ? "aspect-[4/3] lg:col-span-2" : "aspect-[4/3] lg:col-span-2 lg:aspect-[16/9]"}`}>
                                {p.src ? (
                                    <Image src={p.src} alt={p.alt[lang]} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
                                ) : (
                                    // Placeholder for a real photo — replace via TEAM_PHOTOS in src/lib/consulting/config.ts
                                    <div className="flex h-full w-full flex-col items-center justify-center gap-1 border border-dashed border-line-strong bg-paper-2 text-center" data-placeholder="team-photo">
                                        <span className="gdi-label px-4 text-muted">{p.alt[lang]}</span>
                                        <span className="text-[13px] text-muted">{c.team.photoPending}</span>
                                    </div>
                                )}
                            </figure>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

/* ── 8. Paid packages ───────────────────────────────────────────────────── */
export function Packages({ c }: C) {
    const p = c.packages;
    return (
        <section id="packages" className="scroll-mt-20 border-t border-line bg-paper-2 py-16 sm:py-20 lg:py-28" aria-labelledby="packages-title">
            <div className="gdi-wrap">
                <SectionTitle id="packages-title" className="max-w-3xl">{p.title}</SectionTitle>

                <div className="mt-10 lg:mt-14">
                    <div aria-hidden className="hidden grid-cols-12 gap-6 border-b border-ink pb-3 lg:grid">
                        {p.head.map((h, i) => (
                            <span key={h} className={`gdi-label text-muted ${["col-span-3", "col-span-4", "col-span-2", "col-span-3 text-right"][i]}`}>{h}</span>
                        ))}
                    </div>
                    <ul>
                    {p.items.map((it) => (
                        <li key={it.name} className="grid gap-x-6 gap-y-2 border-b border-line py-6 first:border-t first:border-t-ink lg:grid-cols-12 lg:items-baseline lg:first:border-t-0">
                            <h3 className="font-display text-[1.5rem] leading-[1.2] text-ink lg:col-span-3">{it.name}</h3>
                            <p className="text-[1.0625rem] leading-[1.55] text-ink-2 lg:col-span-4">{it.what}</p>
                            <p className="text-[15px] text-muted lg:col-span-2"><span className="sr-only">{p.head[2]}: </span>{it.time}</p>
                            <p className="text-lg font-semibold tabular-nums text-ink lg:col-span-3 lg:text-right"><span className="sr-only">{p.head[3]}: </span>{it.price}</p>
                        </li>
                    ))}
                    </ul>
                </div>

                <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    <p className="max-w-xl text-[15px] leading-6 text-muted">{p.note}</p>
                    <WaButton label={p.cta} text={c.wa.verdict} source="packages" full className="sm:w-auto" />
                </div>
            </div>
        </section>
    );
}

/* ── 9. FAQ ─────────────────────────────────────────────────────────────── */
export function Faq({ c }: C) {
    return (
        <section id="faq" className="scroll-mt-20 bg-paper py-16 sm:py-20 lg:py-28" aria-labelledby="faq-title">
            <div className="gdi-wrap grid gap-8 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-4">
                    <SectionTitle id="faq-title" className="lg:sticky lg:top-28">{c.faq.title}</SectionTitle>
                </div>
                <div className="border-t border-ink lg:col-span-8">
                    {c.faq.items.map((qa) => (
                        <details key={qa.q} className="gdi-faq group border-b border-line">
                            <summary className="flex min-h-[64px] items-center justify-between gap-6 py-5 text-[1.125rem] font-semibold leading-[1.4] text-ink">
                                <span>{qa.q}</span>
                                <Plus size={22} className="gdi-faq-icon shrink-0 text-muted group-hover:text-ink" aria-hidden />
                            </summary>
                            <p className="max-w-2xl pb-6 pr-10 text-[1.0625rem] leading-[1.65] text-ink-2">{qa.a}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ── 10. Final screen + form ────────────────────────────────────────────── */
export function FinalCta({ c, lang }: C & { lang: Lang }) {
    return (
        <section id="final" className="gdi-dark bg-ink py-16 text-white sm:py-20 lg:py-28" aria-labelledby="final-title">
            <div className="gdi-wrap grid gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-5">
                    <h2 id="final-title" className="gdi-h2 text-white">{c.final.title}</h2>
                    <p className="mt-5 text-lg leading-[1.6] text-white/75">{c.final.sub}</p>
                    <div className="mt-8">
                        <WaButton label={c.final.cta} text={c.wa.verdict} source="final" variant="bright" full className="sm:w-auto" />
                    </div>
                    <p className="mt-8 flex items-center gap-4 text-[15px] text-white/60 lg:hidden">
                        <span className="h-px flex-1 bg-white/15" />
                        {c.final.or}
                        <span className="h-px flex-1 bg-white/15" />
                    </p>
                </div>
                <div id="form" className="scroll-mt-20 lg:col-span-6 lg:col-start-7">
                    <VerdictForm f={c.final.form} lang={lang} />
                </div>
            </div>
        </section>
    );
}
