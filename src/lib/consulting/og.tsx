import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

/** Typographic share card (paper, ink headline, brand mark). EN, because crawlers have no language cookie. */
export async function ogImage(title: string, kicker = "GDI — independent AI & IT advice") {
    const mark = await readFile(join(process.cwd(), "public/brand/gdi-avatar-400.jpg"));
    const src = `data:image/jpeg;base64,${mark.toString("base64")}`;
    return new ImageResponse(
        (
            <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f5f2ec", padding: "72px 80px", color: "#141826" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} width={84} height={84} style={{ borderRadius: 42, border: "1px solid #e0dbd0" }} alt="" />
                    <div style={{ fontSize: 28, color: "#3b3f46" }}>{kicker}</div>
                </div>
                <div style={{ fontSize: 72, lineHeight: 1.06, letterSpacing: -2, fontWeight: 600, maxWidth: 1000 }}>{title}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#3b3f46" }}>
                    <div style={{ display: "flex", background: "#1c55d6", color: "#fff", padding: "14px 26px", borderRadius: 12, fontWeight: 600 }}>WhatsApp +62 812 1901 0408</div>
                    <div>gdiconsult.online</div>
                </div>
            </div>
        ),
        OG_SIZE,
    );
}
