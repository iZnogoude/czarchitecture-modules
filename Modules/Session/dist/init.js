var e = "cz-session-rechargee-le";
function t(e, t) {
	try {
		return new URL(e, t).pathname;
	} catch {
		return "";
	}
}
function n(e, n) {
	let r = e?.config?.url, i = e?.request?.responseURL;
	return !r || !i || !t(r, e.config.baseURL ? new URL(e.config.baseURL, n).href : n).startsWith("/api/") || t(i, n).startsWith("/api/") ? !1 : String(e.headers?.["content-type"] ?? "").includes("text/html");
}
function r(t, n, r) {
	return r - Number(t.getItem(e) ?? 0) < 15e3 ? !1 : (t.setItem(e, String(r)), n(), !0);
}
// Modules/Session/resources/js/init.js
window.InvoiceShelf.booting((e, t, i) => {
	i.client.interceptors.response.use((e) => n(e, window.location.href) && r(window.sessionStorage, () => window.location.reload(), Date.now()) ? new Promise(() => {}) : e);
});
