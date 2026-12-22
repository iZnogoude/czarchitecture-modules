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
function r(e) {
	return !!e?.classList?.contains("theme-czarchitecture-gestion");
}
function i(e) {
	e.querySelectorAll("link[rel~=\"icon\"], link[rel=\"mask-icon\"]").forEach((e) => e.remove());
	let t = e.createElement("link");
	t.rel = "icon", t.type = "image/svg+xml", t.href = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%3E%3Cpath%20fill%3D%22%23156082%22%20d%3D%22M0%200h32v32H0z%22%2F%3E%3Ctext%20x%3D%2216%22%20y%3D%2222.5%22%20text-anchor%3D%22middle%22%20font-family%3D%22ui-monospace%2Cmonospace%22%20font-weight%3D%22700%22%20font-size%3D%2219%22%20fill%3D%22%23fff%22%3ECZ%3C%2Ftext%3E%3C%2Fsvg%3E", e.head.append(t), e.querySelector("meta[name=\"theme-color\"]")?.setAttribute("content", "#FFFFFF");
}
function a(e, t) {
	return e[t] ?? e.fr;
}
function o(e) {
	let t = String(e ?? "").trim().toLowerCase().split(/[-_]/)[0];
	return /^[a-z]{2,3}$/.test(t) ? t : null;
}
// Modules/Charte/resources/js/init.js
var s = n(document.body), c = r(document.body);
(s || c) && i(document);
function l(e) {
	e && e !== "en" && setTimeout(() => {
		window.InvoiceShelf.loadLanguage(e).catch(() => {});
	}, 0);
}
window.InvoiceShelf.booting(() => {
	if (c) {
		l(o(document.documentElement.lang));
		return;
	}
	if (!s) return;
	window.InvoiceShelf.addMessages({
		fr: { customers: { portal_access_text: t.fr } },
		en: { customers: { portal_access_text: t.en } }
	});
	let n = o(document.documentElement.lang);
	Object.defineProperty(window, "customer_page_title", {
		configurable: !0,
		get: () => a(e, n),
		set: () => {}
	}), l(n);
});
