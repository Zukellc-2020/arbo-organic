import { LEAF_PATH } from "@/components/brand/leafPath";

/**
 * Flat-lay garment artwork in the real garment colour, with the Arbo Organic
 * leaf mark embroidered at the bottom of the LEFT sleeve (wearer's left, which
 * appears on the right in a front view). Stands in for photography; swap for
 * real flat-lays/on-model shots when you have them.
 */

function isLight(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 150;
}

export const threadFor = (hex: string) => (isLight(hex) ? "#19311A" : "#ECE4D8");

const TEE =
  "M62 34 L86 24 Q100 36 114 24 L138 34 L176 62 L160 86 L143 76 L143 178 L57 178 L57 76 L40 86 L24 62 Z";
const LONGSLEEVE =
  "M62 34 L86 24 Q100 36 114 24 L138 34 L160 70 L180 160 L162 165 L143 92 L143 178 L57 178 L57 92 L38 165 L20 160 L40 70 Z";
const CREW =
  "M64 40 L86 32 Q100 42 114 32 L136 40 L166 66 L184 156 L163 161 L146 96 L146 182 L54 182 L54 96 L37 161 L16 156 L34 66 Z";
const HOODIE =
  "M64 44 L84 36 L116 36 L136 44 L166 66 L184 156 L163 161 L146 96 L146 182 L54 182 L54 96 L37 161 L16 156 L34 66 Z";

/** Leaf mark (284x297 units) centred at (x, y), `w` units wide. */
function Leaf({ x, y, w, fill, rotate = 0 }: { x: number; y: number; w: number; fill: string; rotate?: number }) {
  const s = w / 284;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s}) translate(-142 -148.5)`} fill={fill}>
      <path d={LEAF_PATH} />
    </g>
  );
}

export type GarmentShape = "tee" | "hoodie" | "longsleeve" | "crew";

export function GarmentVisual({ shape, hex, label, detail = false }: { shape: GarmentShape; hex: string; label: string; detail?: boolean }) {
  const thread = threadFor(hex);
  const seam = isLight(hex) ? "rgba(0,0,0,0.14)" : "rgba(255,255,255,0.14)";
  // Left-sleeve embroidery position, just above the sleeve hem / cuff.
  // Tees: just above the short-sleeve hem. Long sleeves, crews, hoodies: just above the left cuff.
  const mark = shape === "tee" ? { x: 161, y: 70, w: 9, rotate: 0 } : shape === "longsleeve" ? { x: 166, y: 147, w: 9, rotate: 0 } : { x: 170, y: 141, w: 10, rotate: 0 };

  return (
    <svg viewBox="0 0 200 200" className="h-[82%] w-[82%] overflow-visible drop-shadow-[0_14px_22px_rgba(30,30,28,0.22)]" role="img" aria-label={label}>
      {shape === "longsleeve" ? (
        <>
          <path d={LONGSLEEVE} fill={hex} stroke="rgba(0,0,0,0.12)" strokeWidth="0.8" strokeLinejoin="round" />
          <path d="M86 24 Q100 40 114 24" fill="none" stroke={seam} strokeWidth="3" />
          <path d="M57 92 L62 34 M143 92 L138 34" fill="none" stroke={seam} strokeWidth="0.8" />
          <path d="M22 154 L39 159 M161 159 L178 154 M57 172 H143" stroke={seam} strokeWidth="1.4" />
        </>
      ) : shape === "crew" ? (
        <>
          <path d={CREW} fill={hex} stroke="rgba(0,0,0,0.12)" strokeWidth="0.8" strokeLinejoin="round" />
          <path d="M86 32 Q100 48 114 32" fill="none" stroke={seam} strokeWidth="3.5" />
          <path d="M54 172 H146 M18 150 L38 154 M162 154 L182 150" stroke={seam} strokeWidth="1.6" />
        </>
      ) : shape === "tee" ? (
        <>
          <path d={TEE} fill={hex} stroke="rgba(0,0,0,0.12)" strokeWidth="0.8" strokeLinejoin="round" />
          <path d="M86 24 Q100 40 114 24" fill="none" stroke={seam} strokeWidth="3" />
          <path d="M57 76 L62 34 M143 76 L138 34" fill="none" stroke={seam} strokeWidth="0.8" />
          {/* sleeve hems + body hem */}
          <path d="M43 80 L27 64 M157 80 L173 64 M57 172 H143" stroke={seam} strokeWidth="0.8" />
        </>
      ) : (
        <>
          <path d="M78 46 Q76 12 100 10 Q124 12 122 46 Z" fill={hex} stroke="rgba(0,0,0,0.12)" strokeWidth="0.8" />
          <path d={HOODIE} fill={hex} stroke="rgba(0,0,0,0.12)" strokeWidth="0.8" strokeLinejoin="round" />
          <path d="M82 38 Q100 62 118 38" fill="none" stroke={seam} strokeWidth="3" />
          <path d="M94 50 V74 M106 50 V74" stroke={thread} strokeOpacity="0.45" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M72 140 H128 L136 170 H64 Z" fill="none" stroke={seam} strokeWidth="1" />
          {/* ribbed hem + cuffs */}
          <path d="M54 172 H146 M18 150 L38 154 M162 154 L182 150" stroke={seam} strokeWidth="1.6" />
        </>
      )}

      <Leaf {...mark} fill={thread} />

      {detail && (() => {
        // Close-up of the sleeve embroidery for the product page, placed clear of the garment.
        const d = shape === "tee" ? { cx: 176, cy: 140, ly: 172 } : { cx: 182, cy: 34, ly: 7 };
        return (
          <g>
            <line x1={mark.x} y1={mark.y} x2={d.cx} y2={shape === "tee" ? d.cy - 21 : d.cy + 21} stroke="rgba(30,30,28,0.35)" strokeWidth="0.5" />
            <circle cx={d.cx} cy={d.cy} r="21" fill={hex} stroke="#F8F5EF" strokeWidth="2" />
            <Leaf x={d.cx} y={d.cy} w={22} fill={thread} />
            <text x={d.cx} y={d.ly} textAnchor="middle" fontFamily="Jost, sans-serif" fontSize="5.5" letterSpacing="0.8" fill="#4A4A45">LEFT SLEEVE</text>
          </g>
        );
      })()}
    </svg>
  );
}
