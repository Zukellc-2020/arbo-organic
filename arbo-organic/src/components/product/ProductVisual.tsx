import Image from "next/image";
import { getColorHex, getDefaultVariant, type Product } from "@/data/products";
import { getProductPhoto } from "@/data/productImages";
import { LeafMark } from "@/components/brand/Logo";
import { GarmentVisual } from "./GarmentVisual";

/**
 * On-brand label artwork, styled after the product labels on the brand sheet.
 * It stands in for photography until you have product shots — replace with
 * next/image once real photos exist (keep the same aspect ratio).
 */
const THEMES = {
  forest: { bg: "bg-forest", fg: "text-cotton", stage: "bg-cotton" },
  cotton: { bg: "bg-cotton", fg: "text-forest", stage: "bg-forest-50" },
  sand: { bg: "bg-sand", fg: "text-forest", stage: "bg-cotton" },
} as const;

const SHAPES = {
  bar: "w-[78%] aspect-[16/7] rounded-sm",
  bottle: "w-[46%] aspect-[9/16] rounded-[1.4rem] rounded-t-[0.6rem]",
  tube: "w-[70%] aspect-[16/5] rounded-md",
  stick: "w-[44%] aspect-[3/5] rounded-xl",
  tag: "w-[50%] aspect-[9/16] rounded-2xl",
  tee: "",
  hoodie: "",
  longsleeve: "",
  crew: "",
} as const;

export function ProductVisual({
  product,
  size = "md",
  accent,
  bare = false,
  color,
  side = "front",
  hoverBack = false,
}: {
  product: Product;
  size?: "sm" | "md" | "lg";
  accent?: string;
  /** Render just the object (no square backdrop). */
  bare?: boolean;
  /** Garment colour name (apparel only); defaults to the first swatch. */
  color?: string;
  /** Which packshot to show (apparel with photos). */
  side?: "front" | "back";
  /** Product cards: fade to the back view on hover. */
  hoverBack?: boolean;
}) {
  const { shape } = product.visual;
  if (shape === "tee" || shape === "hoodie" || shape === "longsleeve" || shape === "crew") {
    const name = color ?? getDefaultVariant(product).options.Color ?? Object.keys(product.swatches ?? {})[0] ?? "";
    const photo = getProductPhoto(product, name);
    if (photo) {
      const sizes = size === "sm" ? "96px" : size === "lg" ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw";
      const main = side === "back" && photo.back ? photo.back : photo.front;
      const alt = `${product.name} in ${name}, ${side === "back" && photo.back ? "back" : "front"} view`;
      return (
        <div className="relative aspect-square w-full overflow-hidden bg-white">
          <Image src={main} alt={alt} fill sizes={sizes} priority={size === "lg"} className={`object-contain p-[4%] transition-opacity duration-300 ${hoverBack && photo.back ? "group-hover:opacity-0" : ""}`} />
          {hoverBack && photo.back && (
            <Image src={photo.back} alt="" aria-hidden fill sizes={sizes} className="object-contain p-[4%] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          )}
        </div>
      );
    }
    return (
      <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden bg-[#EEE9E0]">
        <GarmentVisual shape={shape} hex={getColorHex(product, name) ?? "#ECE4D8"} label={`${product.name} in ${name}, with the Arbo Organic leaf embroidered at the bottom of the left sleeve`} detail={size === "lg"} />
      </div>
    );
  }
  const t = THEMES[product.visual.theme];
  const compact = size === "sm";
  return (
    <div className={bare ? "relative flex w-full items-end justify-center" : `relative flex aspect-square w-full items-center justify-center overflow-hidden ${t.stage}`}>
      {/* soft floor shadow */}
      {!bare && <div className="absolute bottom-[14%] h-6 w-1/2 rounded-full bg-ink/10 blur-xl" aria-hidden />}
      <div
        className={`relative flex flex-col items-center justify-center text-center shadow-[0_18px_40px_-18px_rgba(30,30,28,0.45)] ${t.bg} ${t.fg} ${SHAPES[shape]} ${bare ? "!w-full" : ""}`}
        role="img"
        aria-label={`${product.name} — ${accent ?? product.visual.subline}`}
      >
        {product.visual.shape === "tag" && <span className="absolute top-[7%] h-[5%] w-[10%] rounded-full bg-cotton" aria-hidden />}
        {product.visual.shape === "bar" && <span className="pointer-events-none absolute inset-[5%] border border-dashed border-current opacity-40" aria-hidden />}
        <LeafMark className={compact ? "h-5 w-5" : size === "lg" ? "h-12 w-12" : "h-8 w-8"} />
        {/* At thumbnail size only the mark + product name fit legibly. */}
        {!compact && (
          <>
            <span className={`mt-2 font-sans font-medium uppercase tracking-[0.14em] ${size === "lg" ? "text-base" : bare ? "text-[0.5rem] sm:text-[0.7rem]" : "text-[0.7rem]"}`}>Arbo Organic</span>
            <span className="my-1.5 h-px w-6 bg-current opacity-60" aria-hidden />
          </>
        )}
        <span className={`font-sans uppercase ${compact ? "mt-1 text-[0.45rem] tracking-[0.14em]" : size === "lg" ? "text-sm tracking-label" : "text-[0.6rem] tracking-label"}`}>
          {product.visual.label}
        </span>
        {!compact && (
          <span className={`mt-1 px-3 font-sans uppercase tracking-[0.12em] opacity-70 ${size === "lg" ? "text-[0.65rem]" : "text-[0.5rem]"}`}>
            {accent ?? product.visual.subline}
          </span>
        )}
      </div>
    </div>
  );
}
