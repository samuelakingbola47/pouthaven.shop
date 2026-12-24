import { publicUrl } from "@/lib/public-url";

export type ProductImage = {
  type: "image";
  src: string;
  alt: string;
};

export type ProductVideo = {
  type: "video";
  src: string;
  poster: string;
  alt: string;
};

export type ProductMedia = ProductImage | ProductVideo;

export type Spec = {
  label: string;
  value: string;
  confirmed: boolean;
};

export type Ground = "lilac" | "blush" | "rose" | "cream" | "cocoa";

export type Category = "lip-oil" | "gloss";

export type Product = {
  id: string;
  slug: string;
  name: string;
  kind: "single";
  category: Category;
  collection: string;
  scent: string;
  description: string;
  priceNgn: number;
  available: boolean;
  media: ProductMedia[];
  specs: Spec[];
  ground: Ground;
};

export type Bundle = {
  id: string;
  slug: string;
  name: string;
  kind: "bundle";
  description: string;
  priceNgn: number;
  available: boolean;
  media: ProductMedia[];
  includes: { productId: string; qty: number }[];
  specs: Spec[];
  ground: Ground;
};

export type CatalogItem = Product | Bundle;

const unconfirmed = (label: string): Spec => ({
  label,
  value: "To be confirmed",
  confirmed: false,
});

/**
 * Temporary development prices. Change them here only —
 * every page reads this catalogue.
 * Bundles stay empty until a name, contents and price are supplied.
 */
export const products: Product[] = [
  {
    id: "hydrating-lip-oil",
    slug: "hydrating-lip-oil",
    name: "Hydrating Lip Oil",
    kind: "single",
    category: "lip-oil",
    collection: "The Glossy Goodness Collection",
    scent: "Strawberry",
    description:
      "A strawberry-scented lip oil that nourishes, hydrates and soothes the lips, leaving them soft and luscious.",
    priceNgn: 3500,
    available: true,
    ground: "lilac",
    media: [
      {
        type: "image",
        src: "/products/lip-oil-hand.jpg",
        alt: "A hand holding a clear roller bottle of Pout Haven hydrating lip oil filled with pink oil",
      },
      {
        type: "video",
        src: "/products/lip-oil.mp4",
        poster: "/products/lip-oil-hand.jpg",
        alt: "Three Pout Haven hydrating lip oil rollers held in a hand",
      },
    ],
    specs: [
      { label: "Scent", value: "Strawberry", confirmed: true },
      { label: "Format", value: "Lip oil in a roller bottle", confirmed: true },
      unconfirmed("Volume"),
      unconfirmed("Ingredients"),
    ],
  },
  {
    id: "pink-crush",
    slug: "pink-crush",
    name: "Pink Crush",
    kind: "single",
    category: "gloss",
    collection: "The Glossy Goodness Collection",
    scent: "Vanilla",
    description:
      "A popping pink gloss with a sweet vanilla scent. Perfect if paired with a lip liner.",
    priceNgn: 3000,
    available: true,
    ground: "rose",
    media: [
      {
        type: "image",
        src: "/products/pink-crush-1.jpg",
        alt: "Three tubes of Pout Haven Pink Crush, a pink hydrating lip gloss with pink caps",
      },
    ],
    specs: [
      { label: "Scent", value: "Vanilla", confirmed: true },
      { label: "Format", value: "Lip gloss in a squeeze tube", confirmed: true },
      { label: "Shade", value: "Popping pink", confirmed: true },
      unconfirmed("Volume"),
      unconfirmed("Ingredients"),
    ],
  },
  {
    id: "strawberry-pop",
    slug: "strawberry-pop",
    name: "Strawberry Pop",
    kind: "single",
    category: "gloss",
    collection: "The Glossy Goodness Collection",
    scent: "Strawberry",
    description:
      "Hot red gloss with a sweet strawberry scent. Thick, glossy, moisturizing and a perfect fit for all skin tones.",
    priceNgn: 3000,
    available: true,
    ground: "blush",
    media: [
      {
        type: "image",
        src: "/products/strawberry-pop-1.jpg",
        alt: "Three tubes of Pout Haven Strawberry Pop red lip gloss on white faux fur",
      },
      {
        type: "image",
        src: "/products/strawberry-pop-2.jpg",
        alt: "Another view of three Pout Haven Strawberry Pop red lip gloss tubes",
      },
    ],
    specs: [
      { label: "Scent", value: "Strawberry", confirmed: true },
      { label: "Format", value: "Lip gloss in a squeeze tube", confirmed: true },
      { label: "Shade", value: "Hot red", confirmed: true },
      unconfirmed("Volume"),
      unconfirmed("Ingredients"),
    ],
  },
  {
    id: "clear-glaze",
    slug: "clear-glaze",
    name: "Clear Glaze",
    kind: "single",
    category: "gloss",
    collection: "The Glossy Goodness Collection",
    scent: "Not stated yet",
    description:
      "Your everyday clear gloss. Beautiful on its own and even more stunning paired with a lip liner. Extra hydrating.",
    priceNgn: 2500,
    available: true,
    ground: "cream",
    media: [
      {
        type: "image",
        src: "/products/clear-glaze-1.jpg",
        alt: "Three tubes of Pout Haven clear hydrating lip gloss with fruit pieces suspended in the formula",
      },
      {
        type: "image",
        src: "/products/clear-glaze-2.jpg",
        alt: "A second photograph of Pout Haven clear hydrating lip gloss tubes",
      },
      {
        type: "image",
        src: "/products/clear-glaze-display.jpg",
        alt: "A clear tray of Pout Haven clear hydrating lip gloss tubes held in a hand",
      },
    ],
    specs: [
      { label: "Finish", value: "Clear", confirmed: true },
      { label: "Format", value: "Lip gloss in a squeeze tube", confirmed: true },
      { label: "Scent", value: "Not stated yet", confirmed: false },
      unconfirmed("Volume"),
      unconfirmed("Ingredients"),
    ],
  },
  {
    id: "chocolate-gloss",
    slug: "chocolate-gloss",
    name: "Chocolate Gloss",
    kind: "single",
    category: "gloss",
    collection: "The Glossy Goodness Collection",
    scent: "Chocolate",
    description:
      "The perfect melanin-friendly gloss! Gorgeous on its own or paired with a lip liner for that extra definition. Sweetly scented with chocolate.",
    priceNgn: 3000,
    available: true,
    ground: "cocoa",
    media: [
      {
        type: "image",
        src: "/products/chocolate-gloss-1.jpg",
        alt: "Three tubes of Pout Haven Chocolate Gloss, a brown hydrating lip gloss",
      },
    ],
    specs: [
      { label: "Scent", value: "Chocolate", confirmed: true },
      { label: "Format", value: "Lip gloss in a squeeze tube", confirmed: true },
      { label: "Shade", value: "Brown, described by the brand as melanin-friendly", confirmed: true },
      unconfirmed("Volume"),
      unconfirmed("Ingredients"),
    ],
  },
];

for (const product of products) {
  for (const item of product.media) {
    item.src = publicUrl(item.src);
    if (item.type === "video") item.poster = publicUrl(item.poster);
  }
}

export const bundles: Bundle[] = [];

export const collectionImage = {
  src: publicUrl("/products/collection-lineup.jpg"),
  alt: "Four Pout Haven lip gloss tubes in pink, red, brown and clear, lined up on white faux fur",
};

const groundClass: Record<Ground, string> = {
  lilac: "bg-lilac",
  blush: "bg-blush",
  rose: "bg-rose",
  cream: "bg-cream",
  cocoa: "bg-cocoa",
};

export function groundClassName(ground: Ground) {
  return groundClass[ground];
}

export function focusClassName(category: Category) {
  return category === "lip-oil" ? "frame-focus-hand" : "";
}

export function wearNote(category: Category) {
  if (category === "lip-oil") {
    return "Wear it on its own. You do not need a gloss underneath. If you choose to layer, apply the gloss first, then this oil.";
  }
  return "Wear it on its own. You do not need the lip oil first. If you choose to layer, apply this gloss first, then the oil.";
}

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}

export function getBySlug(slug: string): CatalogItem | undefined {
  return (
    products.find((product) => product.slug === slug) ??
    bundles.find((bundle) => bundle.slug === slug)
  );
}

export function getCatalogItem(id: string): CatalogItem | undefined {
  return products.find((product) => product.id === id) ?? bundles.find((bundle) => bundle.id === id);
}

export function relatedProducts(id: string) {
  return products.filter((product) => product.id !== id);
}

export function posterOf(item: CatalogItem) {
  const first = item.media[0];
  if (!first) return "";
  return first.type === "image" ? first.src : first.poster;
}
