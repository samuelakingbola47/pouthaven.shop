import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
import { r as fallbackRates } from "./money-B2W3joYZ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/rates-BLRWKts5.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var fetchRates_createServerFn_handler = createServerRpc({
	id: "0a2c9aa5ecc885a80be914ca564bef54a27b3e2c2160be4921225c4a354fccd8",
	name: "fetchRates",
	filename: "src/lib/rates.ts"
}, (opts) => fetchRates.__executeServer(opts));
var fetchRates = createServerFn({ method: "GET" }).handler(fetchRates_createServerFn_handler, async () => {
	try {
		const res = await fetch("https://open.er-api.com/v6/latest/NGN", { signal: AbortSignal.timeout(5e3) });
		if (!res.ok) return {
			rates: fallbackRates,
			live: false
		};
		const data = await res.json();
		const usd = data.rates?.USD;
		const gbp = data.rates?.GBP;
		const eur = data.rates?.EUR;
		if (data.result !== "success" || !usd || !gbp || !eur) return {
			rates: fallbackRates,
			live: false
		};
		return {
			rates: {
				USD: usd,
				GBP: gbp,
				EUR: eur
			},
			live: true
		};
	} catch {
		return {
			rates: fallbackRates,
			live: false
		};
	}
});
//#endregion
export { fetchRates_createServerFn_handler };
