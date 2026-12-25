import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { getContent } from "@/lib/consulting/content";
import { getLang, pageMeta } from "@/lib/consulting/server";
import { WaButton } from "@/components/consulting/WaButton";

export async function generateMetadata(): Promise<Metadata> {
    const lang = await getLang();
    const c = getContent(lang);
    return pageMeta({ title: c.meta.thanks, description: c.thanks.sub, path: "/thank-you", lang, noindex: true });
}

/** Shown after the free-verdict form is saved (the "Lead" event fires on submit). */
export default async function ThankYouPage() {
    const c = getContent(await getLang());
    const t = c.thanks;
    return (
        <div className="bg-paper text-ink [color-scheme:light]">
            <section className="gdi-wrap flex min-h-[calc(100svh-4rem)] flex-col justify-center py-16 sm:min-h-[70vh] sm:items-center sm:text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-go-tint text-go">
                    <Check size={28} strokeWidth={2.5} aria-hidden />
                </span>
                <h1 className="gdi-display mt-7 text-[2.5rem] sm:text-[3.5rem] lg:text-[4rem]">{t.title}</h1>
                <p className="mt-5 max-w-[34rem] text-lg leading-[1.6] text-ink-2">{t.sub}</p>
                <div className="mt-9 w-full sm:w-auto">
                    <WaButton label={t.cta} text={c.wa.verdict} source="thank-you" full className="sm:w-auto sm:min-w-[20rem]" />
                </div>
                <Link href="/" className="mt-5 inline-flex min-h-11 items-center text-[15px] font-medium text-ink-2 hover:text-ink">
                    <span className="gdi-link">{t.back}</span>
                </Link>
            </section>
        </div>
    );
}
