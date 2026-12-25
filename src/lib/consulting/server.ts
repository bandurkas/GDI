import { cookies } from "next/headers";
import type { Metadata } from "next";
import type { Lang } from "./config";

export async function getLang(): Promise<Lang> {
    const v = (await cookies()).get("lang")?.value;
    return v === "id" ? "id" : "en";
}

/** Page metadata incl. Open Graph; the OG image comes from the route's opengraph-image file. */
export function pageMeta({ title, description, path, lang, noindex = false }: { title: string; description: string; path: string; lang: Lang; noindex?: boolean }): Metadata {
    return {
        title,
        description,
        alternates: { canonical: path },
        robots: noindex ? { index: false, follow: false } : undefined,
        openGraph: { title, description, url: path, siteName: "GDI", type: "website", locale: lang === "id" ? "id_ID" : "en_US" },
        twitter: { card: "summary_large_image", title, description },
    };
}
