//#region node_modules/.nitro/vite/services/ssr/assets/money-B2W3joYZ.js
var currencyCodes = [
	"NGN",
	"USD",
	"GBP",
	"EUR"
];
var currencyMeta = {
	NGN: {
		label: "Nigerian naira",
		symbol: "₦"
	},
	USD: {
		label: "US dollar",
		symbol: "$"
	},
	GBP: {
		label: "British pound",
		symbol: "£"
	},
	EUR: {
		label: "Euro",
		symbol: "€"
	}
};
/** Offline fallback captured 14 Dec 2026. Replaced when the live feed responds. */
var fallbackRates = {
	USD: 723e-6,
	GBP: 564e-6,
	EUR: 675e-6
};
function formatNgn(amount) {
	return `₦${Math.round(amount).toLocaleString("en-NG")}`;
}
function formatMoney(amountNgn, currency, rates) {
	if (currency === "NGN") return {
		label: formatNgn(amountNgn),
		estimate: false
	};
	const converted = amountNgn * rates[currency];
	return {
		label: new Intl.NumberFormat("en-US", {
			style: "currency",
			currency,
			maximumFractionDigits: 2
		}).format(converted),
		estimate: true
	};
}
//#endregion
export { formatNgn as a, formatMoney as i, currencyMeta as n, fallbackRates as r, currencyCodes as t };
