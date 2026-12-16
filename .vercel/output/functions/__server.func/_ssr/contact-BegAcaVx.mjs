import { i as __toESM } from "../_runtime.mjs";
import { J as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { a as string, i as object, t as email } from "../_libs/zod.mjs";
import { d as brand } from "./router-CmZfmxJL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-BegAcaVx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var schema = object({
	name: string().trim().min(2, "Enter your name."),
	email: email("Enter a valid email address."),
	subject: string().trim().min(3, "Add a short subject."),
	message: string().trim().min(10, "Write at least a short message.")
});
function ContactPage() {
	const [values, setValues] = (0, import_react.useState)({
		name: "",
		email: "",
		subject: "",
		message: ""
	});
	const [errors, setErrors] = (0, import_react.useState)({});
	const [done, setDone] = (0, import_react.useState)(false);
	function set(key, value) {
		setValues((current) => ({
			...current,
			[key]: value
		}));
		setDone(false);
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
			setDone(false);
			return;
		}
		setErrors({});
		setDone(true);
		setValues({
			name: "",
			email: "",
			subject: "",
			message: ""
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "shell grid gap-12 pb-8 lg:grid-cols-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "lg:col-span-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-widest text-violet",
					children: "Contact"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 font-display text-5xl",
					children: "Come say hello."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-lg leading-relaxed text-muted",
					children: "Questions about a shade, an order, or delivery — reach Pout Haven directly. The form on this page does not send email until a service is connected."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-8 space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs uppercase tracking-widest text-violet",
							children: "Studio"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1",
							children: brand.location
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs uppercase tracking-widest text-violet",
							children: "WhatsApp"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: brand.whatsapp,
								className: "underline decoration-lavender underline-offset-4",
								children: brand.phoneDisplay
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs uppercase tracking-widest text-violet",
							children: "Instagram"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: brand.instagram,
								className: "underline decoration-lavender underline-offset-4",
								children: brand.instagramHandle
							})
						})] })
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit,
			noValidate: true,
			className: "space-y-4 rounded-3xl bg-lilac p-5 sm:p-8 lg:col-span-7",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Name",
					name: "name",
					value: values.name,
					error: errors.name,
					onChange: (value) => set("name", value),
					autoComplete: "name"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Email",
					name: "email",
					type: "email",
					value: values.email,
					error: errors.email,
					onChange: (value) => set("email", value),
					autoComplete: "email"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Subject",
					name: "subject",
					value: values.subject,
					error: errors.subject,
					onChange: (value) => set("subject", value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm",
					children: [
						"Message",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: "field-area mt-2",
							value: values.message,
							onChange: (event) => set("message", event.target.value),
							"aria-invalid": errors.message ? true : void 0
						}),
						errors.message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-sm text-magenta",
							children: errors.message
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: "inline-flex min-h-11 items-center rounded-full bg-violet px-5 text-sm font-medium text-paper",
					children: "Send message"
				}),
				done ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					role: "status",
					className: "text-sm",
					children: [
						"Thanks — the form checked out. It was not emailed. Message ",
						brand.instagramHandle,
						" or WhatsApp ",
						brand.phoneDisplay,
						" and it will actually arrive."
					]
				}) : null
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
export { ContactPage as component };
