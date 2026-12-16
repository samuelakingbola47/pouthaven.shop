import { J as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/button-Da0JatWS.js
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var unconfirmed = (label) => ({
	label,
	value: "To be confirmed",
	confirmed: false
});
/**
* Temporary development prices. Change them here only —
* every page reads this catalogue.
* Bundles stay empty until a name, contents and price are supplied.
*/
var products = [
	{
		id: "hydrating-lip-oil",
		slug: "hydrating-lip-oil",
		name: "Hydrating Lip Oil",
		kind: "single",
		category: "lip-oil",
		collection: "The Glossy Goodness Collection",
		scent: "Strawberry",
		description: "A strawberry-scented lip oil that nourishes, hydrates and soothes the lips, leaving them soft and luscious.",
		priceNgn: 3500,
		available: true,
		ground: "lilac",
		media: [{
			type: "image",
			src: "/products/lip-oil-hand.jpg",
			alt: "A hand holding a clear roller bottle of Pout Haven hydrating lip oil filled with pink oil"
		}, {
			type: "video",
			src: "/products/lip-oil.mp4",
			poster: "/products/lip-oil-hand.jpg",
			alt: "Three Pout Haven hydrating lip oil rollers held in a hand"
		}],
		specs: [
			{
				label: "Scent",
				value: "Strawberry",
				confirmed: true
			},
			{
				label: "Format",
				value: "Lip oil in a roller bottle",
				confirmed: true
			},
			unconfirmed("Volume"),
			unconfirmed("Ingredients")
		]
	},
	{
		id: "pink-crush",
		slug: "pink-crush",
		name: "Pink Crush",
		kind: "single",
		category: "gloss",
		collection: "The Glossy Goodness Collection",
		scent: "Vanilla",
		description: "A popping pink gloss with a sweet vanilla scent. Perfect if paired with a lip liner.",
		priceNgn: 3e3,
		available: true,
		ground: "rose",
		media: [{
			type: "image",
			src: "/products/pink-crush-1.jpg",
			alt: "Three tubes of Pout Haven Pink Crush, a pink hydrating lip gloss with pink caps"
		}],
		specs: [
			{
				label: "Scent",
				value: "Vanilla",
				confirmed: true
			},
			{
				label: "Format",
				value: "Lip gloss in a squeeze tube",
				confirmed: true
			},
			{
				label: "Shade",
				value: "Popping pink",
				confirmed: true
			},
			unconfirmed("Volume"),
			unconfirmed("Ingredients")
		]
	},
	{
		id: "strawberry-pop",
		slug: "strawberry-pop",
		name: "Strawberry Pop",
		kind: "single",
		category: "gloss",
		collection: "The Glossy Goodness Collection",
		scent: "Strawberry",
		description: "Hot red gloss with a sweet strawberry scent. Thick, glossy, moisturizing and a perfect fit for all skin tones.",
		priceNgn: 3e3,
		available: true,
		ground: "blush",
		media: [{
			type: "image",
			src: "/products/strawberry-pop-1.jpg",
			alt: "Three tubes of Pout Haven Strawberry Pop red lip gloss on white faux fur"
		}, {
			type: "image",
			src: "/products/strawberry-pop-2.jpg",
			alt: "Another view of three Pout Haven Strawberry Pop red lip gloss tubes"
		}],
		specs: [
			{
				label: "Scent",
				value: "Strawberry",
				confirmed: true
			},
			{
				label: "Format",
				value: "Lip gloss in a squeeze tube",
				confirmed: true
			},
			{
				label: "Shade",
				value: "Hot red",
				confirmed: true
			},
			unconfirmed("Volume"),
			unconfirmed("Ingredients")
		]
	},
	{
		id: "clear-glaze",
		slug: "clear-glaze",
		name: "Clear Glaze",
		kind: "single",
		category: "gloss",
		collection: "The Glossy Goodness Collection",
		scent: "Not stated yet",
		description: "Your everyday clear gloss. Beautiful on its own and even more stunning paired with a lip liner. Extra hydrating.",
		priceNgn: 2500,
		available: true,
		ground: "cream",
		media: [
			{
				type: "image",
				src: "/products/clear-glaze-1.jpg",
				alt: "Three tubes of Pout Haven clear hydrating lip gloss with fruit pieces suspended in the formula"
			},
			{
				type: "image",
				src: "/products/clear-glaze-2.jpg",
				alt: "A second photograph of Pout Haven clear hydrating lip gloss tubes"
			},
			{
				type: "image",
				src: "/products/clear-glaze-display.jpg",
				alt: "A clear tray of Pout Haven clear hydrating lip gloss tubes held in a hand"
			}
		],
		specs: [
			{
				label: "Finish",
				value: "Clear",
				confirmed: true
			},
			{
				label: "Format",
				value: "Lip gloss in a squeeze tube",
				confirmed: true
			},
			{
				label: "Scent",
				value: "Not stated yet",
				confirmed: false
			},
			unconfirmed("Volume"),
			unconfirmed("Ingredients")
		]
	},
	{
		id: "chocolate-gloss",
		slug: "chocolate-gloss",
		name: "Chocolate Gloss",
		kind: "single",
		category: "gloss",
		collection: "The Glossy Goodness Collection",
		scent: "Chocolate",
		description: "The perfect melanin-friendly gloss! Gorgeous on its own or paired with a lip liner for that extra definition. Sweetly scented with chocolate.",
		priceNgn: 3e3,
		available: true,
		ground: "cocoa",
		media: [{
			type: "image",
			src: "/products/chocolate-gloss-1.jpg",
			alt: "Three tubes of Pout Haven Chocolate Gloss, a brown hydrating lip gloss"
		}],
		specs: [
			{
				label: "Scent",
				value: "Chocolate",
				confirmed: true
			},
			{
				label: "Format",
				value: "Lip gloss in a squeeze tube",
				confirmed: true
			},
			{
				label: "Shade",
				value: "Brown, described by the brand as melanin-friendly",
				confirmed: true
			},
			unconfirmed("Volume"),
			unconfirmed("Ingredients")
		]
	}
];
var bundles = [];
var collectionImage = {
	src: "/products/collection-lineup.jpg",
	alt: "Four Pout Haven lip gloss tubes in pink, red, brown and clear, lined up on white faux fur"
};
var groundClass = {
	lilac: "bg-lilac",
	blush: "bg-blush",
	rose: "bg-rose",
	cream: "bg-cream",
	cocoa: "bg-cocoa"
};
function groundClassName(ground) {
	return groundClass[ground];
}
function getProduct(id) {
	return products.find((product) => product.id === id);
}
function getBySlug(slug) {
	return products.find((product) => product.slug === slug) ?? bundles.find((bundle) => bundle.slug === slug);
}
function getCatalogItem(id) {
	return products.find((product) => product.id === id) ?? bundles.find((bundle) => bundle.id === id);
}
function relatedProducts(id) {
	return products.filter((product) => product.id !== id);
}
function posterOf(item) {
	const first = item.media[0];
	if (!first) return "";
	return first.type === "image" ? first.src : first.poster;
}
var buttonStyles = cva("inline-flex items-center justify-center gap-2 rounded-full px-5 text-sm font-medium tracking-wide motion-safe:transition motion-safe:duration-200 disabled:cursor-not-allowed disabled:opacity-50", {
	variants: {
		variant: {
			solid: "bg-violet text-paper hover:bg-ink",
			ghost: "border border-line bg-paper text-ink hover:border-violet",
			ink: "bg-ink text-paper hover:bg-violet",
			light: "bg-paper text-ink hover:bg-lilac"
		},
		size: {
			md: "min-h-11",
			sm: "min-h-10 px-4"
		}
	},
	defaultVariants: {
		variant: "solid",
		size: "md"
	}
});
function Button({ asChild, className, variant, size, type, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonStyles({
			variant,
			size
		}), className),
		type: asChild ? void 0 : type ?? "button",
		...props
	});
}
//#endregion
export { getCatalogItem as a, posterOf as c, getBySlug as i, products as l, cn as n, getProduct as o, collectionImage as r, groundClassName as s, Button as t, relatedProducts as u };
