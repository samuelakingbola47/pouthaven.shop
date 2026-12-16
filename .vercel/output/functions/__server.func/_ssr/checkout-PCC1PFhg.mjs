import { i as __toESM } from "../_runtime.mjs";
import { J as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { t as Button } from "./button-Da0JatWS.mjs";
import { a as formatNgn } from "./money-B2W3joYZ.mjs";
import { a as string, i as object, t as email } from "../_libs/zod.mjs";
import { a as RateNote, c as orderMessage, f as whatsappHref, i as Price, l as resolveLines, r as useCart, s as useMounted, u as subtotalOf } from "./router-CmZfmxJL.mjs";
import { n as deliveryCopy, r as nigerianStates, t as countries } from "./places-BVNIy3Nu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/checkout-PCC1PFhg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var schema = object({
	name: string().trim().min(2, "Enter your name."),
	email: email("Enter a valid email address."),
	phone: string().trim().min(7, "Enter a phone number."),
	country: string().min(2, "Choose a country."),
	region: string().trim().min(2, "Enter a state or region."),
	city: string().trim().min(2, "Enter a city."),
	address: string().trim().min(5, "Enter a street address."),
	note: string().trim().max(400)
});
var empty = {
	name: "",
	email: "",
	phone: "",
	country: "Nigeria",
	region: "",
	city: "",
	address: "",
	note: ""
};
function CheckoutPage() {
	const mounted = useMounted();
	const lines = useCart((state) => state.lines);
	const resolved = (0, import_react.useMemo)(() => mounted ? resolveLines(lines) : [], [mounted, lines]);
	const subtotal = subtotalOf(resolved);
	const [values, setValues] = (0, import_react.useState)(empty);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [whatsapp, setWhatsapp] = (0, import_react.useState)("");
	if (!mounted) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "shell py-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted",
			children: "Loading your bag…"
		})
	});
	if (resolved.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "shell max-w-xl py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-5xl",
				children: "Your bag is empty."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-muted",
				children: "Add a gloss before checkout. Nothing is reserved."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/shop",
					children: "Shop the collection"
				})
			})
		]
	});
	const nigeria = values.country === "Nigeria";
	const method = nigeria ? deliveryCopy.nigeria : deliveryCopy.international;
	function set(key, value) {
		setValues((current) => ({
			...current,
			[key]: value
		}));
		setWhatsapp("");
	}
	function onSubmit(event) {
		event.preventDefault();
		const parsed = schema.safeParse(values);
		if (!parsed.success) {
			const next = {};
			for (const issue of parsed.error.issues) {
				const key = issue.path[0];
				if (typeof key === "string" && !next[key]) next[key] = issue.message;
			}
			setErrors(next);
			setWhatsapp("");
			return;
		}
		setErrors({});
		const href = whatsappHref(orderMessage(resolved, {
			name: parsed.data.name,
			email: parsed.data.email,
			phone: parsed.data.phone,
			address: [parsed.data.address, parsed.data.note].filter(Boolean).join(" · "),
			city: parsed.data.city,
			region: parsed.data.region,
			country: parsed.data.country,
			method: method.label
		}));
		setWhatsapp(href);
		window.open(href, "_blank", "noopener,noreferrer");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "shell grid gap-10 pb-8 lg:grid-cols-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit,
			noValidate: true,
			className: "space-y-8 lg:col-span-7",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium uppercase tracking-widest text-violet",
						children: "Checkout"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-display text-5xl",
						children: "Delivery details"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-muted",
						children: "Payment is not connected. This page does not charge a card or confirm an order."
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "font-display text-2xl",
							children: "Contact"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Full name",
							name: "name",
							value: values.name,
							error: errors.name,
							autoComplete: "name",
							onChange: (value) => set("name", value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Email",
							name: "email",
							type: "email",
							value: values.email,
							error: errors.email,
							autoComplete: "email",
							onChange: (value) => set("email", value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Phone",
							name: "phone",
							type: "tel",
							value: values.phone,
							error: errors.phone,
							autoComplete: "tel",
							onChange: (value) => set("phone", value)
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "font-display text-2xl",
							children: "Address"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm",
							children: ["Country", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								className: "field mt-2",
								value: values.country,
								autoComplete: "country-name",
								onChange: (event) => {
									set("country", event.target.value);
									set("region", "");
								},
								children: countries.map((country) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: country }, country))
							})]
						}),
						nigeria ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm",
							children: [
								"State",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									className: "field mt-2",
									value: values.region,
									onChange: (event) => set("region", event.target.value),
									"aria-invalid": errors.region ? true : void 0,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "Select a state"
									}), nigerianStates.map((state) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: state }, state))]
								}),
								errors.region ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-sm text-magenta",
									children: errors.region
								}) : null
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "State or region",
							name: "region",
							value: values.region,
							error: errors.region,
							autoComplete: "address-level1",
							onChange: (value) => set("region", value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "City",
							name: "city",
							value: values.city,
							error: errors.city,
							autoComplete: "address-level2",
							onChange: (value) => set("city", value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Street address",
							name: "address",
							value: values.address,
							error: errors.address,
							autoComplete: "street-address",
							onChange: (value) => set("address", value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-sm",
							children: [
								"Delivery note ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted",
									children: "(optional)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									className: "field-area mt-2",
									value: values.note,
									onChange: (event) => set("note", event.target.value)
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "rounded-3xl bg-cream p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "font-display text-2xl",
							children: "Delivery"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 font-medium",
							children: method.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-muted",
							children: method.detail
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm",
							children: ["Fee: ", method.fee]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm text-muted",
							children: [
								"Ships from ",
								deliveryCopy.origin,
								"."
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "rounded-3xl border border-line p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "font-display text-2xl",
							children: "Payment"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed text-muted",
							children: "Checkout UI is in place. A payment provider — Paystack or similar — is not connected, so there is no pay button and no success screen. Nothing is charged."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm",
							children: "You can send this order on WhatsApp. That is a message, not a paid order."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					children: "Send this order on WhatsApp"
				}),
				whatsapp ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					role: "status",
					className: "text-sm",
					children: [
						"WhatsApp should have opened. If it didn’t,",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: whatsapp,
							className: "text-violet underline",
							children: "open the message"
						}),
						". Payment has not been taken."
					]
				}) : null
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "h-fit rounded-3xl bg-lilac p-5 lg:col-span-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl",
					children: "Order summary"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 space-y-3",
					children: resolved.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-start justify-between gap-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [line.name, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted",
							children: [" × ", line.qty]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Price, { ngn: line.total })]
					}, line.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-5 space-y-2 border-t border-line pt-4 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Subtotal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Price, { ngn: subtotal }) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Delivery" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: "To be confirmed" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between font-medium",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Total due now" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: [formatNgn(0), " — payment pending"] })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RateNote, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-xs leading-relaxed text-muted",
					children: "The subtotal is shown for reference. Because payment is not connected, the amount due on this website is zero."
				})
			]
		})]
	});
}
function Field({ label, name, value, error, onChange, type = "text", autoComplete }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block text-sm",
		htmlFor: name,
		children: [
			label,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id: name,
				name,
				type,
				autoComplete,
				value,
				onChange: (event) => onChange(event.target.value),
				className: "field mt-2",
				"aria-invalid": error ? true : void 0
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-1 block text-sm text-magenta",
				children: error
			}) : null
		]
	});
}
//#endregion
export { CheckoutPage as component };
