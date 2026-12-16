import { i as __toESM } from "./_runtime.mjs";
import { J as require_jsx_runtime, b as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { n as require_react } from "./_libs/@radix-ui/react-compose-refs+[...].mjs";
import { i as getBySlug, t as Button, u as relatedProducts } from "./_ssr/button-Da0JatWS.mjs";
import { a as RateNote, i as Price, n as Route, r as useCart } from "./_ssr/router-CmZfmxJL.mjs";
import { t as ProductTile } from "./_ssr/product-tile-D7ZK-VFQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-D270N89t.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProductPage() {
	const { slug } = Route.useParams();
	const item = getBySlug(slug);
	if (!item || item.kind !== "single") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "shell py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl",
			children: "That product isn’t in the collection."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/shop",
			className: "mt-4 inline-block text-violet",
			children: "Back to the shop"
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductView, { product: item });
}
function ProductView({ product }) {
	const [active, setActive] = (0, import_react.useState)(0);
	const [qty, setQty] = (0, import_react.useState)(1);
	const add = useCart((state) => state.add);
	const media = product.media[active] ?? product.media[0];
	const related = relatedProducts(product.id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "shell pb-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/shop",
						className: "hover:text-violet",
						children: "Shop"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						children: " / "
					}),
					product.name
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-10 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-7",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gallery, { media }), product.media.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex gap-2",
						children: product.media.map((entry, index) => {
							const src = entry.type === "image" ? entry.src : entry.poster;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setActive(index),
								className: `h-20 w-16 overflow-hidden rounded-xl border ${index === active ? "border-violet" : "border-line"}`,
								"aria-label": entry.type === "video" ? "Play product clip" : `Photo ${index + 1}`,
								"aria-current": index === active,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src,
									alt: "",
									className: "h-full w-full object-cover"
								})
							}, entry.src);
						})
					}) : null]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium uppercase tracking-widest text-violet",
							children: product.collection
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-2 font-display text-5xl",
							children: product.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Price, {
								ngn: product.priceNgn,
								size: "lg"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RateNote, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 text-lg leading-relaxed",
							children: product.description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted",
							children: product.available ? "In stock" : "Currently unavailable"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex flex-wrap items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 text-sm",
								children: ["Qty", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									className: "field w-auto",
									value: qty,
									onChange: (event) => setQty(Number(event.target.value)),
									"aria-label": "Quantity",
									children: Array.from({ length: 10 }, (_, index) => index + 1).map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value,
										children: value
									}, value))
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								disabled: !product.available,
								onClick: () => add(product.id, qty),
								children: "Add to bag"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "mt-8 rounded-3xl bg-lilac p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl",
									children: "Details"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted",
									children: "Lines marked “To be confirmed” are placeholders. They are not ingredient or clinical claims."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
									className: "mt-4 space-y-3",
									children: product.specs.map((spec) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-baseline justify-between gap-4 border-b border-line/80 pb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-sm text-muted",
											children: spec.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: `text-right text-sm ${spec.confirmed ? "" : "italic text-muted"}`,
											children: spec.value
										})]
									}, spec.label))
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl",
					children: "Also in the collection"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
					children: related.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductTile, { product: item }, item.id))
				})]
			})
		]
	});
}
function Gallery({ media }) {
	if (!media) return null;
	if (media.type === "video") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
		controls: true,
		playsInline: true,
		poster: media.poster,
		className: "aspect-portrait w-full rounded-3xl bg-lilac object-cover",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("source", {
			src: media.src,
			type: "video/mp4"
		})
	}, media.src);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: media.src,
		alt: media.alt,
		width: 1200,
		height: 1600,
		className: "aspect-portrait w-full rounded-3xl object-cover"
	}, media.src);
}
//#endregion
export { ProductPage as component };
