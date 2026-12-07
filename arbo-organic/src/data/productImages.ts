import { getDefaultVariant, type Product } from "./products";
import { LABEL_BOXES } from "@/lib/delabel";

/**
 * Product photos: the supplier's flat packshots (no models), front and back, one set per colour.
 * Source: Organic Blank (us.organicblank.com), Stanley/Stella and AS Colour blanks, used as their rep.
 * Served from the supplier's image CDN (cdn.shopify.com) and optimised/cached by Vercel via next/image.
 * Front shots showing the supplier's neck labels go through /api/photo, which removes the labels.
 * They show the blank garment: swap in your own shots once the embroidered Arbo Organic pieces are photographed.
 */
const CDN = "https://cdn.shopify.com/s/files/1/1018/2567/5647/files/";

export type ProductPhoto = { front: string; back?: string };

export const PRODUCT_PHOTOS: Record<string, Record<string, ProductPhoto>> = {
  "prod_everyday_tee": {
    "Natural Raw": {
      "front": CDN + "PFM0_SATU001_C054.jpg",
      "back": CDN + "PBM0_SATU001_C054.jpg"
    },
    "Black": {
      "front": CDN + "PFM0_SATU001_C002.jpg",
      "back": CDN + "PBM0_SATU001_C002.jpg"
    },
    "French Navy": {
      "front": CDN + "PFM0_SATU001_C727.jpg",
      "back": CDN + "PBM0_SATU001_C727.jpg"
    },
    "Blue Soul": {
      "front": CDN + "PFM0_SATU001_C149.jpg",
      "back": CDN + "PBM0_SATU001_C149.jpg"
    },
    "Red Brown": {
      "front": CDN + "PFM0_SATU001_C116.jpg",
      "back": CDN + "PBM0_SATU001_C116.jpg"
    }
  },
  "prod_heavyweight_tee": {
    "Desert Dust": {
      "front": CDN + "PFM0_SATU018_C028.jpg",
      "back": CDN + "PBM0_SATU018_C028.jpg"
    },
    "Black": {
      "front": CDN + "PFM0_SATU018_C002.jpg",
      "back": CDN + "PBM0_SATU018_C002.jpg"
    },
    "Faded Olive": {
      "front": CDN + "PFM0_SATU018_C153.jpg",
      "back": CDN + "PBM0_SATU018_C153.jpg"
    },
    "Glazed Green": {
      "front": CDN + "PFM0_SATU018_C036.jpg",
      "back": CDN + "PBM0_SATU018_C036.jpg"
    },
    "Kaffa Coffee": {
      "front": CDN + "PFM0_SATU018_C085.jpg",
      "back": CDN + "PBM0_SATU018_C085.jpg"
    }
  },
  "prod_boxy_hoodie": {
    "Desert Dust": {
      "front": CDN + "PFM0_SASU028_C028.jpg",
      "back": CDN + "PBM0_SASU028_C028.jpg"
    },
    "Misty": {
      "front": CDN + "PFM0_SASU028_C138.jpg",
      "back": CDN + "PBM0_SASU028_C138.jpg"
    }
  },
  "prod_lightweight_tee": {
    "Black": {
      "front": CDN + "PFM0_SATU007_C002.jpg",
      "back": CDN + "PBM0_SATU007_C002.jpg"
    },
    "White": {
      "front": CDN + "PFM0_SATU007_C001.jpg",
      "back": CDN + "PBM0_SATU007_C001.jpg"
    },
    "Natural Raw": {
      "front": CDN + "PFM0_SATU007_C054.jpg",
      "back": CDN + "PBM0_SATU007_C054.jpg"
    }
  },
  "prod_oversized_boxy_tee": {
    "Black": {
      "front": CDN + "PFM0_SATU039_C002.jpg",
      "back": CDN + "PBM0_SATU039_C002.jpg"
    },
    "Cream": {
      "front": CDN + "PFM0_SATU039_C361.jpg",
      "back": CDN + "PBM0_SATU039_C361.jpg"
    },
    "Mocha": {
      "front": CDN + "PFM0_SATU039_C135.jpg",
      "back": CDN + "PBM0_SATU039_C135.jpg"
    }
  },
  "prod_oversized_crewneck": {
    "Black": {
      "front": CDN + "PFM0_SASU029_C002.jpg"
    },
    "Desert Dust": {
      "front": CDN + "PFM0_SASU029_C028.jpg",
      "back": CDN + "PBM0_SASU029_C028.jpg"
    }
  },
  "prod_mockneck_tee": {
    "Black": {
      "front": CDN + "PFM0_SATU020_C002.jpg",
      "back": CDN + "PBM0_SATU020_C002.jpg"
    },
    "Natural Raw": {
      "front": CDN + "PFM0_SATU020_C054.jpg",
      "back": CDN + "PBM0_SATU020_C054.jpg"
    }
  },
  "prod_womens_fitted_tee": {
    "Black": {
      "front": CDN + "PFM0_SATW031_C002.jpg",
      "back": CDN + "PBM0_SATW031_C002.jpg"
    },
    "White": {
      "front": CDN + "PFM0_SATW031_C001.jpg",
      "back": CDN + "PBM0_SATW031_C001.jpg"
    }
  },
  "prod_long_sleeve_tee": {
    "Black": {
      "front": CDN + "PFM0_SATU022_C002.jpg",
      "back": CDN + "PBM0_SATU022_C002.jpg"
    },
    "White": {
      "front": CDN + "PFM0_SATU022_C001.jpg",
      "back": CDN + "PBM0_SATU022_C001.jpg"
    },
    "French Navy": {
      "front": CDN + "PFM0_SATU022_C727.jpg",
      "back": CDN + "PBM0_SATU022_C727.jpg"
    }
  },
  "prod_womens_boxy_tee": {
    "Black": {
      "front": CDN + "PFM0_SATW030_C002.jpg",
      "back": CDN + "PBM0_SATW030_C002.jpg"
    },
    "Natural Raw": {
      "front": CDN + "PFM0_SATW030_C054.jpg",
      "back": CDN + "PBM0_SATW030_C054.jpg"
    },
    "Green Bay": {
      "front": CDN + "PFM0_SATW030_C144.jpg",
      "back": CDN + "PBM0_SATW030_C144.jpg"
    }
  },
  "prod_womens_everyday_tee": {
    "Black": {
      "front": CDN + "PFM0_SATW002_C002.jpg",
      "back": CDN + "PBM0_SATW002_C002.jpg"
    },
    "White": {
      "front": CDN + "PFM0_SATW002_C001.jpg",
      "back": CDN + "PBM0_SATW002_C001.jpg"
    },
    "Green Bay": {
      "front": CDN + "PFM0_SATW002_C144.jpg",
      "back": CDN + "PBM0_SATW002_C144.jpg"
    }
  },
  "prod_heavyweight_long_sleeve": {
    "Black": {
      "front": CDN + "PFM0_SATU023_C002.jpg",
      "back": CDN + "PBM0_SATU023_C002.jpg"
    },
    "Natural Raw": {
      "front": CDN + "PFM0_SATU023_C054.jpg",
      "back": CDN + "PBM0_SATU023_C054.jpg"
    }
  },
  "prod_garment_dyed_tee": {
    "Black Rock": {
      "front": CDN + "PFM0_SATU041_C140.jpg",
      "back": CDN + "PBM0_SATU041_C140.jpg"
    },
    "Kaffa Coffee": {
      "front": CDN + "PFM0_SATU041_C165.jpg",
      "back": CDN + "PBM0_SATU041_C165.jpg"
    }
  },
  "prod_classic_hoodie": {
    "Black": {
      "front": CDN + "5102G_ORGANIC_STENCIL_HOOD_BLACK__37091.1713390848.1280.1280.jpg",
      "back": CDN + "5102G_ORGANIC_STENCIL_HOOD_BLACK_BACK__85303.1713390848.1280.1280.jpg"
    },
    "Natural": {
      "front": CDN + "5102G_ORGANIC_STENCIL_HOOD_NATURAL__70705.1713390848.1280.1280.jpg",
      "back": CDN + "5102G_ORGANIC_STENCIL_HOOD_NATURAL_BACK__77201.1713390848.1280.1280.jpg"
    }
  }
};

/** Front shots with supplier neck labels are served label-free from /api/photo. */
function clean(url: string): string {
  const file = url.slice(CDN.length).replace(/\.jpg$/, "");
  return url.startsWith(CDN) && LABEL_BOXES[file] ? `/api/photo/${file}.jpg` : url;
}

/** Absolute URL for feeds and structured data (photos may be site-relative). */
export function absolutePhotoUrl(url: string, base: string): string {
  return url.startsWith("/") ? `${base}${url}` : url;
}

/** Supplier packshot for a product colour (falls back to the default colour), or undefined. */
export function getProductPhoto(product: Product, color?: string): ProductPhoto | undefined {
  const set = PRODUCT_PHOTOS[product.id];
  if (!set) return undefined;
  const name = color ?? getDefaultVariant(product).options.Color;
  const photo = (name && set[name]) || Object.values(set)[0];
  return photo && { front: clean(photo.front), back: photo.back && clean(photo.back) };
}
