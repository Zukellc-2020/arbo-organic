import { ImageResponse } from "next/og";
import { getColorHex, getDefaultVariant, getProductBySlug } from "@/data/products";
import { GarmentVisual, type GarmentShape } from "@/components/product/GarmentVisual";
import { LEAF_PATH, LEAF_VIEWBOX } from "@/components/brand/leafPath";

export const runtime = "nodejs";

/**
 * GET /api/product-image/<slug>?color=Black → 1200×1200 PNG of the garment in that colour,
 * with the sleeve embroidery. Used for social share cards and the Google Shopping feed
 * until real product photography replaces it.
 */
export async function GET(req: Request, { params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  const shape = product?.visual.shape;
  if (!product || !(shape === "tee" || shape === "hoodie" || shape === "longsleeve" || shape === "crew")) {
    return new Response("Not found", { status: 404 });
  }
  const color = new URL(req.url).searchParams.get("color") ?? getDefaultVariant(product).options.Color;
  const hex = getColorHex(product, color ?? undefined) ?? "#ECE4D8";
  // Loaded at request time: Next.js disallows a static react-dom/server import in the app directory.
  const { renderToStaticMarkup } = await import("react-dom/server");
  const svg = renderToStaticMarkup(<GarmentVisual shape={shape as GarmentShape} hex={hex} label={product.name} detail />)
    .replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" ')
    .replace('viewBox="0 0 200 200"', 'viewBox="-12 -12 224 224"'); // room for the sleeve close-up circle
  const leaf = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LEAF_VIEWBOX}"><path fill="#19311A" d="${LEAF_PATH}"/></svg>`;
  const uri = (s: string) => `data:image/svg+xml;base64,${Buffer.from(s).toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#EEE9E0", position: "relative" }}>
        <img src={uri(svg)} width={900} height={900} alt="" />
        <div style={{ position: "absolute", left: 48, bottom: 40, display: "flex", alignItems: "center", gap: 14, color: "#19311A", fontSize: 30, letterSpacing: 4 }}>
          <img src={uri(leaf)} width={40} height={42} alt="" />
          <span>ARBO ORGANIC</span>
        </div>
        <div style={{ position: "absolute", right: 48, bottom: 44, color: "#4A4A45", fontSize: 26, display: "flex" }}>
          {product.name} · {color}
        </div>
      </div>
    ),
    { width: 1200, height: 1200, headers: { "Cache-Control": "public, max-age=86400, immutable" } },
  );
}
