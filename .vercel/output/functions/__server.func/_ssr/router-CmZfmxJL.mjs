import { i as __toESM } from "../_runtime.mjs";
import { J as require_jsx_runtime, _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, v as createFileRoute, x as useRouter, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { a as getCatalogItem, i as getBySlug, n as cn, t as Button } from "./button-Da0JatWS.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { a as formatNgn, i as formatMoney, n as currencyMeta, r as fallbackRates, t as currencyCodes } from "./money-B2W3joYZ.mjs";
import { a as Minus, i as Plus, n as TriangleAlert, o as Menu, r as ShoppingBag, s as Instagram, t as X } from "../_libs/lucide-react.mjs";
import { a as string, i as object, n as literal, o as union, r as number, t as email } from "../_libs/zod.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/brand-FYOHpGUC.js
var brand = {
	name: "Pout Haven",
	tagline: "Unleash your inner diva with our gloss",
	announcement: "Ijebu Ode · Nigeria-wide and international delivery",
	collection: "The Glossy Goodness Collection",
	instagram: "https://www.instagram.com/thepouthaven/",
	instagramHandle: "@thepouthaven",
	whatsapp: "https://wa.me/2348162831760",
	phoneDisplay: "+234 816 283 1760",
	location: "Ijebu Ode, Ogun State, Nigeria",
	logo: "/brand/logo.png",
	logoAlt: "Pout Haven logo"
};
function whatsappHref(text) {
	if (!text) return brand.whatsapp;
	return `${brand.whatsapp}?text=${encodeURIComponent(text)}`;
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-CmZfmxJL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
function resolveLines(lines) {
	return lines.flatMap((line) => {
		const item = getCatalogItem(line.id);
		if (!item) return [];
		return [{
			id: item.id,
			qty: line.qty,
			name: item.name,
			unit: item.priceNgn,
			total: item.priceNgn * line.qty
		}];
	});
}
function subtotalOf(lines) {
	return lines.reduce((sum, line) => sum + line.total, 0);
}
function orderMessage(lines, details) {
	const subtotal = subtotalOf(lines);
	const items = lines.length === 0 ? "No products selected yet." : lines.map((line) => `• ${line.name} × ${line.qty} — ${formatNgn(line.total)}`).join("\n");
	const extra = details ? [
		details.name ? `Name: ${details.name}` : "",
		details.phone ? `Phone: ${details.phone}` : "",
		details.email ? `Email: ${details.email}` : "",
		details.address ? `Address: ${details.address}` : "",
		[
			details.city,
			details.region,
			details.country
		].filter(Boolean).join(", ") ? `Place: ${[
			details.city,
			details.region,
			details.country
		].filter(Boolean).join(", ")}` : "",
		details.method ? `Delivery: ${details.method}` : ""
	].filter(Boolean).join("\n") : "";
	return [
		`Hello ${brand.name}, I would like to order:`,
		"",
		items,
		"",
		`Subtotal: ${formatNgn(subtotal)}`,
		"Delivery fee: to be confirmed",
		"Payment: not taken on the website yet",
		extra
	].filter((part) => part !== "").join("\n");
}
function useMounted() {
	const [mounted, setMounted] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setMounted(true), []);
	return mounted;
}
var useCurrency = create()(persist((set) => ({
	currency: "NGN",
	rates: fallbackRates,
	live: false,
	setCurrency: (currency) => set({ currency }),
	setRateInfo: (rates, live) => set({
		rates,
		live
	})
}), {
	name: "pouthaven-currency",
	partialize: (state) => ({ currency: state.currency })
}));
function CurrencySelect({ id }) {
	const mounted = useMounted();
	const currency = useCurrency((state) => state.currency);
	const setCurrency = useCurrency((state) => state.setCurrency);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "inline-flex min-h-11 items-center",
		htmlFor: id,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Currency"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
			id,
			className: "bg-transparent text-xs font-medium tracking-wider text-ink",
			value: mounted ? currency : "NGN",
			onChange: (event) => {
				const next = currencyCodes.find((code) => code === event.target.value);
				if (next) setCurrency(next);
			},
			children: currencyCodes.map((code) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
				value: code,
				children: [
					code,
					" ",
					currencyMeta[code].symbol,
					code === "NGN" ? "" : " est."
				]
			}, code))
		})]
	});
}
var schema = object({ email: email("Enter a valid email address.") });
function NewsletterForm({ tone = "light" }) {
	const [email, setEmail] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [done, setDone] = (0, import_react.useState)(false);
	function onSubmit(event) {
		event.preventDefault();
		const parsed = schema.safeParse({ email });
		if (!parsed.success) {
			setDone(false);
			setError(parsed.error.issues[0]?.message ?? "Enter a valid email address.");
			return;
		}
		setError("");
		setDone(true);
		setEmail("");
	}
	const inputClass = tone === "dark" ? "field border-white/20 bg-white/10 text-paper placeholder:text-paper/60" : "field";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit,
		noValidate: true,
		className: "space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3 sm:flex-row",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "sr-only",
						htmlFor: `newsletter-${tone}`,
						children: "Email address"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: `newsletter-${tone}`,
						type: "email",
						autoComplete: "email",
						inputMode: "email",
						placeholder: "Email address",
						value: email,
						onChange: (event) => {
							setEmail(event.target.value);
							setDone(false);
						},
						className: inputClass,
						"aria-invalid": error ? true : void 0,
						"aria-describedby": error || done ? `newsletter-note-${tone}` : void 0
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						variant: tone === "dark" ? "light" : "solid",
						children: "Subscribe"
					})
				]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				id: `newsletter-note-${tone}`,
				role: "alert",
				className: "text-sm text-magenta",
				children: error
			}) : null,
			done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				id: `newsletter-note-${tone}`,
				role: "status",
				className: "text-sm",
				children: "The form is working. A mailing service is not connected yet, so this email was not stored or sent."
			}) : null
		]
	});
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var fetchRates = createServerFn({ method: "GET" }).handler(createSsrRpc("0a2c9aa5ecc885a80be914ca564bef54a27b3e2c2160be4921225c4a354fccd8"));
function RateLoader() {
	const setRateInfo = useCurrency((state) => state.setRateInfo);
	(0, import_react.useEffect)(() => {
		let cancel = false;
		fetchRates().then((payload) => {
			if (!cancel) setRateInfo(payload.rates, payload.live);
		}).catch(() => void 0);
		return () => {
			cancel = true;
		};
	}, [setRateInfo]);
	return null;
}
function useMoney(amountNgn) {
	const mounted = useMounted();
	const currency = useCurrency((state) => state.currency);
	const rates = useCurrency((state) => state.rates);
	const live = useCurrency((state) => state.live);
	const code = mounted ? currency : "NGN";
	return {
		...formatMoney(amountNgn, code, rates),
		code,
		live,
		mounted
	};
}
function Price({ ngn, className, size = "sm" }) {
	const money = useMoney(ngn);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("tabular-nums", size === "lg" ? "font-display text-4xl" : "font-medium", className),
		children: [money.label, money.estimate ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "ml-1 align-super text-xs font-sans font-normal text-muted",
			children: "est."
		}) : null]
	});
}
function RateNote() {
	const mounted = useMounted();
	const currency = useCurrency((state) => state.currency);
	const live = useCurrency((state) => state.live);
	if (!mounted || currency === "NGN") return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "text-sm text-muted",
		children: [
			live ? "Shown with a live exchange rate and marked as an estimate." : "Shown with an offline estimate because the live rate could not be reached.",
			" ",
			"Pout Haven prices and charges stay in Nigerian naira."
		]
	});
}
function clampQty(qty) {
	return Math.max(1, Math.min(10, Math.round(qty)));
}
var useCart = create()(persist((set) => ({
	lines: [],
	open: false,
	add: (id, qty = 1) => set((state) => {
		const nextQty = clampQty(qty);
		return {
			lines: state.lines.find((line) => line.id === id) ? state.lines.map((line) => line.id === id ? {
				...line,
				qty: clampQty(line.qty + nextQty)
			} : line) : [...state.lines, {
				id,
				qty: nextQty
			}],
			open: true
		};
	}),
	setQty: (id, qty) => set((state) => ({ lines: qty < 1 ? state.lines.filter((line) => line.id !== id) : state.lines.map((line) => line.id === id ? {
		...line,
		qty: clampQty(qty)
	} : line) })),
	remove: (id) => set((state) => ({ lines: state.lines.filter((line) => line.id !== id) })),
	clear: () => set({ lines: [] }),
	setOpen: (open) => set({ open })
}), {
	name: "pouthaven-cart",
	partialize: (state) => ({ lines: state.lines })
}));
var nav = [
	{
		to: "/",
		label: "Home"
	},
	{
		to: "/shop",
		label: "Shop"
	},
	{
		to: "/our-story",
		label: "Our Story"
	},
	{
		to: "/contact",
		label: "Contact"
	}
];
function WhatsAppIcon({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		className,
		"aria-hidden": "true",
		fill: "currentColor",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20.5 3.5A11 11 0 0 0 2.1 16.8L1 22.5l5.9-1.1A11 11 0 0 0 12 23a11 11 0 0 0 8.5-19.5zM12 21a9 9 0 0 1-4.6-1.3l-.3-.2-3.5.6.7-3.4-.2-.3A9 9 0 1 1 12 21zm4.7-6.7c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.8c-.1.2-.3.2-.5.1a7.4 7.4 0 0 1-3.6-3.1c-.2-.3 0-.4.1-.6l.5-.6.2-.4c0-.1 0-.3-.1-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.8 4.8 0 0 0 1 2.6 11 11 0 0 0 4.2 3.7c.6.2 1 .4 1.4.5a3.3 3.3 0 0 0 1.6.1 2.5 2.5 0 0 0 1.7-1.1 2 2 0 0 0 .1-1.2c-.1-.1-.2-.2-.4-.3z" })
	});
}
function useDialogLock(open, onClose) {
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const previous = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const onKey = (event) => {
			if (event.key === "Escape") onClose();
		};
		document.addEventListener("keydown", onKey);
		return () => {
			document.body.style.overflow = previous;
			document.removeEventListener("keydown", onKey);
		};
	}, [open, onClose]);
}
var useMenuStore = create((set) => ({
	open: false,
	setOpen: (open) => set({ open })
}));
function SiteChrome({ children }) {
	const path = useRouterState({ select: (state) => state.location.pathname });
	const cartOpen = useCart((state) => state.open);
	const setCartOpen = useCart((state) => state.setOpen);
	const menu = useMenuStore((state) => state.open);
	const setMenu = useMenuStore((state) => state.setOpen);
	(0, import_react.useEffect)(() => {
		setMenu(false);
		setCartOpen(false);
	}, [
		path,
		setCartOpen,
		setMenu
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-paper text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RateLoader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#main",
				className: "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-paper focus:px-4 focus:py-2",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Announcement, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {
				path,
				onMenu: () => {
					setCartOpen(false);
					setMenu(true);
				},
				onCart: () => {
					setMenu(false);
					setCartOpen(true);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				id: "main",
				className: "pt-32",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MobileNav, {
				open: menu,
				onClose: () => setMenu(false),
				path
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartDrawer, {
				open: cartOpen,
				onClose: () => setCartOpen(false)
			})
		]
	});
}
function Announcement() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-x-0 top-0 z-40 bg-ink text-paper",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-4 py-2 text-center text-xs tracking-wide",
			children: brand.announcement
		})
	});
}
function Header({ path, onMenu, onCart }) {
	const mounted = useMounted();
	const lines = useCart((state) => state.lines);
	const count = mounted ? lines.reduce((sum, line) => sum + line.qty, 0) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "pointer-events-none fixed inset-x-0 top-9 z-40 px-3 pt-3 sm:px-5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pointer-events-auto mx-auto flex max-w-6xl items-center gap-3 rounded-full border border-line bg-paper/95 px-3 py-2 shadow-lg backdrop-blur-md",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex shrink-0 items-center gap-2 pr-1",
					"aria-label": "Pout Haven home",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: brand.logo,
						alt: "",
						width: 44,
						height: 44,
						className: "h-11 w-11 rounded-full"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hidden font-display text-lg leading-none sm:inline",
						children: "Pout Haven"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "mx-auto hidden items-center gap-6 lg:flex",
					"aria-label": "Primary",
					children: nav.map((item) => {
						const active = item.to === "/" ? path === "/" : path === item.to || item.to === "/shop" && path.startsWith("/products");
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: item.to,
							className: cn("text-sm tracking-wide hover:text-violet", active ? "text-violet" : "text-ink"),
							"aria-current": active ? "page" : void 0,
							children: item.label
						}, item.to);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ml-auto flex items-center gap-1 sm:gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden sm:inline",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CurrencySelect, { id: "header-currency" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onCart,
							className: "relative inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-lilac",
							"aria-label": `Open bag, ${count} ${count === 1 ? "item" : "items"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-5 w-5" }), count > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute right-1 top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-violet px-1 text-xs text-paper tabular-nums",
								children: count
							}) : null]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onMenu,
							className: "inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-lilac lg:hidden",
							"aria-label": "Open menu",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-5 w-5" })
						})
					]
				})
			]
		})
	});
}
function MobileNav({ open, onClose, path }) {
	const panelRef = (0, import_react.useRef)(null);
	useDialogLock(open, onClose);
	(0, import_react.useEffect)(() => {
		if (open) panelRef.current?.querySelector("button")?.focus();
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("fixed inset-0 z-50", open ? "" : "pointer-events-none"),
		inert: !open,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-label": "Close menu",
			className: cn("absolute inset-0 bg-ink/40 motion-safe:transition-opacity", open ? "opacity-100" : "opacity-0"),
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref: panelRef,
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Menu",
			className: cn("absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-paper shadow-lg motion-safe:transition-transform motion-safe:duration-300", open ? "translate-x-0" : "translate-x-full"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between px-5 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: brand.logo,
						alt: brand.logoAlt,
						className: "h-12 w-12 rounded-full"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-lilac",
						"aria-label": "Close menu",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "flex flex-1 flex-col gap-1 px-5",
					"aria-label": "Mobile",
					children: nav.map((item) => {
						const active = item.to === "/" ? path === "/" : path === item.to || item.to === "/shop" && path.startsWith("/products");
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: item.to,
							className: cn("border-b border-line py-4 font-display text-3xl", active ? "text-violet" : "text-ink"),
							children: item.label
						}, item.to);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 px-5 py-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CurrencySelect, { id: "drawer-currency" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: brand.instagram,
							className: "inline-flex h-11 w-11 items-center justify-center rounded-full bg-lilac",
							"aria-label": "Instagram",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: brand.whatsapp,
							className: "inline-flex h-11 w-11 items-center justify-center rounded-full bg-lilac",
							"aria-label": "WhatsApp",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, { className: "h-5 w-5" })
						})]
					})]
				})
			]
		})]
	});
}
function CartDrawer({ open, onClose }) {
	const panelRef = (0, import_react.useRef)(null);
	const mounted = useMounted();
	const lines = useCart((state) => state.lines);
	const setQty = useCart((state) => state.setQty);
	const remove = useCart((state) => state.remove);
	const resolved = mounted ? resolveLines(lines) : [];
	const subtotal = subtotalOf(resolved);
	useDialogLock(open, onClose);
	(0, import_react.useEffect)(() => {
		if (open) panelRef.current?.querySelector("button")?.focus();
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("fixed inset-0 z-50", open ? "" : "pointer-events-none"),
		inert: !open,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: cn("absolute inset-0 bg-ink/40 motion-safe:transition-opacity", open ? "opacity-100" : "opacity-0"),
			"aria-label": "Close bag",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref: panelRef,
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Shopping bag",
			className: cn("absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-paper shadow-lg motion-safe:transition-transform motion-safe:duration-300", open ? "translate-x-0" : "translate-x-full"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between border-b border-line px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: "Your bag"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-lilac",
					"aria-label": "Close bag",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
				})]
			}), resolved.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-1 flex-col items-start justify-center gap-4 px-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-3xl",
						children: "Nothing in here yet."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "The Glossy Goodness Collection is waiting."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "solid",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/shop",
							onClick: onClose,
							children: "Shop gloss"
						})
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex-1 space-y-4 overflow-y-auto px-5 py-4",
				children: resolved.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex gap-3 border-b border-line pb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: line.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Price, {
								ngn: line.unit,
								className: "text-sm text-muted"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "inline-flex h-11 w-11 items-center justify-center rounded-full border border-line",
										"aria-label": `Decrease ${line.name}`,
										onClick: () => setQty(line.id, line.qty - 1),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "h-4 w-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "w-6 text-center tabular-nums",
										children: line.qty
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "inline-flex h-11 w-11 items-center justify-center rounded-full border border-line",
										"aria-label": `Increase ${line.name}`,
										onClick: () => setQty(line.id, line.qty + 1),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "ml-auto text-sm text-muted underline-offset-2 hover:text-ink hover:underline",
										onClick: () => remove(line.id),
										children: "Remove"
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Price, { ngn: line.total })]
				}, line.id))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3 border-t border-line px-5 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-muted",
							children: "Subtotal"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Price, { ngn: subtotal })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: "Delivery is confirmed at the next step. Not charged yet."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "solid",
						className: "w-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/checkout",
							onClick: onClose,
							children: "Checkout"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "ghost",
						className: "w-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: whatsappHref(orderMessage(resolved)),
							children: "Order on WhatsApp"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "w-full py-2 text-sm text-muted",
						children: "Continue shopping"
					})
				]
			})] })]
		})]
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "mt-20 border-t border-line",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "shell grid gap-10 py-14 md:grid-cols-12",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: brand.logo,
							alt: brand.logoAlt,
							className: "h-16 w-16 rounded-full"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-xs font-display text-2xl leading-snug",
							children: brand.tagline
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: brand.instagram,
								className: "inline-flex h-11 w-11 items-center justify-center rounded-full bg-lilac",
								"aria-label": "Instagram",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: brand.whatsapp,
								className: "inline-flex h-11 w-11 items-center justify-center rounded-full bg-lilac",
								"aria-label": "WhatsApp",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, { className: "h-5 w-5" })
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium uppercase tracking-widest text-violet",
						children: "Visit"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 space-y-2 text-sm",
						children: nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: item.to,
							className: "hover:text-violet",
							children: item.label
						}) }, item.to))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium uppercase tracking-widest text-violet",
							children: "Care"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed text-muted",
							children: brand.location
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: brand.whatsapp,
								className: "hover:text-violet",
								children: brand.phoneDisplay
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CurrencySelect, { id: "footer-currency" })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium uppercase tracking-widest text-violet",
							children: "The list"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted",
							children: "Stay in the loop. Keep your pout happy."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewsletterForm, {})
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "shell py-4 text-xs text-muted",
				children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" Pout Haven. All rights reserved."
				]
			})
		})]
	});
}
var styles_default = "/assets/styles-C6zLgP-C.css";
var fontHref = "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,520;0,9..144,640;1,9..144,520&family=Outfit:wght@300;400;500;600&display=swap";
var Route$6 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Pout Haven" },
			{
				name: "description",
				content: "Pout Haven — playful, feminine lip essentials from Ijebu Ode. Unleash your inner diva with our gloss."
			},
			{
				name: "theme-color",
				content: "#5423A5"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: fontHref
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: RootComponent,
	notFoundComponent: NotFound
});
function RootComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteChrome, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	});
}
function NotFound() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "shell py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium uppercase tracking-widest text-violet",
				children: "404"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-display text-5xl",
				children: "This page isn’t in the collection."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-md text-muted",
				children: "The link may be old. The gloss is still in the shop."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/shop",
				className: "mt-6 inline-flex min-h-11 items-center rounded-full bg-violet px-5 text-sm text-paper",
				children: "Shop the collection"
			})
		]
	});
}
var $$splitComponentImporter$5 = () => import("./routes-DQ0-KFLk.mjs");
var Route$5 = createFileRoute("/")({
	head: () => ({ meta: [{ title: "Pout Haven — Unleash your inner diva" }, {
		name: "description",
		content: "Hydrating lip oil and gloss from Pout Haven in Ijebu Ode. The Glossy Goodness Collection."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./checkout-PCC1PFhg.mjs");
var Route$4 = createFileRoute("/checkout")({
	head: () => ({ meta: [{ title: "Checkout — Pout Haven" }, {
		name: "description",
		content: "Checkout for Pout Haven. Payment is not connected yet."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
object({
	name: string().trim().min(2, "Enter your name."),
	email: email("Enter a valid email address."),
	phone: string().trim().min(7, "Enter a phone number."),
	country: string().min(2, "Choose a country."),
	region: string().trim().min(2, "Enter a state or region."),
	city: string().trim().min(2, "Enter a city."),
	address: string().trim().min(5, "Enter a street address."),
	note: string().trim().max(400)
});
var $$splitComponentImporter$3 = () => import("./contact-BegAcaVx.mjs");
var Route$3 = createFileRoute("/contact")({
	head: () => ({ meta: [{ title: "Contact — Pout Haven" }, {
		name: "description",
		content: "Contact Pout Haven in Ijebu Ode on Instagram or WhatsApp."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
object({
	name: string().trim().min(2, "Enter your name."),
	email: email("Enter a valid email address."),
	subject: string().trim().min(3, "Add a short subject."),
	message: string().trim().min(10, "Write at least a short message.")
});
var $$splitComponentImporter$2 = () => import("./our-story-BhQBV3-g.mjs");
var Route$2 = createFileRoute("/our-story")({
	head: () => ({ meta: [{ title: "Our Story — Pout Haven" }, {
		name: "description",
		content: "Pout Haven makes playful, feminine lip essentials in Ijebu Ode, Ogun State."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./shop-CeNnPpJL.mjs");
var Route$1 = createFileRoute("/shop")({
	head: () => ({ meta: [{ title: "Shop — Pout Haven" }, {
		name: "description",
		content: "Shop The Glossy Goodness Collection: hydrating lip oil and four Pout Haven glosses."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("../_slug-D270N89t.mjs");
var Route = createFileRoute("/products/$slug")({
	head: ({ params }) => ({ meta: [{ title: `${titleFromSlug(params.slug)} — Pout Haven` }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
function titleFromSlug(slug) {
	return getBySlug(slug)?.name ?? "Product";
}
var rootRouteChildren = {
	IndexRoute: Route$5.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$6
	}),
	CheckoutRoute: Route$4.update({
		id: "/checkout",
		path: "/checkout",
		getParentRoute: () => Route$6
	}),
	ContactRoute: Route$3.update({
		id: "/contact",
		path: "/contact",
		getParentRoute: () => Route$6
	}),
	OurStoryRoute: Route$2.update({
		id: "/our-story",
		path: "/our-story",
		getParentRoute: () => Route$6
	}),
	ShopRoute: Route$1.update({
		id: "/shop",
		path: "/shop",
		getParentRoute: () => Route$6
	}),
	ProductsSlugRoute: Route.update({
		id: "/products/$slug",
		path: "/products/$slug",
		getParentRoute: () => Route$6
	})
};
var routeTree = Route$6._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { RateNote as a, orderMessage as c, brand as d, whatsappHref as f, Price as i, resolveLines as l, Route as n, NewsletterForm as o, useCart as r, useMounted as s, router_exports as t, subtotalOf as u };
