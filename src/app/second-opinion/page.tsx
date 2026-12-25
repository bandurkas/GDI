import type { Metadata } from "next";
import { Landing } from "@/components/consulting/Landing";
import { getContent } from "@/lib/consulting/content";
import { getLang, pageMeta } from "@/lib/consulting/server";

// Ad landing (Meta): the headline repeats the ad promise. Link ads with ?lang=id for Bahasa Indonesia.
export async function generateMetadata(): Promise<Metadata> {
    const lang = await getLang();
    const c = getContent(lang);
    return pageMeta({ title: c.meta.secondOpinion, description: c.heroA.sub, path: "/second-opinion", lang });
}

export default async function SecondOpinionPage() {
    return <Landing lang={await getLang()} variant="A" />;
}
