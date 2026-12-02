// Modules/Charte/resources/js/portail.js
var e = {
	fr: "Espace client",
	en: "Client area"
}, t = {
	fr: "Vos devis, factures et paiements, au même endroit.",
	en: "Your quotes, invoices and payments, all in one place."
};
function n(e) {
	return !!e?.classList?.contains("theme-czarchitecture");
}
function r(e, t) {
	return e[t] ?? e.fr;
}
function i(e) {
	let t = String(e ?? "").trim().toLowerCase().split(/[-_]/)[0];
	return /^[a-z]{2,3}$/.test(t) ? t : null;
}
// Modules/Charte/resources/js/init.js
window.InvoiceShelf.booting(() => {
	if (!n(document.body)) return;
	window.InvoiceShelf.addMessages({
		fr: { customers: { portal_access_text: t.fr } },
		en: { customers: { portal_access_text: t.en } }
	});
	let a = i(document.documentElement.lang);
	Object.defineProperty(window, "customer_page_title", {
		configurable: !0,
		get: () => r(e, a),
		set: () => {}
	}), a && a !== "en" && setTimeout(() => {
		window.InvoiceShelf.loadLanguage(a).catch(() => {});
	}, 0);
});
