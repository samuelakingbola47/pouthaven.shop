import { J as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as posterOf, n as cn, s as groundClassName, t as Button } from "./button-Da0JatWS.mjs";
import { i as Price, r as useCart } from "./router-CmZfmxJL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product-tile-D7ZK-VFQ.js
var import_jsx_runtime = require_jsx_runtime();
function ProductTile({ product, imageIndex = 0, showDescription = false, priority = false, className }) {
	const add = useCart((state) => state.add);
	const media = product.media[imageIndex] ?? product.media[0];
	const src = media ? media.type === "image" ? media.src : media.poster : posterOf(product);
	const alt = media?.alt ?? product.name;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: cn("flex h-full flex-col overflow-hidden rounded-3xl", groundClassName(product.ground), className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/products/$slug",
			params: { slug: product.slug },
			className: "block overflow-hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src,
				alt,
				width: 1200,
				height: 1600,
				loading: priority ? "eager" : "lazy",
				fetchPriority: priority ? "high" : "auto",
				className: "aspect-portrait w-full object-cover motion-safe:transition motion-safe:duration-500 hover:scale-105"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col gap-3 p-4 sm:p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium uppercase tracking-widest text-violet",
						children: product.scent
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-1 font-display text-2xl leading-tight",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/products/$slug",
							params: { slug: product.slug },
							children: product.name
						})
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Price, { ngn: product.priceNgn })]
				}),
				showDescription ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "line-clamp-3 text-sm leading-relaxed text-muted",
					children: product.description
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-auto flex items-center justify-between gap-3 pt-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: product.available ? "In stock" : "Unavailable"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "ink",
						disabled: !product.available,
						onClick: () => add(product.id, 1),
						"aria-label": `Add ${product.name} to bag`,
						children: "Add"
					})]
				})
			]
		})]
	});
}
//#endregion
export { ProductTile as t };
