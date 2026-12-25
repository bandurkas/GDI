import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getContent } from "@/lib/consulting/content";
import { getLang, pageMeta } from "@/lib/consulting/server";
import { WaButton } from "@/components/consulting/WaButton";
import { StickyCta } from "@/components/consulting/StickyCta";

export async function generateMetadata(): Promise<Metadata> {
    const lang = await getLang();
    const c = getContent(lang);
    return pageMeta({ title: c.meta.checklist, description: c.checklist.sub, path: "/checklist", lang });
}

const BARS = [78, 64, 86, 58, 72, 90, 66, 80, 60, 84, 70, 62];

/** Lead magnet landing: one promise, one WhatsApp button. The PDF itself is sent by the team in WhatsApp. */
export default async function ChecklistPage() {
    const c = getContent(await getLang());
    const k = c.checklist;
    return (
        <div className="bg-paper text-ink [color-scheme:light]">
            <section className="overflow-x-clip pt-8 pb-16 sm:pt-14 lg:pt-24 lg:pb-28" aria-labelledby="cl-title">
                <div className="gdi-wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-7">
                        <h1 id="cl-title" className="gdi-display text-[2.375rem] sm:text-[3.25rem] lg:text-[4rem] xl:text-[4.5rem]">{k.title}</h1>
                        <p className="mt-6 max-w-[36rem] text-[1.0625rem] leading-[1.6] text-ink-2 sm:text-lg lg:mt-8 lg:text-xl lg:leading-[1.55]">{k.sub}</p>
                        <div data-hero-cta className="mt-8 lg:mt-10">
                            <WaButton label={k.cta} text={c.wa.checklist} source="checklist" full className="sm:w-auto" />
                        </div>
                        <p className="mt-4 text-[15px] text-muted">{k.note}</p>
                    </div>

                    <div className="lg:col-span-5">
                        <div className="relative mx-auto max-w-[24rem] lg:max-w-none" role="img" aria-label={`${k.docTitle} — ${k.docTag}`}>
                            <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rotate-[2deg] rounded-[6px] border border-line bg-sheet/70" />
                            <div className="relative rounded-[6px] border border-line bg-sheet p-6 shadow-[0_30px_60px_-30px_rgb(20_24_38/0.35)] sm:p-8">
                                <div className="flex items-start justify-between gap-4">
                                    <div className="font-display text-[1.375rem] font-semibold leading-none">GDI</div>
                                    <span className="rounded-full border border-dashed border-line-strong px-2.5 py-1 text-[12px] font-semibold uppercase tracking-[0.06em] text-muted">{k.docTag}</span>
                                </div>
                                <div className="mt-5 font-display text-[1.5rem] leading-tight">{k.docTitle}</div>
                                <div className="mt-5 border-t border-ink/80" />
                                <ol className="mt-5 grid grid-cols-1 gap-y-3.5">
                                    {BARS.map((w, i) => (
                                        <li key={i} className="grid grid-cols-[1.75rem_1fr] items-center gap-2">
                                            <span className="font-display text-[15px] tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
                                            <span className="gdi-redact" style={{ width: `${w}%` }} />
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-t border-line bg-paper-2 py-12 sm:py-14">
                <div className="gdi-wrap flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-display text-[1.5rem] leading-tight text-ink sm:text-[1.75rem]">{k.alt}</p>
                    <Link href="/second-opinion" className="gdi-btn gdi-btn-ghost w-full sm:w-auto">
                        {k.altCta}
                        <ArrowRight size={18} aria-hidden />
                    </Link>
                </div>
            </section>

            <StickyCta label={k.cta} text={c.wa.checklist} />
        </div>
    );
}
