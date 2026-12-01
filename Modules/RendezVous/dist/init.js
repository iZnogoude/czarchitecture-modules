const { Fragment: e, computed: t, createBlock: n, createCommentVNode: r, createElementBlock: i, createElementVNode: a, createTextVNode: ee, createVNode: te, defineComponent: o, h: s, normalizeClass: c, onMounted: l, openBlock: u, reactive: ne, ref: d, renderList: f, resolveComponent: p, toDisplayString: m, vModelCheckbox: h, vModelSelect: re, vModelText: g, withCtx: ie, withDirectives: _, withModifiers: ae } = window.__invoiceshelf_vue;
// \0plugin-vue:export-helper
var v = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, oe = { class: "rdv" }, se = {
	class: "rdv-carte",
	"aria-labelledby": "rdv-semaine"
}, ce = { class: "rdv-entete" }, le = {
	id: "rdv-semaine",
	class: "rdv-titre"
}, ue = {
	key: 0,
	class: "rdv-discret"
}, de = {
	key: 1,
	class: "rdv-erreur",
	role: "alert"
}, fe = {
	key: 2,
	class: "rdv-jours"
}, pe = { class: "rdv-jour-titre" }, me = {
	key: 0,
	class: "rdv-discret"
}, he = {
	key: 1,
	class: "rdv-creneaux"
}, y = { class: "rdv-ligne" }, b = { class: "rdv-heure" }, x = {
	key: 0,
	class: "rdv-etat"
}, S = {
	key: 1,
	class: "rdv-etat rdv-discret"
}, C = ["aria-label", "onClick"], w = ["aria-label", "onClick"], T = {
	key: 0,
	class: "rdv-details"
}, E = ["href"], D = ["href"], O = { class: "rdv-message" }, k = {
	class: "rdv-carte",
	"aria-labelledby": "rdv-ajout"
}, A = { class: "rdv-champ" }, j = { class: "rdv-champ" }, M = { class: "rdv-champ" }, N = ["value"], P = { class: "rdv-champ" }, F = ["value"], I = {
	key: 0,
	class: "rdv-erreur",
	role: "alert"
}, L = ["disabled"], R = "Europe/Paris", z = /*#__PURE__*/ v({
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
	setup(o) {
		let s = o, v = {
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
		}), ge = t(() => Array.from({ length: 7 }, (e, t) => {
			let n = J(B.value, t);
			return {
				date: n,
				creneaux: V.value.filter((e) => _e(e.debut) === n)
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
		function _e(e) {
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
				let { data: e } = await s.client.get("/api/v1/rendez-vous/creneaux", { params: {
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
		async function ve() {
			if (W.value = "", !K.date || !K.heure) W.value = "Indiquez la date et l'heure de début.";
			else if (K.types.length === 0) W.value = "Cochez au moins un type de rendez-vous.";
			else {
				G.value = !0;
				try {
					await s.client.post("/api/v1/rendez-vous/creneaux", {
						debut: `${K.date}T${K.heure}`,
						duree: K.duree,
						types: K.types
					}), s.notifier("success", "Créneau ouvert."), B.value = q(/* @__PURE__ */ new Date(`${K.date}T12:00:00`)), await Q();
				} catch (e) {
					W.value = Z(e, "Le créneau n'a pas pu être ouvert.");
				} finally {
					G.value = !1;
				}
			}
		}
		async function ye(e) {
			if (window.confirm(`Supprimer le créneau du ${Y(e.debut)} à ${X(e.debut)} ?`)) try {
				await s.client.delete(`/api/v1/rendez-vous/creneaux/${e.id}`), s.notifier("success", "Créneau supprimé."), await Q();
			} catch (e) {
				s.notifier("error", Z(e, "Le créneau n'a pas pu être supprimé."));
			}
		}
		async function be(e) {
			let t = `Annuler le rendez-vous de ${e.reservation.nom} du ${Y(e.debut)} à ${X(e.debut)} ?\nLa personne sera prévenue par e-mail et le créneau redeviendra libre.`;
			if (window.confirm(t)) try {
				await s.client.post(`/api/v1/rendez-vous/reservations/${e.reservation.id}/annulation`), s.notifier("success", "Rendez-vous annulé : la personne est prévenue par e-mail."), await Q();
			} catch (e) {
				s.notifier("error", Z(e, "Le rendez-vous n'a pas pu être annulé."));
			}
		}
		return l(Q), (t, o) => {
			let s = p("BasePageHeader"), l = p("BasePage");
			return u(), n(l, null, {
				default: ie(() => [te(s, { title: "Rendez-vous" }), a("div", oe, [a("section", se, [a("header", ce, [
					a("button", {
						type: "button",
						class: "rdv-bouton",
						onClick: o[0] ||= (e) => $(-7)
					}, "← Semaine précédente"),
					a("h2", le, "Semaine du " + m(Y(B.value)), 1),
					a("button", {
						type: "button",
						class: "rdv-bouton",
						onClick: o[1] ||= (e) => $(7)
					}, "Semaine suivante →")
				]), H.value ? (u(), i("p", ue, "Chargement…")) : U.value ? (u(), i("p", de, m(U.value), 1)) : (u(), i("ol", fe, [(u(!0), i(e, null, f(ge.value, (t) => (u(), i("li", {
					key: t.date,
					class: "rdv-jour"
				}, [a("h3", pe, m(Y(t.date)), 1), t.creneaux.length === 0 ? (u(), i("p", me, "Aucun créneau.")) : (u(), i("ul", he, [(u(!0), i(e, null, f(t.creneaux, (t) => (u(), i("li", {
					key: t.id,
					class: c(["rdv-creneau", {
						"rdv-reserve": t.reservation,
						"rdv-passe": t.passe
					}])
				}, [a("div", y, [
					a("span", b, m(X(t.debut)) + " – " + m(X(t.fin)), 1),
					(u(!0), i(e, null, f(t.types, (e) => (u(), i("span", {
						key: e,
						class: "rdv-pastille"
					}, m(v[e]), 1))), 128)),
					t.reservation ? (u(), i("span", x, "Réservé · " + m(v[t.reservation.type]), 1)) : t.passe ? (u(), i("span", S, "Passé")) : r("", !0),
					!t.reservation && !t.passe ? (u(), i("button", {
						key: 2,
						type: "button",
						class: "rdv-lien",
						"aria-label": `Supprimer le créneau du ${Y(t.debut)} à ${X(t.debut)}`,
						onClick: (e) => ye(t)
					}, "Supprimer", 8, C)) : r("", !0),
					t.reservation && !t.passe ? (u(), i("button", {
						key: 3,
						type: "button",
						class: "rdv-lien",
						"aria-label": `Annuler le rendez-vous de ${t.reservation.nom} du ${Y(t.debut)} à ${X(t.debut)}`,
						onClick: (e) => be(t)
					}, "Annuler le rendez-vous", 8, w)) : r("", !0)
				]), t.reservation ? (u(), i("dl", T, [
					o[7] ||= a("dt", null, "Nom", -1),
					a("dd", null, m(t.reservation.nom), 1),
					o[8] ||= a("dt", null, "E-mail", -1),
					a("dd", null, [a("a", { href: `mailto:${t.reservation.email}` }, m(t.reservation.email), 9, E)]),
					o[9] ||= a("dt", null, "Téléphone", -1),
					a("dd", null, [a("a", { href: `tel:${t.reservation.telephone}` }, m(t.reservation.telephone), 9, D)]),
					t.reservation.message ? (u(), i(e, { key: 0 }, [o[6] ||= a("dt", null, "Message", -1), a("dd", O, m(t.reservation.message), 1)], 64)) : r("", !0),
					o[10] ||= a("dt", null, "Réservé le", -1),
					a("dd", null, m(Y(t.reservation.reservee_le)) + " à " + m(X(t.reservation.reservee_le)), 1)
				])) : r("", !0)], 2))), 128))]))]))), 128))]))]), a("section", k, [o[15] ||= a("h2", {
					id: "rdv-ajout",
					class: "rdv-titre"
				}, "Ouvrir un créneau", -1), a("form", {
					class: "rdv-formulaire",
					novalidate: "",
					onSubmit: ae(ve, ["prevent"])
				}, [
					a("label", A, [o[11] ||= a("span", null, "Date", -1), _(a("input", {
						"onUpdate:modelValue": o[2] ||= (e) => K.date = e,
						type: "date",
						required: ""
					}, null, 512), [[g, K.date]])]),
					a("label", j, [o[12] ||= a("span", null, "Heure de début", -1), _(a("input", {
						"onUpdate:modelValue": o[3] ||= (e) => K.heure = e,
						type: "time",
						step: "900",
						required: ""
					}, null, 512), [[g, K.heure]])]),
					a("label", M, [o[13] ||= a("span", null, "Durée", -1), _(a("select", { "onUpdate:modelValue": o[4] ||= (e) => K.duree = e }, [(u(), i(e, null, f(z, (e) => a("option", {
						key: e,
						value: e
					}, m(e) + " min", 9, N)), 64))], 512), [[
						re,
						K.duree,
						void 0,
						{ number: !0 }
					]])]),
					a("fieldset", P, [o[14] ||= a("legend", null, "Types proposés", -1), (u(), i(e, null, f(v, (e, t) => a("label", {
						key: t,
						class: "rdv-case"
					}, [_(a("input", {
						"onUpdate:modelValue": o[5] ||= (e) => K.types = e,
						type: "checkbox",
						value: t
					}, null, 8, F), [[h, K.types]]), ee(" " + m(e), 1)])), 64))]),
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
}, [["__scopeId", "data-v-ecae53cb"]]), B = "rendez-vous";
window.InvoiceShelf.booting((e, t, n) => {
	n.registerPage({
		id: "creneaux",
		module: B,
		path: "creneaux",
		component: o({ setup: (e, { attrs: t }) => () => s(z, {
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
