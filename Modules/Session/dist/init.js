function e(e, t) {
	let n = e?.config?.url;
	if (!n) return !1;
	try {
		let r = e.config.baseURL ? new URL(e.config.baseURL, t).href : t;
		return new URL(n, r).pathname === "/auth/logout";
	} catch {
		return !1;
	}
}
function t(e, t) {
	return e.path === "/login" && t.matched.length > 0;
}
var n = "cz-session-rechargee-le";
function r(e, t) {
	try {
		return new URL(e, t).pathname;
	} catch {
		return "";
	}
}
function i(e, t) {
	let n = e?.config?.url, i = e?.request?.responseURL;
	return !n || !i || !r(n, e.config.baseURL ? new URL(e.config.baseURL, t).href : t).startsWith("/api/") || r(i, t).startsWith("/api/") ? !1 : String(e.headers?.["content-type"] ?? "").includes("text/html");
}
function a(e, t, r) {
	return r - Number(e.getItem(n) ?? 0) < 15e3 ? !1 : (e.setItem(n, String(r)), t(), !0);
}
// Modules/Session/resources/js/init.js
window.InvoiceShelf.booting((n, r, o) => {
	o.client.interceptors.response.use((t) => window.sso_login && e(t, window.location.href) ? (window.location.assign("/login?deconnexion=1"), new Promise(() => {})) : i(t, window.location.href) && a(window.sessionStorage, () => window.location.reload(), Date.now()) ? new Promise(() => {}) : t), r.beforeEach((e, n) => !window.sso_login || !t(e, n) || !a(window.sessionStorage, () => window.location.assign(e.fullPath), Date.now()));
});
