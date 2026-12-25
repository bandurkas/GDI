import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@/lib/prisma", () => ({ prisma: { serviceLead: { create: vi.fn() } } }));
import { prisma } from "@/lib/prisma";
import type { Mock } from "vitest";
const create = prisma.serviceLead.create as unknown as Mock;
import { POST } from "./route";

const post = (body: unknown) => POST(new Request("http://localhost/api/leads/services", { method: "POST", body: JSON.stringify(body) }));
const ok = { kind: "free-verdict", name: "Budi", phone: "+6281234567890", message: "Vendor quoted Rp 350.000.000 for a warehouse app", consent: true, lang: "id" };

describe("POST /api/leads/services — free verdict", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        create.mockResolvedValue({ id: "lead1" });
    });

    it("saves a valid request as interest free-verdict", async () => {
        const res = await post({ ...ok, link: "https://drive.google.com/x", pageUrl: "http://localhost/second-opinion?utm_source=fb", utm_source: "fb" });
        expect(res.status).toBe(200);
        const data = create.mock.calls[0][0].data;
        expect(data).toMatchObject({ name: "Budi", phone: "+6281234567890", interest: "free-verdict", company: "", email: "", utmSource: "fb" });
        expect(data.message).toContain("Link: https://drive.google.com/x");
        expect(data.message).toContain("consent");
    });

    it.each([
        ["missing task", { ...ok, message: "" }],
        ["bad phone", { ...ok, phone: "0812" }],
        ["no consent", { ...ok, consent: false }],
        ["bad link", { ...ok, link: "drive" }],
    ])("rejects %s", async (_n, body) => {
        const res = await post(body);
        expect(res.status).toBe(400);
        expect(create).not.toHaveBeenCalled();
    });

    it("silently accepts the honeypot without saving", async () => {
        const res = await post({ ...ok, website: "spam" });
        expect(res.status).toBe(200);
        expect(create).not.toHaveBeenCalled();
    });
});
