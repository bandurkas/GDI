import { ogImage, OG_SIZE } from "@/lib/consulting/og";

export const alt = "Before you build, buy or automate — get a second opinion.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
    return ogImage(alt);
}
