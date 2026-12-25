import { ArrowDown, Check } from "lucide-react";
import type { ConsultingContent } from "@/lib/consulting/content";
import { WaButton } from "./WaButton";
import { VerdictSheet } from "./VerdictSheet";

/**
 * First screen. The headline is the LCP element (text, no image to wait for); one blue action, one quiet alternative.
 * Desktop adds the one-page verdict sheet (pure HTML) — the thing the visitor gets.
 * Variant A = ad landing (/second-opinion), variant B = home.
 */
export function Hero({ c, variant }: { c: ConsultingContent; variant: "A" | "B" }) {
    const isA = variant === "A";
    const h = isA ? c.heroA : c.heroB;
    // Long headlines (the ID home one is ~80 chars) step down one size so the CTA stays on the first screen.
    const long = h.title.length > 64;

    return (
        <section className="overflow-x-clip bg-paper pt-8 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-28" aria-labelledby="hero-title">
            <div className="gdi-wrap lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
                <div className="lg:col-span-7">
                    <h1 id="hero-title" className={`gdi-display text-ink ${long ? "text-[2.25rem] sm:text-[3.25rem] lg:text-[3.5rem] xl:text-[3.875rem]" : "text-[2.5rem] sm:text-[3.5rem] lg:text-[4.25rem] xl:text-[4.75rem]"}`}>
                        {h.title}
                    </h1>

                    <p className="mt-6 max-w-[36rem] text-[1.0625rem] leading-[1.6] text-ink-2 sm:mt-8 sm:text-lg lg:text-xl lg:leading-[1.55]">
                        {h.sub}
                    </p>

                    <div data-hero-cta className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 lg:mt-10">
                        <WaButton label={h.cta} text={c.wa.verdict} source="hero" full className="sm:w-auto" />
                        {isA ? (
                            <a href="#form" className="inline-flex min-h-11 items-center justify-center gap-2 px-2 text-[15px] font-medium text-ink-2 hover:text-ink">
                                <span className="gdi-link">{c.heroA.formLink}</span>
                                <ArrowDown size={16} aria-hidden />
                            </a>
                        ) : (
                            <a href="#packages" className="gdi-btn gdi-btn-ghost w-full sm:w-auto">
                                {c.heroB.secondary}
                            </a>
                        )}
                    </div>

                    {isA ? (
                        <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[15px] font-medium text-ink-2 sm:justify-start">
                            {c.heroA.trust.map((t) => (
                                <li key={t} className="flex items-center gap-1.5">
                                    <Check size={16} strokeWidth={2.5} className="shrink-0 text-go" aria-hidden />
                                    {t}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="mt-6 flex max-w-[34rem] gap-2.5 text-[15px] leading-6 text-ink-2">
                            <Check size={18} strokeWidth={2.5} className="mt-[3px] shrink-0 text-go" aria-hidden />
                            <span>{c.heroB.note}</span>
                        </p>
                    )}
                </div>

                <div className="hidden lg:col-span-5 lg:block">
                    <div className="ml-auto max-w-[26rem] rotate-[1.2deg]">
                        <VerdictSheet sheet={c.sample.sheet} size="sm" />
                    </div>
                </div>
            </div>
        </section>
    );
}
