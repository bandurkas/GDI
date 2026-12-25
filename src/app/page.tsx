import type { Metadata } from "next";
import { Landing } from "@/components/consulting/Landing";
import { getContent } from "@/lib/consulting/content";
import { getLang, pageMeta } from "@/lib/consulting/server";

export async function generateMetadata(): Promise<Metadata> {
    const lang = await getLang();
    const c = getContent(lang);
    return pageMeta({ title: c.meta.home, description: c.heroB.sub, path: "/", lang });
}

export default async function HomePage() {
    return <Landing lang={await getLang()} variant="B" />;
}
