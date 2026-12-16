import { i as __toESM } from "../_runtime.mjs";
import { J as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { l as products, n as cn } from "./button-Da0JatWS.mjs";
import { d as brand } from "./router-CmZfmxJL.mjs";
import { t as ProductTile } from "./product-tile-D7ZK-VFQ.mjs";
import { i as shopFaqs } from "./places-BVNIy3Nu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shop-CeNnPpJL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var filters = [
	{
		id: "all",
		label: "All"
	},
	{
		id: "lip-oil",
		label: "Lip oil"
	},
	{
		id: "gloss",
		label: "Gloss"
	}
];
function ShopPage() {
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [sort, setSort] = (0, import_react.useState)("featured");
	const visible = (0, import_react.useMemo)(() => {
		const copy = [...products.filter((product) => filter === "all" || product.category === filter)];
		if (sort === "price-asc") copy.sort((a, b) => a.priceNgn - b.priceNgn);
		if (sort === "price-desc") copy.sort((a, b) => b.priceNgn - a.priceNgn);
		if (sort === "name") copy.sort((a, b) => a.name.localeCompare(b.name));
		return copy;
	}, [filter, sort]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "shell pb-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-widest text-violet",
					children: brand.collection
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid gap-6 lg:grid-cols-12 lg:items-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-5xl leading-tight sm:text-6xl lg:col-span-7",
						children: "Glossy Goodness"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg leading-relaxed text-muted lg:col-span-5",
						children: "Hydrating, tinted, made to layer with a liner or wear alone. Five products, real photographs, prices in naira."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						role: "group",
						"aria-label": "Filter products",
						children: filters.map((item) => {
							const active = filter === item.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-pressed": active,
								onClick: () => setFilter(item.id),
								className: cn("min-h-11 rounded-full px-4 text-sm", active ? "bg-ink text-paper" : "bg-lilac text-ink"),
								children: item.label
							}, item.id);
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2 text-sm text-muted",
						children: ["Sort", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: "field min-h-11 w-auto",
							value: sort,
							onChange: (event) => setSort(event.target.value),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "featured",
									children: "Featured"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "price-asc",
									children: "Price, low to high"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "price-desc",
									children: "Price, high to low"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "name",
									children: "Name"
								})
							]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-sm text-muted",
					children: [
						visible.length,
						" ",
						visible.length === 1 ? "product" : "products"
					]
				})
			]
		}),
		visible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "shell pb-16",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-3xl",
				children: "Nothing in this filter."
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "shell grid gap-x-5 gap-y-10 pb-16 md:grid-cols-2",
			children: visible.map((product, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: index % 2 === 1 ? "md:mt-16" : void 0,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductTile, {
					product,
					showDescription: true,
					priority: index === 0
				})
			}, product.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "shell pb-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-cream px-6 py-10 sm:px-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium uppercase tracking-widest text-violet",
						children: "Good to know"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-display text-4xl",
						children: "Lip care, answered"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 divide-y divide-line",
						children: shopFaqs.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
							className: "group py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
								className: "flex cursor-pointer list-none items-center justify-between gap-4 font-medium",
								children: [item.q, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-violet",
									"aria-hidden": "true",
									children: "+"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 max-w-2xl text-sm leading-relaxed text-muted",
								children: item.a
							})]
						}, item.q))
					})
				]
			})
		})
	] });
}
//#endregion
export { ShopPage as component };
