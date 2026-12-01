const { Fragment: e, createBlock: t, createCommentVNode: n, createElementBlock: r, createElementVNode: i, createTextVNode: a, createVNode: o, defineComponent: s, h: c, normalizeClass: l, onMounted: u, openBlock: d, ref: f, renderList: p, resolveComponent: m, toDisplayString: h, withCtx: g } = window.__invoiceshelf_vue;
// \0plugin-vue:export-helper
var _ = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, v = { class: "dem" }, y = {
	class: "dem-carte",
	"aria-labelledby": "dem-liste"
}, b = {
	id: "dem-liste",
	class: "dem-titre"
}, x = {
	key: 0,
	class: "dem-discret"
}, S = {
	key: 0,
	class: "dem-discret"
}, C = {
	key: 1,
	class: "dem-erreur",
	role: "alert"
}, ee = {
	key: 2,
	class: "dem-discret"
}, w = {
	key: 3,
	class: "dem-liste"
}, T = ["aria-current", "onClick"], E = { class: "dem-ligne" }, D = {
	key: 0,
	class: "dem-pastille"
}, O = { class: "dem-ligne dem-discret" }, k = {
	key: 4,
	class: "dem-pages",
	"aria-label": "Pages des demandes"
}, A = ["disabled"], j = { class: "dem-discret" }, M = ["disabled"], N = {
	class: "dem-carte",
	"aria-labelledby": "dem-fiche",
	"aria-live": "polite"
}, P = {
	id: "dem-fiche",
	class: "dem-titre"
}, F = {
	key: 0,
	class: "dem-discret"
}, I = {
	key: 1,
	class: "dem-discret"
}, L = {
	key: 2,
	class: "dem-erreur",
	role: "alert"
}, R = { class: "dem-details" }, z = ["href"], B = ["href"], V = { class: "dem-reponses" }, H = /*#__PURE__*/ _({
	__name: "DemandesPage",
	props: { client: {
		type: [Function, Object],
		required: !0
	} },
	setup(s) {
		let c = s, _ = {
			questionnaire: "Questionnaire de découverte",
			message: "Message court"
		}, H = {
			particulier: "Particulier",
			pro: "Professionnel"
		}, U = f([]), W = f(1), G = f(1), K = f(0), q = f(!1), J = f(""), Y = f(null), X = f(!1), Z = f("");
		function Q(e) {
			return new Intl.DateTimeFormat("fr-FR", {
				timeZone: "Europe/Paris",
				dateStyle: "long",
				timeStyle: "short"
			}).format(new Date(e));
		}
		function te(e) {
			return [e.prenom, e.nom].filter(Boolean).join(" ");
		}
		async function $(e = 1) {
			q.value = !0, J.value = "";
			try {
				let { data: t } = await c.client.get("/api/v1/demandes", { params: { page: e } });
				U.value = t.demandes, W.value = t.page, G.value = t.pages, K.value = t.total;
			} catch (e) {
				J.value = e?.response?.data?.message || "Impossible de charger les demandes.";
			} finally {
				q.value = !1;
			}
		}
		async function ne(e) {
			X.value = !0, Z.value = "";
			try {
				let { data: t } = await c.client.get(`/api/v1/demandes/${e.id}`);
				Y.value = t.demande, e.lue = !0;
			} catch (e) {
				Z.value = e?.response?.data?.message || "Impossible d'ouvrir la demande.";
			} finally {
				X.value = !1;
			}
		}
		return u(() => $(1)), (s, c) => {
			let u = m("BasePageHeader"), f = m("BasePage");
			return d(), t(f, null, {
				default: g(() => [o(u, { title: "Demandes" }), i("div", v, [i("section", y, [
					i("h2", b, [c[2] ||= a("Reçues du site ", -1), K.value ? (d(), r("span", x, "(" + h(K.value) + ")", 1)) : n("", !0)]),
					q.value ? (d(), r("p", S, "Chargement…")) : J.value ? (d(), r("p", C, h(J.value), 1)) : U.value.length === 0 ? (d(), r("p", ee, "Aucune demande pour l'instant.")) : (d(), r("ul", w, [(d(!0), r(e, null, p(U.value, (t) => (d(), r("li", { key: t.id }, [i("button", {
						type: "button",
						class: l(["dem-entree", {
							"dem-non-lue": !t.lue,
							"dem-active": Y.value?.id === t.id
						}]),
						"aria-current": Y.value?.id === t.id ? "true" : void 0,
						onClick: (e) => ne(t)
					}, [i("span", E, [i("strong", null, h(t.nom), 1), t.lue ? n("", !0) : (d(), r("span", D, "Nouvelle"))]), i("span", O, [
						a(h(Q(t.recue_le)) + " · " + h(_[t.source]), 1),
						t.parcours ? (d(), r(e, { key: 0 }, [a(" · " + h(H[t.parcours]), 1)], 64)) : n("", !0),
						t.commune ? (d(), r(e, { key: 1 }, [a(" · " + h(t.commune), 1)], 64)) : n("", !0)
					])], 10, T)]))), 128))])),
					G.value > 1 ? (d(), r("nav", k, [
						i("button", {
							type: "button",
							class: "dem-bouton",
							disabled: W.value <= 1,
							onClick: c[0] ||= (e) => $(W.value - 1)
						}, "← Plus récentes", 8, A),
						i("span", j, "Page " + h(W.value) + " / " + h(G.value), 1),
						i("button", {
							type: "button",
							class: "dem-bouton",
							disabled: W.value >= G.value,
							onClick: c[1] ||= (e) => $(W.value + 1)
						}, "Plus anciennes →", 8, M)
					])) : n("", !0)
				]), i("section", N, [
					i("h2", P, h(Y.value ? te(Y.value.contact) : "Fiche"), 1),
					!Y.value && !X.value ? (d(), r("p", F, "Choisissez une demande dans la liste.")) : n("", !0),
					X.value ? (d(), r("p", I, "Chargement…")) : n("", !0),
					Z.value ? (d(), r("p", L, h(Z.value), 1)) : n("", !0),
					Y.value && !X.value ? (d(), r(e, { key: 3 }, [
						i("dl", R, [
							c[3] ||= i("dt", null, "Reçue le", -1),
							i("dd", null, h(Q(Y.value.recue_le)), 1),
							c[4] ||= i("dt", null, "Source", -1),
							i("dd", null, [a(h(_[Y.value.source]), 1), Y.value.parcours ? (d(), r(e, { key: 0 }, [a(" · " + h(H[Y.value.parcours]), 1)], 64)) : n("", !0)]),
							c[5] ||= i("dt", null, "E-mail", -1),
							i("dd", null, [i("a", { href: `mailto:${Y.value.contact.email}` }, h(Y.value.contact.email), 9, z)]),
							c[6] ||= i("dt", null, "Téléphone", -1),
							i("dd", null, [i("a", { href: `tel:${Y.value.contact.telephone}` }, h(Y.value.contact.telephone), 9, B)]),
							c[7] ||= i("dt", null, "Consentement", -1),
							i("dd", null, h(Q(Y.value.consentement_le)), 1)
						]),
						c[8] ||= i("h3", { class: "dem-sous-titre" }, "Réponses", -1),
						i("dl", V, [(d(!0), r(e, null, p(Y.value.reponses, (t, n) => (d(), r(e, { key: n }, [i("dt", null, h(t.question), 1), i("dd", null, h(t.reponse), 1)], 64))), 128))])
					], 64)) : n("", !0)
				])])]),
				_: 1
			});
		};
	}
}, [["__scopeId", "data-v-7db28bd0"]]), U = "demandes";
window.InvoiceShelf.booting((e, t, n) => {
	n.registerPage({
		id: "liste",
		module: U,
		path: "liste",
		component: s({ setup: (e, { attrs: t }) => () => c(H, {
			...t,
			client: n.client
		}) }),
		meta: {
			ability: "demandes:voir-demandes",
			title: "Demandes"
		}
	});
});
