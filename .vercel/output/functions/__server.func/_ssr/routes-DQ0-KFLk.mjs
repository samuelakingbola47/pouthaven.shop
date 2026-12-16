import { J as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as getProduct, r as collectionImage, t as Button } from "./button-Da0JatWS.mjs";
import { d as brand, i as Price, o as NewsletterForm } from "./router-CmZfmxJL.mjs";
import { t as ProductTile } from "./product-tile-D7ZK-VFQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DQ0-KFLk.js
var import_jsx_runtime = require_jsx_runtime();
function requireProduct(id) {
	const product = getProduct(id);
	if (!product) throw new Error(`Missing product ${id}`);
	return product;
}
function Home() {
	const oil = requireProduct("hydrating-lip-oil");
	const pink = requireProduct("pink-crush");
	const red = requireProduct("strawberry-pop");
	const clear = requireProduct("clear-glaze");
	const chocolate = requireProduct("chocolate-gloss");
	const loop = [
		oil,
		pink,
		red,
		clear,
		chocolate
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "shell grid items-end gap-8 pb-8 lg:grid-cols-12 lg:gap-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:col-span-5 lg:pb-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium uppercase tracking-widest text-violet",
						children: "Lip essentials · Ijebu Ode"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "mt-4 font-display text-5xl leading-tight sm:text-6xl lg:text-7xl",
						children: [
							"Unleash your inner ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "italic text-magenta",
								children: "diva"
							}),
							" with our gloss"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-md text-lg leading-relaxed text-muted",
						children: "A strawberry lip oil and four glosses, photographed as they really are. Playful, feminine, and made to be worn."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-7 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/shop",
								children: "Shop the collection"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "ghost",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/our-story",
								children: "Our story"
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-6 text-sm text-muted",
						children: [brand.location, " · Nigeria-wide and international"]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:col-span-7",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/products/$slug",
					params: { slug: oil.slug },
					className: "relative block overflow-hidden rounded-3xl bg-lilac",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/products/lip-oil-hand.jpg",
						alt: "A hand holding a clear roller bottle of Pout Haven hydrating lip oil",
						width: 1200,
						height: 1600,
						fetchPriority: "high",
						className: "aspect-portrait w-full object-cover sm:aspect-auto sm:max-h-screen"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 rounded-2xl bg-paper/95 p-4 sm:right-auto sm:max-w-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-xs uppercase tracking-widest text-violet",
							children: "Start here"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block font-display text-2xl",
							children: "Hydrating Lip Oil"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-medium",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Price, { ngn: oil.priceNgn })
						})]
					})]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-hidden border-y border-line py-3",
			"aria-hidden": "true",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "ph-marquee flex w-max",
				children: [0, 1].map((copy) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "px-4 text-xs font-medium uppercase tracking-widest text-muted",
					children: [loop.map((product) => product.name).join("  ·  "), "  ·  "]
				}, copy))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "shell py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium uppercase tracking-widest text-violet",
						children: brand.collection
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-display text-4xl sm:text-5xl",
						children: "Five ways to wear it."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/shop",
					className: "text-sm font-medium text-violet",
					children: "View the shop"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-4 lg:grid-cols-12",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductTile, {
						product: pink,
						showDescription: true,
						priority: true,
						className: "lg:col-span-7"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 lg:col-span-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductTile, { product: red }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductTile, { product: chocolate })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductTile, {
						product: clear,
						imageIndex: 2,
						showDescription: true,
						className: "lg:col-span-7"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductTile, {
						product: oil,
						className: "lg:col-span-5"
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-blush",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "shell grid gap-6 py-16 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					["Hydrating, in their words", "The oil is described as nourishing and soothing. The glosses are described as moisturizing or extra hydrating. No extra clinical claims."],
					["A scent, when they named one", "Strawberry on the oil and Strawberry Pop. Vanilla on Pink Crush. Chocolate on Chocolate Gloss. Clear Glaze’s scent is not stated yet."],
					["From clear to deep", "Clear Glaze for an everyday layer. Pink, red, and a brown shade the brand calls melanin-friendly."],
					["Sent from Ijebu Ode", "Nigeria-wide delivery, with a provisional window of 2–5 days and up to 7 days nationwide. International shipping is offered; fees are still to be confirmed."]
				].map(([title, body]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-3xl bg-paper p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-2xl",
						children: title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed text-muted",
						children: body
					})]
				}, title))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "shell grid items-center gap-10 py-16 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: collectionImage.src,
				alt: collectionImage.alt,
				width: 1200,
				height: 1600,
				className: "aspect-portrait w-full rounded-3xl object-cover"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-widest text-violet",
					children: "The brand"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 font-display text-4xl sm:text-5xl",
					children: "Gloss, as a small daily ritual."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-lg leading-relaxed text-muted",
					children: "Pout Haven is a lip-essentials brand in Ijebu Ode. The mood is confident, feminine and playful — approachable rather than stiff. The longer story of who started it is still the brand’s to tell."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/our-story",
						children: "Read our story"
					})
				})
			] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "shell pb-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-lilac px-6 py-12 sm:px-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium uppercase tracking-widest text-violet",
						children: "Reviews"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 max-w-xl font-display text-4xl",
						children: "Loved out loud — when the words are real."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-xl text-muted",
						children: "No customer reviews have been supplied yet. This space will hold them with names attached. We are not filling it with invented quotes or star ratings."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: brand.instagram,
						className: "mt-6 inline-flex text-sm font-medium text-violet",
						children: [
							"See ",
							brand.instagramHandle,
							" on Instagram"
						]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "shell py-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-3xl bg-ink px-6 py-12 text-paper sm:px-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-8 lg:grid-cols-2 lg:items-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium uppercase tracking-widest text-lavender",
							children: "The list"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 font-display text-4xl sm:text-5xl",
							children: "Stay in the loop. Keep your pout happy."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-md text-paper/80",
							children: "New shades, restocks and notes from Ijebu Ode. A mailing service is not connected yet, so subscribing here only checks the form."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewsletterForm, { tone: "dark" })]
				})
			})
		})
	] });
}
//#endregion
export { Home as component };
