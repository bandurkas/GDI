import { describe, it, expect } from "vitest";
import { normalizeWhatsApp } from "./phone";
import { waLink } from "./config";
import { consultingContent } from "./content";

describe("normalizeWhatsApp", () => {
    it.each([
        ["812 3456 7890", "+6281234567890"],
        ["081234567890", "+6281234567890"],
        ["6281234567890", "+6281234567890"],
        ["+62 812-3456-7890", "+6281234567890"],
        ["+65 9123 4567", "+6591234567"],
    ])("%s → %s", (raw, out) => expect(normalizeWhatsApp(raw)).toBe(out));

    it.each(["", "123", "02112345678", "+1 23", "8123"])("rejects %s", (raw) => expect(normalizeWhatsApp(raw)).toBeNull());
});

describe("waLink", () => {
    it("encodes the pre-filled text", () => {
        expect(waLink("Halo GDI, saya mau second opinion gratis untuk: ")).toBe(
            "https://wa.me/6281219010408?text=Halo%20GDI%2C%20saya%20mau%20second%20opinion%20gratis%20untuk%3A%20",
        );
        expect(waLink()).toBe("https://wa.me/6281219010408");
    });
});

describe("consulting content EN/ID parity", () => {
    const shape = (o: unknown): unknown =>
        Array.isArray(o) ? o.map(shape) : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, shape(v)])) : typeof o;
    it("both languages have the same keys and list lengths", () => {
        expect(shape(consultingContent.id)).toEqual(shape(consultingContent.en));
    });
    it("no empty strings", () => {
        const walk = (o: unknown, path: string): void => {
            if (typeof o === "string") expect(o.trim(), path).not.toBe("");
            else if (o && typeof o === "object") Object.entries(o).forEach(([k, v]) => walk(v, `${path}.${k}`));
        };
        walk(consultingContent, "content");
    });
});
