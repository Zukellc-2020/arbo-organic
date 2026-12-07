import jpeg from "jpeg-js";
import { LABEL_BOXES, inpaint } from "@/lib/delabel";

export const runtime = "nodejs";

const CDN = "https://cdn.shopify.com/s/files/1/1018/2567/5647/files/";

/**
 * GET /api/photo/PFM0_SATU001_C054.jpg → the supplier packshot with its neck labels removed.
 * Only files listed in LABEL_BOXES are served (this is not an open image proxy).
 * The result is cached by Vercel's CDN for a year, so each photo is processed once.
 */
export async function GET(_req: Request, { params }: { params: { file: string } }) {
  const name = params.file.replace(/\.jpg$/i, "");
  const box = LABEL_BOXES[name];
  if (!box) return new Response("Not found", { status: 404 });

  const res = await fetch(`${CDN}${name}.jpg`, { cache: "no-store" });
  if (!res.ok) return new Response("Upstream image unavailable", { status: 502 });

  const img = jpeg.decode(Buffer.from(await res.arrayBuffer()), { useTArray: true, maxMemoryUsageInMB: 1024 });
  inpaint(img, box);
  const out = jpeg.encode({ data: img.data, width: img.width, height: img.height }, 90);

  return new Response(new Uint8Array(out.data), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
    },
  });
}
