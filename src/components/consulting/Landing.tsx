import { getContent } from "@/lib/consulting/content";
import type { Lang } from "@/lib/consulting/config";
import { Hero } from "./Hero";
import { Pains, HowItWorks, SampleVerdict, Stories, Compare, Team, Packages, Faq, FinalCta } from "./Sections";
import { StickyCta } from "./StickyCta";

/** Home (variant B) and /second-opinion (variant A): same blocks 2–10, different first screen. */
export function Landing({ lang, variant }: { lang: Lang; variant: "A" | "B" }) {
    const c = getContent(lang);
    const cta = variant === "A" ? c.heroA.cta : c.heroB.cta;
    return (
        <div className="bg-paper text-ink [color-scheme:light]">
            <Hero c={c} variant={variant} />
            <Pains c={c} />
            <HowItWorks c={c} />
            <SampleVerdict c={c} />
            <Stories c={c} />
            <Compare c={c} />
            <Team c={c} lang={lang} />
            <Packages c={c} />
            <Faq c={c} />
            <FinalCta c={c} lang={lang} />
            <StickyCta label={cta} text={c.wa.verdict} />
        </div>
    );
}
