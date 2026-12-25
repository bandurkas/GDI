import { ogImage, OG_SIZE } from "@/lib/consulting/og";

export const alt = "12 costly AI mistakes companies make — and what to do instead";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
    return ogImage(alt);
}
