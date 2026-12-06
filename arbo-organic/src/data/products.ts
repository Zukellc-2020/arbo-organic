/**
 * Mock catalog for Arbo Organic — mirrors the six products on the brand sheet.
 *
 * ⚠️ Before launch: replace prices, ingredient decks and organic percentages
 * with your manufacturer's real spec sheets. Organic claims are regulated
 * (USDA NOP for "organic" / "made with organic"; GOTS for organic textiles),
 * so every number here must match paperwork you can produce.
 *
 * All prices are in cents (USD) to avoid floating-point rounding errors.
 */

export type Category = "tees" | "long-sleeves" | "sweatshirts" | "hoodies" | "accessories" | "body-care" | "lip-care";

export interface Variant {
  id: string;
  sku: string;
  /** e.g. { Scent: "Lavender & Oat", Size: "8 fl oz" } — keys must match product.optionNames */
  options: Record<string, string>;
  price: number;
  compareAtPrice?: number;
  inStock: boolean;
}

export interface Ingredient {
  name: string;
  inci?: string;
  organic: boolean;
  purpose: string;
  origin?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: Category;
  /** "coming-soon" products are listed but can't be added to the cart or checked out. */
  status?: "active" | "coming-soon";
  concerns: string[];
  optionNames: string[];
  variants: Variant[];
  /** Third-party certifications of the fabric/garment, as listed by the supplier. Text only: no certifier logos without a licence. */
  certifications?: string[];
  /** One line on how it fits, shown beside the size picker. */
  fit?: string;
  /** Colour name -> hex, for swatches and garment artwork. */
  swatches?: Record<string, string>;
  /** Units on hand per colour (apparel). Checkout refuses more than this. */
  inventory?: Record<string, number>;
  /** Share of ingredients/fibre (by weight) that is organic. null = not yet confirmed, so we don't show a number. */
  organicPercent: number | null;
  ingredients: Ingredient[];
  highlights: string[];
  usage: string[];
  care: string[];
  netContents: string;
  featured: boolean;
  /** Drives the on-brand label artwork used in place of photography. */
  visual: {
    theme: "forest" | "cotton" | "sand";
    shape: "bar" | "bottle" | "tube" | "stick" | "tag" | "tee" | "hoodie" | "longsleeve" | "crew";
    label: string;
    subline: string;
  };
}

export const CATEGORY_LABELS: Record<Category, string> = {
  tees: "T-Shirts",
  "long-sleeves": "Long Sleeves",
  sweatshirts: "Sweatshirts",
  hoodies: "Hoodies",
  accessories: "Socks",
  "body-care": "Body Care",
  "lip-care": "Lip Care",
};

export const APPAREL_CATEGORIES: Category[] = ["tees", "long-sleeves", "sweatshirts", "hoodies", "accessories"];
export const isApparel = (p: Product) => APPAREL_CATEGORIES.includes(p.category);

// ---------------------------------------------------------------------------
// POLICY: 100% organic cotton only. No polyester or other synthetic blends on the site.
// IN STOCK — organic cotton apparel with the Arbo Organic leaf mark embroidered at the bottom of the left sleeve.
// Quantities come from the production cost sheet (Boden-embroidered pieces are sold and excluded).
// Retail prices are set from cost per piece (~2.3–2.6x). Unit costs are deliberately NOT stored
// here, because this file ships to the browser.
// TODO: replace the placeholder size list + per-colour totals with your real size breakdown.
// ---------------------------------------------------------------------------

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

function apparelVariants(code: string, colors: string[], price: number, sizes: string[] = SIZES): Variant[] {
  return colors.flatMap((color, ci) =>
    sizes.map((size) => ({
      id: `${code}_${ci}_${size.toLowerCase()}`,
      sku: `AO-${code.toUpperCase()}-${color.replace(/\s+/g, "").toUpperCase()}-${size}`,
      options: { Color: color, Size: size },
      price,
      inStock: true,
    })),
  );
}

const TEE_CARE = ["Machine wash cold with like colours, inside out.", "Tumble dry low or line dry.", "Do not bleach.", "Cool iron if needed. Don't iron over the embroidery."];
const HOODIE_CARE = ["Machine wash cold, inside out, with like colours.", "Line dry or tumble dry low to keep its shape.", "Do not bleach.", "Don't iron over the embroidery."];

const apparel: Product[] = [
  {
    id: "prod_everyday_tee",
    slug: "organic-cotton-everyday-tee",
    name: "The Everyday Tee",
    tagline: "Mid-weight organic cotton tee with our leaf embroidered on the sleeve.",
    description:
      "A 180 GSM organic cotton tee with a soft hand and a classic unisex fit. It's the one you'll reach for every day. Finished with our leaf mark embroidered at the bottom of the left sleeve. Limited stock: 20 per colour.",
    category: "tees",
    concerns: ["Everyday", "Unisex fit", "Embroidered"],
    optionNames: ["Color", "Size"],
    swatches: { Black: "#1E1E1C", "Blue Soul": "#3E6A9E", "French Navy": "#232B45", "Natural Raw": "#EFE8DA", "Red Brown": "#7A3D2C" },
    inventory: { Black: 20, "Blue Soul": 20, "French Navy": 20, "Natural Raw": 20, "Red Brown": 20 },
    variants: apparelVariants("tee180", ["Natural Raw", "Black", "French Navy", "Blue Soul", "Red Brown"], 4800),
    organicPercent: 100, // Supplier spec (Creator 2.0 SATU001): 100% organic ring-spun combed cotton, 180 GSM
    ingredients: [
      { name: "Organic ring-spun combed cotton (100%)", organic: true, purpose: "180 GSM single jersey, fabric-washed for softness and low shrinkage" },
      { name: "Embroidery thread", organic: false, purpose: "Arbo Organic leaf mark, stitched at the bottom of the left sleeve" },
    ],
    highlights: ["Organic cotton, 180 GSM", "Leaf mark embroidered on the left sleeve: won't crack or peel", "Limited stock: 20 per colour"],
    usage: ["Unisex medium fit, side-seamed so it hangs straight.", "Women usually take one size down from their usual unisex size.", "Between sizes? Size up for a relaxed fit.", "Fabric-washed for low shrinkage. Wash cold to keep it that way."],
    care: TEE_CARE,
    certifications: ["GOTS-certified organic cotton", "OEKO-TEX certified", "PETA-Approved Vegan", "Made by a Fair Wear Foundation member"],
    fit: "Unisex medium fit. True to size.",
    netContents: "180 GSM · Unisex",
    featured: true,
    visual: { theme: "cotton", shape: "tee", label: "Everyday Tee", subline: "Organic cotton · 180 GSM" },
  },
  {
    id: "prod_heavyweight_tee",
    slug: "heavyweight-organic-cotton-tee",
    name: "The Heavyweight Tee",
    tagline: "240 GSM organic cotton with structure that holds its shape.",
    description:
      "Thick, substantial 240 GSM organic cotton that drapes with structure and gets better with every wash. A relaxed fit with our leaf mark embroidered at the bottom of the left sleeve. Limited stock: 20 per colour.",
    category: "tees",
    concerns: ["Heavyweight", "Unisex fit", "Embroidered"],
    optionNames: ["Color", "Size"],
    swatches: { Black: "#1E1E1C", "Desert Dust": "#CDBA9C", "Faded Olive": "#7B7A5B", "Glazed Green": "#9FB39C", "Kaffa Coffee": "#5B4434" },
    inventory: { Black: 20, "Desert Dust": 20, "Faded Olive": 20, "Glazed Green": 20, "Kaffa Coffee": 20 },
    variants: apparelVariants("tee240", ["Desert Dust", "Black", "Faded Olive", "Glazed Green", "Kaffa Coffee"], 5800),
    organicPercent: 100, // Supplier spec (Freestyler SATU018): 100% organic open-end cotton, 240 GSM
    ingredients: [
      { name: "Organic open-end cotton (100%)", organic: true, purpose: "240 GSM heavyweight jersey, fabric-washed with a dry hand-feel" },
      { name: "Embroidery thread", organic: false, purpose: "Arbo Organic leaf mark, stitched at the bottom of the left sleeve" },
    ],
    highlights: ["Heavyweight 240 GSM organic cotton", "Leaf mark embroidered on the left sleeve", "Limited stock: 20 per colour"],
    usage: ["Relaxed unisex fit, side-seamed.", "Take your usual size for a relaxed look, or one down for a closer fit."],
    care: TEE_CARE,
    certifications: ["GOTS-certified organic cotton", "OEKO-TEX certified", "PETA-Approved Vegan", "Made by a Fair Wear Foundation member"],
    fit: "Relaxed unisex fit. Size down for a closer fit.",
    netContents: "240 GSM · Unisex",
    featured: true,
    visual: { theme: "cotton", shape: "tee", label: "Heavyweight Tee", subline: "Organic cotton · 240 GSM" },
  },
  {
    id: "prod_boxy_hoodie",
    slug: "boxy-organic-cotton-hoodie",
    name: "The Boxy Hoodie",
    tagline: "Heavyweight 400 GSM French terry with a dry, crisp hand-feel.",
    description:
      "A heavyweight, oversized unisex hoodie in 400 GSM organic French terry with a dry hand-feel, so it feels crisp and structured instead of fuzzy. Double-lined hood, kangaroo pocket and elastane-free rib cuffs. Our leaf mark is embroidered just above the left cuff. Limited stock: 25 per colour.",
    category: "hoodies",
    concerns: ["Oversized fit", "Heavyweight", "Unisex fit", "Embroidered"],
    optionNames: ["Color", "Size"],
    swatches: { "Desert Dust": "#CDBA9C", Misty: "#C5CCCF" },
    inventory: { "Desert Dust": 25, Misty: 25 },
    variants: apparelVariants("hood_bx", ["Desert Dust", "Misty"], 12500),
    organicPercent: 100, // Supplier spec (Organic Blank, Cooper Dry SASU028): 100% organic cotton, 400 GSM French terry
    ingredients: [
      { name: "Organic ring-spun combed cotton (100%)", organic: true, purpose: "400 GSM French terry, pre-shrunk, with a dry hand-feel finish" },
      { name: "Embroidery thread", organic: false, purpose: "Arbo Organic leaf mark, stitched at the bottom of the left sleeve" },
    ],
    highlights: ["400 GSM, 100% organic cotton: no polyester, no elastane", "Pre-shrunk, dry hand-feel finish", "Limited stock: 25 per colour"],
    usage: ["Oversized, boxy unisex fit. Take your usual size for the intended roomy look.", "Size down one for a closer fit."],
    care: HOODIE_CARE,
    certifications: ["GOTS-certified organic cotton", "OEKO-TEX certified", "PETA-Approved Vegan", "Made by a Fair Wear Foundation member"],
    fit: "Oversized, boxy fit. Size down for a closer fit.",
    netContents: "400 GSM · Oversized · Unisex",
    featured: true,
    visual: { theme: "cotton", shape: "hoodie", label: "Boxy Hoodie", subline: "Organic cotton" },
  },
];

// ---------------------------------------------------------------------------
// COMING SOON APPAREL: the 100% organic products in the launch inventory plan (not yet ordered).
// Fabric, weight, fit and certifications are from Organic Blank's spec for each blank (Dec 2026).
// Certifications are listed only where the supplier lists them (the Classic Hoodie lists none).
// Prices match the inventory plan's retail column.
// ---------------------------------------------------------------------------
const plannedApparel: Product[] = [
  {
    id: "prod_lightweight_tee",
    slug: "lightweight-organic-cotton-tee",
    name: "The Lightweight Tee",
    tagline: "A light, breezy 155 GSM organic cotton tee for warm days and layering.",
    description: "A lightweight 155 GSM tee in fine-gauge organic cotton, fabric-washed so it's soft from the first wear. A unisex medium fit, side-seamed so it hangs straight, with our leaf mark embroidered at the bottom of the left sleeve.",
    category: "tees",
    concerns: ["Everyday", "Unisex fit", "Embroidered"],
    optionNames: ["Color", "Size"],
    swatches: {"Black": "#1E1E1C", "White": "#F6F5F1", "Natural Raw": "#EFE8DA"},
    variants: apparelVariants("tee155", ["Black", "White", "Natural Raw"], 4800),
    organicPercent: 100,
    ingredients: [
      { name: "Organic ring-spun combed cotton (100%)", organic: true, purpose: "155 GSM fine single jersey, fabric-washed" },
      { name: "Embroidery thread", organic: false, purpose: "Arbo Organic leaf mark, stitched at the bottom of the left sleeve" },
    ],
    highlights: ["100% organic cotton: no polyester, no elastane", "Leaf mark embroidered at the bottom of the left sleeve", "Coming soon: join the list for first access"],
    usage: ["Unisex medium fit, side-seamed.", "Between sizes? Size up for a relaxed fit."],
    care: TEE_CARE,
    certifications: ["GOTS-certified organic cotton", "OEKO-TEX certified", "PETA-Approved Vegan", "Made by a Fair Wear Foundation member"],
    fit: "Unisex medium fit. True to size.",
    netContents: "155 GSM fine single jersey \u00b7 Unisex",
    featured: false,
    visual: { theme: "cotton", shape: "tee", label: "Lightweight Tee", subline: "Organic cotton" },
  },
  {
    id: "prod_oversized_boxy_tee",
    slug: "oversized-boxy-heavyweight-tee",
    name: "The Oversized Boxy Tee",
    tagline: "A dense 280 GSM tee with a wide, boxy cut.",
    description: "Our heaviest tee: 280 GSM organic cotton, panel-washed and pre-shrunk, cut oversized and boxy with dropped shoulders. Finished with our leaf mark embroidered at the bottom of the left sleeve.",
    category: "tees",
    concerns: ["Heavyweight", "Oversized fit", "Unisex fit", "Embroidered"],
    optionNames: ["Color", "Size"],
    swatches: {"Black": "#1E1E1C", "Cream": "#EDE3CF", "Mocha": "#8B6B55"},
    variants: apparelVariants("tee280", ["Black", "Cream", "Mocha"], 7800),
    organicPercent: 100,
    ingredients: [
      { name: "Organic ring-spun combed cotton (100%)", organic: true, purpose: "280 GSM heavyweight single jersey, panel-washed and pre-shrunk" },
      { name: "Embroidery thread", organic: false, purpose: "Arbo Organic leaf mark, stitched at the bottom of the left sleeve" },
    ],
    highlights: ["100% organic cotton: no polyester, no elastane", "Leaf mark embroidered at the bottom of the left sleeve", "Coming soon: join the list for first access"],
    usage: ["Oversized, boxy unisex fit. Take your usual size for the intended look.", "Size down one for a closer fit."],
    care: TEE_CARE,
    certifications: ["GOTS-certified organic cotton", "OEKO-TEX certified", "PETA-Approved Vegan", "Made by a Fair Wear Foundation member"],
    fit: "Oversized, boxy fit. Size down for a closer fit.",
    netContents: "280 GSM heavyweight single jersey \u00b7 Unisex",
    featured: false,
    visual: { theme: "cotton", shape: "tee", label: "Boxy Tee", subline: "Organic cotton" },
  },
  {
    id: "prod_oversized_crewneck",
    slug: "oversized-organic-french-terry-crewneck",
    name: "The Oversized Crewneck",
    tagline: "A 400 GSM organic French terry sweatshirt with a crisp, dry hand-feel.",
    description: "A heavyweight crewneck sweatshirt in 400 GSM organic French terry, pre-shrunk with a dry hand-feel so it stays structured. Oversized fit with elastane-free rib at the collar, cuffs and hem, and our leaf mark embroidered just above the left cuff.",
    category: "sweatshirts",
    concerns: ["Heavyweight", "Oversized fit", "Unisex fit", "Embroidered"],
    optionNames: ["Color", "Size"],
    swatches: {"Black": "#1E1E1C", "Desert Dust": "#CDBA9C"},
    variants: apparelVariants("crew400", ["Black", "Desert Dust"], 11800),
    organicPercent: 100,
    ingredients: [
      { name: "Organic ring-spun combed cotton (100%)", organic: true, purpose: "400 GSM French terry, panel-washed and pre-shrunk, dry hand-feel" },
      { name: "Embroidery thread", organic: false, purpose: "Arbo Organic leaf mark, stitched just above the left cuff" },
    ],
    highlights: ["100% organic cotton: no polyester, no elastane", "Leaf mark embroidered just above the left cuff", "Coming soon: join the list for first access"],
    usage: ["Oversized unisex fit.", "Size down one for a closer fit."],
    care: HOODIE_CARE,
    certifications: ["GOTS-certified organic cotton", "OEKO-TEX certified", "PETA-Approved Vegan", "Made by a Fair Wear Foundation member"],
    fit: "Oversized fit. Size down for a closer fit.",
    netContents: "400 GSM French terry \u00b7 Unisex",
    featured: false,
    visual: { theme: "cotton", shape: "crew", label: "Crewneck", subline: "Organic cotton" },
  },
  {
    id: "prod_mockneck_tee",
    slug: "oversized-organic-mockneck-tee",
    name: "The Mockneck Tee",
    tagline: "An oversized 200 GSM tee with a clean mock-neck collar.",
    description: "An oversized tee in 200 GSM organic cotton with a ribbed mock-neck collar for a sharper look than a crew neck. Side-seamed and fabric-washed, with our leaf mark embroidered at the bottom of the left sleeve.",
    category: "tees",
    concerns: ["Oversized fit", "Unisex fit", "Embroidered"],
    optionNames: ["Color", "Size"],
    swatches: {"Black": "#1E1E1C", "Natural Raw": "#EFE8DA"},
    variants: apparelVariants("tee200m", ["Black", "Natural Raw"], 6800),
    organicPercent: 100,
    ingredients: [
      { name: "Organic ring-spun combed cotton (100%)", organic: true, purpose: "200 GSM single jersey, fabric-washed" },
      { name: "Embroidery thread", organic: false, purpose: "Arbo Organic leaf mark, stitched at the bottom of the left sleeve" },
    ],
    highlights: ["100% organic cotton: no polyester, no elastane", "Leaf mark embroidered at the bottom of the left sleeve", "Coming soon: join the list for first access"],
    usage: ["Oversized unisex fit.", "Size down one for a closer fit."],
    care: TEE_CARE,
    certifications: ["GOTS-certified organic cotton", "OEKO-TEX certified", "PETA-Approved Vegan", "Made by a Fair Wear Foundation member"],
    fit: "Oversized fit with a mock neck. Size down for a closer fit.",
    netContents: "200 GSM single jersey \u00b7 Unisex",
    featured: false,
    visual: { theme: "cotton", shape: "tee", label: "Mockneck Tee", subline: "Organic cotton" },
  },
  {
    id: "prod_womens_fitted_tee",
    slug: "womens-fitted-organic-tee",
    name: "The Women's Fitted Tee",
    tagline: "A close-fitting women's tee in soft, loose-knit organic cotton.",
    description: "A women's fitted tee in 180 GSM loose-knit organic cotton, panel-washed and pre-shrunk. Side-seamed with a narrow rib collar, and our leaf mark embroidered at the bottom of the left sleeve.",
    category: "tees",
    concerns: ["Women's fit", "Everyday", "Embroidered"],
    optionNames: ["Color", "Size"],
    swatches: {"Black": "#1E1E1C", "White": "#F6F5F1"},
    variants: apparelVariants("wtee180f", ["Black", "White"], 4800, ["XS", "S", "M", "L", "XL", "XXL"]),
    organicPercent: 100,
    ingredients: [
      { name: "Organic carded cotton (100%)", organic: true, purpose: "180 GSM loose-knit single jersey, panel-washed and pre-shrunk" },
      { name: "Embroidery thread", organic: false, purpose: "Arbo Organic leaf mark, stitched at the bottom of the left sleeve" },
    ],
    highlights: ["100% organic cotton: no polyester, no elastane", "Leaf mark embroidered at the bottom of the left sleeve", "Coming soon: join the list for first access"],
    usage: ["Women's fitted cut.", "Size up one for a looser fit."],
    care: TEE_CARE,
    certifications: ["GOTS-certified organic cotton", "OEKO-TEX certified", "PETA-Approved Vegan", "Made by a Fair Wear Foundation member"],
    fit: "Women's fitted cut. Size up for a looser fit.",
    netContents: "180 GSM loose-knit single jersey \u00b7 Women",
    featured: false,
    visual: { theme: "cotton", shape: "tee", label: "Fitted Tee", subline: "Organic cotton" },
  },
  {
    id: "prod_long_sleeve_tee",
    slug: "organic-long-sleeve-tee",
    name: "The Long Sleeve Tee",
    tagline: "A mid-weight 180 GSM organic cotton long sleeve with ribbed cuffs.",
    description: "Our everyday tee with long sleeves: 180 GSM organic cotton, fabric-washed, with elastane-free ribbed cuffs. A unisex medium fit, with our leaf mark embroidered just above the left cuff.",
    category: "long-sleeves",
    concerns: ["Everyday", "Unisex fit", "Embroidered"],
    optionNames: ["Color", "Size"],
    swatches: {"Black": "#1E1E1C", "White": "#F6F5F1", "French Navy": "#232B45"},
    variants: apparelVariants("ls180", ["Black", "White", "French Navy"], 5800),
    organicPercent: 100,
    ingredients: [
      { name: "Organic ring-spun combed cotton (100%)", organic: true, purpose: "180 GSM single jersey, fabric-washed" },
      { name: "Embroidery thread", organic: false, purpose: "Arbo Organic leaf mark, stitched just above the left cuff" },
    ],
    highlights: ["100% organic cotton: no polyester, no elastane", "Leaf mark embroidered just above the left cuff", "Coming soon: join the list for first access"],
    usage: ["Unisex medium fit, side-seamed.", "Between sizes? Size up for a relaxed fit."],
    care: TEE_CARE,
    certifications: ["GOTS-certified organic cotton", "OEKO-TEX certified", "PETA-Approved Vegan", "Made by a Fair Wear Foundation member"],
    fit: "Unisex medium fit. True to size.",
    netContents: "180 GSM single jersey \u00b7 Unisex",
    featured: false,
    visual: { theme: "cotton", shape: "longsleeve", label: "Long Sleeve", subline: "Organic cotton" },
  },
  {
    id: "prod_womens_boxy_tee",
    slug: "womens-relaxed-boxy-organic-tee",
    name: "The Women's Boxy Tee",
    tagline: "A light, relaxed women's tee with a boxy shape.",
    description: "A women's relaxed, boxy tee in 155 GSM organic cotton, fabric-washed for softness. Side-seamed with a narrow rib collar, and our leaf mark embroidered at the bottom of the left sleeve.",
    category: "tees",
    concerns: ["Women's fit", "Everyday", "Embroidered"],
    optionNames: ["Color", "Size"],
    swatches: {"Black": "#1E1E1C", "Natural Raw": "#EFE8DA", "Green Bay": "#5E7D6A"},
    variants: apparelVariants("wtee155b", ["Black", "Natural Raw", "Green Bay"], 5800, ["XS", "S", "M", "L", "XL", "XXL"]),
    organicPercent: 100,
    ingredients: [
      { name: "Organic ring-spun combed cotton (100%)", organic: true, purpose: "155 GSM single jersey, fabric-washed" },
      { name: "Embroidery thread", organic: false, purpose: "Arbo Organic leaf mark, stitched at the bottom of the left sleeve" },
    ],
    highlights: ["100% organic cotton: no polyester, no elastane", "Leaf mark embroidered at the bottom of the left sleeve", "Coming soon: join the list for first access"],
    usage: ["Women's relaxed boxy fit.", "Size down one for a closer fit."],
    care: TEE_CARE,
    certifications: ["GOTS-certified organic cotton", "OEKO-TEX certified", "PETA-Approved Vegan", "Made by a Fair Wear Foundation member"],
    fit: "Women's relaxed, boxy fit. True to size.",
    netContents: "155 GSM single jersey \u00b7 Women",
    featured: false,
    visual: { theme: "cotton", shape: "tee", label: "Boxy Tee", subline: "Organic cotton" },
  },
  {
    id: "prod_womens_everyday_tee",
    slug: "womens-everyday-organic-tee",
    name: "The Women's Everyday Tee",
    tagline: "A women's medium-fit tee in 180 GSM organic cotton.",
    description: "A women's everyday tee in 180 GSM organic cotton with set-in sleeves and a medium fit, fabric-washed for softness. Finished with our leaf mark embroidered at the bottom of the left sleeve.",
    category: "tees",
    concerns: ["Women's fit", "Everyday", "Embroidered"],
    optionNames: ["Color", "Size"],
    swatches: {"Black": "#1E1E1C", "White": "#F6F5F1", "Green Bay": "#5E7D6A"},
    variants: apparelVariants("wtee180", ["Black", "White", "Green Bay"], 5800, ["XS", "S", "M", "L", "XL", "XXL"]),
    organicPercent: 100,
    ingredients: [
      { name: "Organic ring-spun combed cotton (100%)", organic: true, purpose: "180 GSM single jersey, fabric-washed" },
      { name: "Embroidery thread", organic: false, purpose: "Arbo Organic leaf mark, stitched at the bottom of the left sleeve" },
    ],
    highlights: ["100% organic cotton: no polyester, no elastane", "Leaf mark embroidered at the bottom of the left sleeve", "Coming soon: join the list for first access"],
    usage: ["Women's medium fit with set-in sleeves.", "Between sizes? Size up."],
    care: TEE_CARE,
    certifications: ["GOTS-certified organic cotton", "OEKO-TEX certified", "PETA-Approved Vegan", "Made by a Fair Wear Foundation member"],
    fit: "Women's medium fit. True to size.",
    netContents: "180 GSM single jersey \u00b7 Women",
    featured: false,
    visual: { theme: "cotton", shape: "tee", label: "Everyday Tee", subline: "Organic cotton" },
  },
  {
    id: "prod_heavyweight_long_sleeve",
    slug: "heavyweight-organic-long-sleeve-tee",
    name: "The Heavyweight Long Sleeve",
    tagline: "A 240 GSM organic cotton long sleeve with a relaxed fit.",
    description: "Our Heavyweight Tee with long sleeves: 240 GSM organic cotton with a dry hand-feel and ribbed cuffs, in a relaxed unisex fit. Our leaf mark is embroidered just above the left cuff.",
    category: "long-sleeves",
    concerns: ["Heavyweight", "Unisex fit", "Embroidered"],
    optionNames: ["Color", "Size"],
    swatches: {"Black": "#1E1E1C", "Natural Raw": "#EFE8DA"},
    variants: apparelVariants("ls240", ["Black", "Natural Raw"], 7800),
    organicPercent: 100,
    ingredients: [
      { name: "Organic open-end cotton (100%)", organic: true, purpose: "240 GSM heavyweight single jersey, fabric-washed, dry hand-feel" },
      { name: "Embroidery thread", organic: false, purpose: "Arbo Organic leaf mark, stitched just above the left cuff" },
    ],
    highlights: ["100% organic cotton: no polyester, no elastane", "Leaf mark embroidered just above the left cuff", "Coming soon: join the list for first access"],
    usage: ["Relaxed unisex fit, side-seamed.", "Size down one for a closer fit."],
    care: TEE_CARE,
    certifications: ["GOTS-certified organic cotton", "OEKO-TEX certified", "PETA-Approved Vegan", "Made by a Fair Wear Foundation member"],
    fit: "Relaxed unisex fit. Size down for a closer fit.",
    netContents: "240 GSM heavyweight single jersey \u00b7 Unisex",
    featured: false,
    visual: { theme: "cotton", shape: "longsleeve", label: "Heavy Long Sleeve", subline: "Organic cotton" },
  },
  {
    id: "prod_garment_dyed_tee",
    slug: "garment-dyed-organic-tee",
    name: "The Garment-Dyed Tee",
    tagline: "A 190 GSM tee dyed after sewing for a soft, lived-in look.",
    description: "A 190 GSM organic cotton tee dyed after it's sewn, which gives soft, slightly washed-out colour and gentle shading along the seams. Each one varies a little. Unisex medium fit, with our leaf mark embroidered at the bottom of the left sleeve.",
    category: "tees",
    concerns: ["Everyday", "Unisex fit", "Embroidered"],
    optionNames: ["Color", "Size"],
    swatches: {"Black Rock": "#2E2D2B", "Kaffa Coffee": "#5B4434"},
    variants: apparelVariants("tee190gd", ["Black Rock", "Kaffa Coffee"], 6800),
    organicPercent: 100,
    ingredients: [
      { name: "Organic ring-spun combed cotton (100%)", organic: true, purpose: "190 GSM single jersey, garment-dyed" },
      { name: "Embroidery thread", organic: false, purpose: "Arbo Organic leaf mark, stitched at the bottom of the left sleeve" },
    ],
    highlights: ["100% organic cotton: no polyester, no elastane", "Leaf mark embroidered at the bottom of the left sleeve", "Coming soon: join the list for first access"],
    usage: ["Unisex medium fit, side-seamed.", "Garment-dyed: wash with like colours for the first few washes."],
    care: TEE_CARE,
    certifications: ["GOTS-certified organic cotton", "PETA-Approved Vegan", "Made by a Fair Wear Foundation member"],
    fit: "Unisex medium fit. True to size.",
    netContents: "190 GSM single jersey \u00b7 Unisex",
    featured: false,
    visual: { theme: "cotton", shape: "tee", label: "Garment-Dyed", subline: "Organic cotton" },
  },
  {
    id: "prod_classic_hoodie",
    slug: "classic-organic-cotton-hoodie",
    name: "The Classic Hoodie",
    tagline: "A regular-fit 350 GSM hoodie in 100% organic cotton fleece.",
    description: "A regular-fit hoodie in 350 GSM 100% organic cotton fleece with a cotton face, a lined hood and a kangaroo pocket. Our leaf mark is embroidered just above the left cuff.",
    category: "hoodies",
    concerns: ["Unisex fit", "Embroidered"],
    optionNames: ["Color", "Size"],
    swatches: {"Black": "#1E1E1C", "Natural": "#EFE8DA"},
    variants: apparelVariants("hood350", ["Black", "Natural"], 12500),
    organicPercent: 100,
    ingredients: [
      { name: "Organic cotton (100%)", organic: true, purpose: "350 GSM fleece with a cotton face" },
      { name: "Embroidery thread", organic: false, purpose: "Arbo Organic leaf mark, stitched just above the left cuff" },
    ],
    highlights: ["100% organic cotton: no polyester, no elastane", "Leaf mark embroidered just above the left cuff", "Coming soon: join the list for first access"],
    usage: ["Regular fit in men's sizing.", "Women usually take one size down."],
    care: HOODIE_CARE,
    fit: "Regular fit, men's sizing. Women usually size down one.",
    netContents: "350 GSM fleece with a cotton face \u00b7 Unisex",
    featured: false,
    visual: { theme: "cotton", shape: "hoodie", label: "Classic Hoodie", subline: "Organic cotton" },
  },
];

const SCENTS = ["Unscented", "Lavender & Oat", "Cedar & Sage"];

// ---------------------------------------------------------------------------
// COMING SOON — from the brand sheet, no supplier yet. Listed so shoppers can see what's next,
// but they can't be bought. To launch one, give it real data and drop it into `apparel` above
// (or remove it from the coming-soon map at the bottom).
// ---------------------------------------------------------------------------
const comingSoon: Product[] = [
  {
    id: "prod_bar_soap",
    slug: "organic-bar-soap",
    name: "Bar Soap",
    tagline: "Cold-process soap made with organic oils.",
    description:
      "A slow-cured, cold-process bar that lathers richly without stripping. Made with organic olive, coconut and shea, then cured for six weeks so it lasts longer in the shower. Wrapped in recyclable paper — no plastic, ever.",
    category: "body-care",
    concerns: ["Sensitive skin", "Dry skin", "Plastic-free"],
    optionNames: ["Scent", "Pack"],
    variants: SCENTS.flatMap((scent, i) => [
      { id: `bar_${i}_1`, sku: `AO-BAR-${i}-1`, options: { Scent: scent, Pack: "Single bar" }, price: 1200, inStock: true },
      { id: `bar_${i}_3`, sku: `AO-BAR-${i}-3`, options: { Scent: scent, Pack: "3-bar bundle" }, price: 3200, compareAtPrice: 3600, inStock: true },
    ]),
    organicPercent: 92,
    ingredients: [
      { name: "Olive oil", inci: "Olea Europaea Fruit Oil", organic: true, purpose: "Gentle cleansing, moisture", origin: "Spain" },
      { name: "Coconut oil", inci: "Cocos Nucifera Oil", organic: true, purpose: "Lather", origin: "Philippines" },
      { name: "Shea butter", inci: "Butyrospermum Parkii Butter", organic: true, purpose: "Conditioning", origin: "Ghana (fair-trade co-op)" },
      { name: "Castor oil", inci: "Ricinus Communis Seed Oil", organic: true, purpose: "Creamy, stable lather", origin: "India" },
      { name: "Sodium hydroxide*", inci: "Sodium Hydroxide", organic: false, purpose: "Saponifies oils — none remains in the finished bar" },
      { name: "Essential oils (scented only)", organic: true, purpose: "Natural fragrance" },
    ],
    highlights: ["Cured 6 weeks for a longer-lasting bar", "Plastic-free paper wrap", "No synthetic fragrance or dyes"],
    usage: ["Work into a lather with warm water.", "Massage over damp skin, then rinse.", "Store on a draining dish between uses to extend its life."],
    care: ["Keep out of standing water.", "Best used within 12 months of opening."],
    netContents: "4 oz (113 g)",
    featured: true,
    visual: { theme: "forest", shape: "bar", label: "Bar Soap", subline: "Made with organic oils" },
  },
  {
    id: "prod_body_wash",
    slug: "gentle-body-wash",
    name: "Body Wash",
    tagline: "Gentle daily wash made with organic oils.",
    description:
      "A low-foam, pH-balanced wash built on organic aloe instead of water, so every pump does more. Sulfate-free and gentle enough for daily use, including on sensitive skin.",
    category: "body-care",
    concerns: ["Sensitive skin", "Everyday"],
    optionNames: ["Scent", "Size"],
    variants: SCENTS.flatMap((scent, i) => [
      { id: `wash_${i}_8`, sku: `AO-WASH-${i}-8`, options: { Scent: scent, Size: "8 fl oz (236 mL)" }, price: 1800, inStock: true },
      { id: `wash_${i}_16`, sku: `AO-WASH-${i}-16`, options: { Scent: scent, Size: "16 fl oz refill" }, price: 3000, inStock: i !== 2 },
    ]),
    organicPercent: 85,
    ingredients: [
      { name: "Aloe leaf juice", inci: "Aloe Barbadensis Leaf Juice", organic: true, purpose: "Base — replaces water", origin: "Mexico" },
      { name: "Decyl glucoside", inci: "Decyl Glucoside", organic: false, purpose: "Plant-derived, sulfate-free cleanser" },
      { name: "Sunflower oil", inci: "Helianthus Annuus Seed Oil", organic: true, purpose: "Keeps skin soft" },
      { name: "Glycerin", inci: "Glycerin", organic: true, purpose: "Humectant" },
      { name: "Chamomile extract", inci: "Chamomilla Recutita Flower Extract", organic: true, purpose: "Soothing" },
      { name: "Sodium benzoate", inci: "Sodium Benzoate", organic: false, purpose: "Gentle, food-grade preservative" },
    ],
    highlights: ["Aloe base instead of water", "Sulfate-free, pH-balanced", "Refill size cuts packaging by 60%"],
    usage: ["Apply a small amount to a washcloth or hands.", "Lather over damp skin and rinse well."],
    care: ["Store away from direct sunlight.", "Use within 12 months of opening."],
    netContents: "8 fl oz (236 mL)",
    featured: true,
    visual: { theme: "cotton", shape: "bottle", label: "Body Wash", subline: "Gentle · made with organic oils" },
  },
  {
    id: "prod_body_lotion",
    slug: "daily-body-lotion",
    name: "Body Lotion",
    tagline: "Daily lotion made with organic ingredients.",
    description:
      "A fast-absorbing lotion that leaves skin soft, not greasy. Organic shea and jojoba do the heavy lifting; nothing sits on top of your skin or your clothes.",
    category: "body-care",
    concerns: ["Dry skin", "Sensitive skin", "Everyday"],
    optionNames: ["Scent", "Size"],
    variants: SCENTS.flatMap((scent, i) => [
      { id: `lotion_${i}_8`, sku: `AO-LOT-${i}-8`, options: { Scent: scent, Size: "8 fl oz (236 mL)" }, price: 2200, inStock: true },
      { id: `lotion_${i}_16`, sku: `AO-LOT-${i}-16`, options: { Scent: scent, Size: "16 fl oz pump" }, price: 3600, inStock: true },
    ]),
    organicPercent: 88,
    ingredients: [
      { name: "Aloe leaf juice", inci: "Aloe Barbadensis Leaf Juice", organic: true, purpose: "Hydration", origin: "Mexico" },
      { name: "Shea butter", inci: "Butyrospermum Parkii Butter", organic: true, purpose: "Deep moisture", origin: "Ghana (fair-trade co-op)" },
      { name: "Jojoba oil", inci: "Simmondsia Chinensis Seed Oil", organic: true, purpose: "Mimics skin's own oils", origin: "Arizona, USA" },
      { name: "Cetearyl olivate", inci: "Cetearyl Olivate", organic: false, purpose: "Olive-derived emulsifier" },
      { name: "Vitamin E", inci: "Tocopherol", organic: false, purpose: "Antioxidant" },
      { name: "Potassium sorbate", inci: "Potassium Sorbate", organic: false, purpose: "Gentle preservative" },
    ],
    highlights: ["Absorbs in under a minute", "No mineral oil or silicones", "Fragrance-free option for sensitive skin"],
    usage: ["Apply to clean, slightly damp skin.", "Massage until absorbed. Use daily, or as often as you like."],
    care: ["Store below 85°F / 30°C.", "Use within 12 months of opening."],
    netContents: "8 fl oz (236 mL)",
    featured: true,
    visual: { theme: "cotton", shape: "bottle", label: "Body Lotion", subline: "Daily · made with organic ingredients" },
  },
  {
    id: "prod_deodorant",
    slug: "natural-deodorant",
    name: "Deodorant",
    tagline: "Aluminum-free, baking-soda-free natural deodorant.",
    description:
      "Plant-powered odor protection without aluminum — and without the baking soda that causes redness for so many people who switch to natural deodorant. Glides on clear and doesn't stain.",
    category: "body-care",
    concerns: ["Sensitive skin", "Everyday"],
    optionNames: ["Scent", "Pack"],
    variants: SCENTS.flatMap((scent, i) => [
      { id: `deo_${i}_1`, sku: `AO-DEO-${i}-1`, options: { Scent: scent, Pack: "Single" }, price: 1400, inStock: true },
      { id: `deo_${i}_2`, sku: `AO-DEO-${i}-2`, options: { Scent: scent, Pack: "Duo" }, price: 2600, compareAtPrice: 2800, inStock: true },
    ]),
    organicPercent: 78,
    ingredients: [
      { name: "Coconut oil", inci: "Cocos Nucifera Oil", organic: true, purpose: "Base" },
      { name: "Arrowroot powder", inci: "Maranta Arundinacea Root Powder", organic: true, purpose: "Absorbs moisture" },
      { name: "Shea butter", inci: "Butyrospermum Parkii Butter", organic: true, purpose: "Soothing glide" },
      { name: "Magnesium hydroxide", inci: "Magnesium Hydroxide", organic: false, purpose: "Neutralizes odor — gentler than baking soda" },
      { name: "Candelilla wax", inci: "Euphorbia Cerifera Wax", organic: false, purpose: "Plant-based structure" },
      { name: "Zinc ricinoleate", inci: "Zinc Ricinoleate", organic: false, purpose: "Traps odor molecules" },
    ],
    highlights: ["Aluminum-free and baking-soda-free", "Won't stain clothes", "Paper push-up tube"],
    usage: ["Apply 2–3 swipes to clean, dry underarms.", "Allow a 1–2 week adjustment period when switching from antiperspirant."],
    care: ["Store below 80°F / 27°C — it's plant-based and softens in heat."],
    netContents: "2.5 oz (70 g)",
    featured: true,
    visual: { theme: "cotton", shape: "stick", label: "Deodorant", subline: "Aluminum-free · natural" },
  },
  {
    id: "prod_lip_balm",
    slug: "organic-lip-balm",
    name: "Lip Balm",
    tagline: "Beeswax-free balm with organic butters.",
    description:
      "A cushiony balm of organic cocoa butter and sunflower oil that actually lasts. Vegan, in a compostable paper tube.",
    category: "lip-care",
    concerns: ["Dry skin", "Plastic-free", "Vegan"],
    optionNames: ["Flavor", "Pack"],
    variants: ["Unscented", "Peppermint", "Vanilla"].flatMap((flavor, i) => [
      { id: `lip_${i}_1`, sku: `AO-LIP-${i}-1`, options: { Flavor: flavor, Pack: "Single" }, price: 600, inStock: true },
      { id: `lip_${i}_3`, sku: `AO-LIP-${i}-3`, options: { Flavor: flavor, Pack: "3-pack" }, price: 1600, compareAtPrice: 1800, inStock: true },
    ]),
    organicPercent: 95,
    ingredients: [
      { name: "Sunflower oil", inci: "Helianthus Annuus Seed Oil", organic: true, purpose: "Softens" },
      { name: "Cocoa butter", inci: "Theobroma Cacao Seed Butter", organic: true, purpose: "Protective barrier", origin: "Peru" },
      { name: "Candelilla wax", inci: "Euphorbia Cerifera Wax", organic: false, purpose: "Vegan alternative to beeswax" },
      { name: "Coconut oil", inci: "Cocos Nucifera Oil", organic: true, purpose: "Moisture" },
      { name: "Essential oil / vanilla extract (flavored only)", organic: true, purpose: "Natural flavor" },
    ],
    highlights: ["Vegan — no beeswax", "Compostable paper tube", "95% organic ingredients"],
    usage: ["Apply as often as needed.", "Push gently from the bottom of the tube."],
    care: ["Keep out of hot cars — it will melt."],
    netContents: "0.15 oz (4.25 g)",
    featured: false,
    visual: { theme: "forest", shape: "tube", label: "Lip Balm", subline: "Vegan · organic butters" },
  },
];

export const products: Product[] = [
  ...apparel,
  ...plannedApparel.map((p) => ({ ...p, status: "coming-soon" as const })),
  ...comingSoon.map((p) => ({ ...p, status: "coming-soon" as const, featured: false })),
];

// ---------- Helpers (safe to use on server and client) ----------

export const isPurchasable = (p: Product) => p.status !== "coming-soon";

/** Units available for this variant's colour, or Infinity when we don't track stock for the product. */
export function getStock(product: Product, variant: Variant) {
  const color = variant.options.Color;
  return product.inventory && color ? product.inventory[color] ?? 0 : Infinity;
}

export function getColorHex(product: Product, color?: string) {
  if (!product.swatches) return undefined;
  return (color && product.swatches[color]) || Object.values(product.swatches)[0];
}

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

export function getVariant(product: Product, variantId: string) {
  return product.variants.find((v) => v.id === variantId);
}

export function getDefaultVariant(product: Product) {
  // Apparel opens on size M, the most common size, rather than the smallest.
  return product.variants.find((v) => v.inStock && v.options.Size === "M") ?? product.variants.find((v) => v.inStock) ?? product.variants[0];
}

export function getPriceRange(product: Product) {
  const prices = product.variants.map((v) => v.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

export function getAllConcerns() {
  return Array.from(new Set(products.flatMap((p) => p.concerns))).sort();
}
