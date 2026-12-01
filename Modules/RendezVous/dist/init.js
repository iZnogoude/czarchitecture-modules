const { Fragment: e, computed: t, createBlock: n, createCommentVNode: r, createElementBlock: i, createElementVNode: a, createTextVNode: ee, createVNode: o, defineComponent: s, h: c, normalizeClass: te, onMounted: l, openBlock: u, reactive: ne, ref: d, renderList: f, resolveComponent: p, toDisplayString: m, vModelCheckbox: re, vModelSelect: ie, vModelText: h, withCtx: ae, withDirectives: g, withModifiers: oe } = window.__invoiceshelf_vue;
// \0plugin-vue:export-helper
var _ = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, se = { class: "rdv" }, ce = {
	class: "rdv-carte",
	"aria-labelledby": "rdv-semaine"
}, v = { class: "rdv-entete" }, y = {
	id: "rdv-semaine",
	class: "rdv-titre"
}, b = {
	key: 0,
	class: "rdv-discret"
}, le = {
	key: 1,
	class: "rdv-erreur",
	role: "alert"
}, ue = {
	key: 2,
	class: "rdv-jours"
}, de = { class: "rdv-jour-titre" }, fe = {
	key: 0,
	class: "rdv-discret"
}, pe = {
	key: 1,
	class: "rdv-creneaux"
}, x = { class: "rdv-ligne" }, S = { class: "rdv-heure" }, C = {
	key: 0,
	class: "rdv-etat"
}, w = {
	key: 1,
	class: "rdv-etat rdv-discret"
}, T = ["aria-label", "onClick"], E = {
	key: 0,
	class: "rdv-details"
}, D = ["href"], O = ["href"], k = { class: "rdv-message" }, A = {
	class: "rdv-carte",
	"aria-labelledby": "rdv-ajout"
}, j = { class: "rdv-champ" }, M = { class: "rdv-champ" }, N = { class: "rdv-champ" }, P = ["value"], F = { class: "rdv-champ" }, me = ["value"], I = {
	key: 0,
	class: "rdv-erreur",
	role: "alert"
}, L = ["disabled"], R = "Europe/Paris", z = /*#__PURE__*/ _({
	__name: "CreneauxPage",
	props: {
		client: {
			type: [Function, Object],
			required: !0
		},
		notifier: {
			type: Function,
			required: !0
		}
	},
	setup(s) {
		let c = s, _ = {
			telephone: "Téléphone",
			visio: "Visio",
			presentiel: "Présentiel"
		}, z = [
			30,
			45,
			60,
			90,
			120
		], B = d(q(/* @__PURE__ */ new Date())), V = d([]), H = d(!1), U = d(""), W = d(""), G = d(!1), K = ne({
			date: "",
			heure: "09:00",
			duree: 60,
			types: ["telephone", "visio"]
		}), he = t(() => Array.from({ length: 7 }, (e, t) => {
			let n = J(B.value, t);
			return {
				date: n,
				creneaux: V.value.filter((e) => ge(e.debut) === n)
			};
		}));
		function q(e) {
			let t = new Date(Date.UTC(e.getFullYear(), e.getMonth(), e.getDate())), n = (t.getUTCDay() + 6) % 7;
			return t.setUTCDate(t.getUTCDate() - n), t.toISOString().slice(0, 10);
		}
		function J(e, t) {
			let n = /* @__PURE__ */ new Date(`${e}T00:00:00Z`);
			return n.setUTCDate(n.getUTCDate() + t), n.toISOString().slice(0, 10);
		}
		function ge(e) {
			return new Intl.DateTimeFormat("fr-CA", {
				timeZone: R,
				year: "numeric",
				month: "2-digit",
				day: "2-digit"
			}).format(new Date(e));
		}
		function Y(e) {
			let t = e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00Z`) : new Date(e);
			return new Intl.DateTimeFormat("fr-FR", {
				timeZone: R,
				weekday: "long",
				day: "numeric",
				month: "long"
			}).format(t);
		}
		function X(e) {
			return new Intl.DateTimeFormat("fr-FR", {
				timeZone: R,
				hour: "2-digit",
				minute: "2-digit"
			}).format(new Date(e));
		}
		function Z(e, t) {
			let n = e?.response?.data;
			return (n?.errors ? Object.values(n.errors).flat() : [])[0] || n?.message || t;
		}
		async function Q() {
			H.value = !0, U.value = "";
			try {
				let { data: e } = await c.client.get("/api/v1/rendez-vous/creneaux", { params: {
					du: B.value,
					au: J(B.value, 6)
				} });
				V.value = e.creneaux;
			} catch (e) {
				U.value = Z(e, "Impossible de charger les créneaux.");
			} finally {
				H.value = !1;
			}
		}
		function $(e) {
			B.value = J(B.value, e), Q();
		}
		async function _e() {
			if (W.value = "", !K.date || !K.heure) W.value = "Indiquez la date et l'heure de début.";
			else if (K.types.length === 0) W.value = "Cochez au moins un type de rendez-vous.";
			else {
				G.value = !0;
				try {
					await c.client.post("/api/v1/rendez-vous/creneaux", {
						debut: `${K.date}T${K.heure}`,
						duree: K.duree,
						types: K.types
					}), c.notifier("success", "Créneau ouvert."), B.value = q(/* @__PURE__ */ new Date(`${K.date}T12:00:00`)), await Q();
				} catch (e) {
					W.value = Z(e, "Le créneau n'a pas pu être ouvert.");
				} finally {
					G.value = !1;
				}
			}
		}
		async function ve(e) {
			if (window.confirm(`Supprimer le créneau du ${Y(e.debut)} à ${X(e.debut)} ?`)) try {
				await c.client.delete(`/api/v1/rendez-vous/creneaux/${e.id}`), c.notifier("success", "Créneau supprimé."), await Q();
			} catch (e) {
				c.notifier("error", Z(e, "Le créneau n'a pas pu être supprimé."));
			}
		}
		return l(Q), (t, s) => {
			let c = p("BasePageHeader"), l = p("BasePage");
			return u(), n(l, null, {
				default: ae(() => [o(c, { title: "Rendez-vous" }), a("div", se, [a("section", ce, [a("header", v, [
					a("button", {
						type: "button",
						class: "rdv-bouton",
						onClick: s[0] ||= (e) => $(-7)
					}, "← Semaine précédente"),
					a("h2", y, "Semaine du " + m(Y(B.value)), 1),
					a("button", {
						type: "button",
						class: "rdv-bouton",
						onClick: s[1] ||= (e) => $(7)
					}, "Semaine suivante →")
				]), H.value ? (u(), i("p", b, "Chargement…")) : U.value ? (u(), i("p", le, m(U.value), 1)) : (u(), i("ol", ue, [(u(!0), i(e, null, f(he.value, (t) => (u(), i("li", {
					key: t.date,
					class: "rdv-jour"
				}, [a("h3", de, m(Y(t.date)), 1), t.creneaux.length === 0 ? (u(), i("p", fe, "Aucun créneau.")) : (u(), i("ul", pe, [(u(!0), i(e, null, f(t.creneaux, (t) => (u(), i("li", {
					key: t.id,
					class: te(["rdv-creneau", {
						"rdv-reserve": t.reservation,
						"rdv-passe": t.passe
					}])
				}, [a("div", x, [
					a("span", S, m(X(t.debut)) + " – " + m(X(t.fin)), 1),
					(u(!0), i(e, null, f(t.types, (e) => (u(), i("span", {
						key: e,
						class: "rdv-pastille"
					}, m(_[e]), 1))), 128)),
					t.reservation ? (u(), i("span", C, "Réservé · " + m(_[t.reservation.type]), 1)) : t.passe ? (u(), i("span", w, "Passé")) : r("", !0),
					!t.reservation && !t.passe ? (u(), i("button", {
						key: 2,
						type: "button",
						class: "rdv-lien",
						"aria-label": `Supprimer le créneau du ${Y(t.debut)} à ${X(t.debut)}`,
						onClick: (e) => ve(t)
					}, "Supprimer", 8, T)) : r("", !0)
				]), t.reservation ? (u(), i("dl", E, [
					s[7] ||= a("dt", null, "Nom", -1),
					a("dd", null, m(t.reservation.nom), 1),
					s[8] ||= a("dt", null, "E-mail", -1),
					a("dd", null, [a("a", { href: `mailto:${t.reservation.email}` }, m(t.reservation.email), 9, D)]),
					s[9] ||= a("dt", null, "Téléphone", -1),
					a("dd", null, [a("a", { href: `tel:${t.reservation.telephone}` }, m(t.reservation.telephone), 9, O)]),
					t.reservation.message ? (u(), i(e, { key: 0 }, [s[6] ||= a("dt", null, "Message", -1), a("dd", k, m(t.reservation.message), 1)], 64)) : r("", !0),
					s[10] ||= a("dt", null, "Réservé le", -1),
					a("dd", null, m(Y(t.reservation.reservee_le)) + " à " + m(X(t.reservation.reservee_le)), 1)
				])) : r("", !0)], 2))), 128))]))]))), 128))]))]), a("section", A, [s[15] ||= a("h2", {
					id: "rdv-ajout",
					class: "rdv-titre"
				}, "Ouvrir un créneau", -1), a("form", {
					class: "rdv-formulaire",
					novalidate: "",
					onSubmit: oe(_e, ["prevent"])
				}, [
					a("label", j, [s[11] ||= a("span", null, "Date", -1), g(a("input", {
						"onUpdate:modelValue": s[2] ||= (e) => K.date = e,
						type: "date",
						required: ""
					}, null, 512), [[h, K.date]])]),
					a("label", M, [s[12] ||= a("span", null, "Heure de début", -1), g(a("input", {
						"onUpdate:modelValue": s[3] ||= (e) => K.heure = e,
						type: "time",
						step: "900",
						required: ""
					}, null, 512), [[h, K.heure]])]),
					a("label", N, [s[13] ||= a("span", null, "Durée", -1), g(a("select", { "onUpdate:modelValue": s[4] ||= (e) => K.duree = e }, [(u(), i(e, null, f(z, (e) => a("option", {
						key: e,
						value: e
					}, m(e) + " min", 9, P)), 64))], 512), [[
						ie,
						K.duree,
						void 0,
						{ number: !0 }
					]])]),
					a("fieldset", F, [s[14] ||= a("legend", null, "Types proposés", -1), (u(), i(e, null, f(_, (e, t) => a("label", {
						key: t,
						class: "rdv-case"
					}, [g(a("input", {
						"onUpdate:modelValue": s[5] ||= (e) => K.types = e,
						type: "checkbox",
						value: t
					}, null, 8, me), [[re, K.types]]), ee(" " + m(e), 1)])), 64))]),
					W.value ? (u(), i("p", I, m(W.value), 1)) : r("", !0),
					a("button", {
						type: "submit",
						class: "rdv-bouton rdv-principal",
						disabled: G.value
					}, "Ouvrir le créneau", 8, L)
				], 32)])])]),
				_: 1
			});
		};
	}
}, [["__scopeId", "data-v-be8a5056"]]), B = "rendez-vous";
window.InvoiceShelf.booting((e, t, n) => {
	n.registerPage({
		id: "creneaux",
		module: B,
		path: "creneaux",
		component: s({ setup: (e, { attrs: t }) => () => c(z, {
			...t,
			client: n.client,
			notifier: n.notify.bind(n)
		}) }),
		meta: {
			ability: "rendez-vous:gerer-creneaux",
			title: "Rendez-vous"
		}
	});
});
