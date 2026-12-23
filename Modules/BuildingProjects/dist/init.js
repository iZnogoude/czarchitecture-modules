const { Fragment: e, computed: t, createBlock: n, createCommentVNode: r, createElementBlock: i, createElementVNode: a, createTextVNode: o, createVNode: s, defineComponent: c, guardReactiveProps: l, h: u, normalizeClass: d, normalizeProps: f, onBeforeUnmount: p, onMounted: m, openBlock: h, reactive: g, ref: _, renderList: v, renderSlot: y, resolveComponent: b, toDisplayString: x, unref: S, vModelCheckbox: C, vModelDynamic: w, vModelSelect: T, vModelText: E, watch: D, withCtx: O, withDirectives: k, withKeys: A, withModifiers: j } = window.__invoiceshelf_vue;
// Modules/BuildingProjects/resources/js/FormDialog.vue
var M = {
	key: 0,
	class: "bpr-dialog-error bpr-red",
	role: "alert"
}, N = { class: "bpr-dialog-body" }, ee = { class: "bpr-dialog-foot" }, te = ["disabled"], ne = ["disabled"], P = {
	__name: "FormDialog",
	props: {
		host: {
			type: Object,
			required: !0
		},
		title: {
			type: String,
			required: !0
		},
		submitLabel: {
			type: String,
			default: ""
		},
		busy: Boolean,
		ready: {
			type: Boolean,
			default: !0
		},
		error: {
			type: String,
			default: ""
		}
	},
	emits: ["close", "submit"],
	setup(e, { emit: t }) {
		let n = e, o = t, s = _(null), c = `bpr-dialog-${Math.random().toString(36).slice(2)}`;
		function l() {
			n.busy || o("close");
		}
		return m(() => s.value.showModal()), p(() => s.value?.close()), (t, n) => (h(), i("dialog", {
			ref_key: "dialog",
			ref: s,
			class: "bpr-dialog",
			"aria-labelledby": c,
			onCancel: j(l, ["prevent"])
		}, [a("form", {
			novalidate: "",
			onSubmit: n[0] ||= j((e) => t.$emit("submit"), ["prevent"])
		}, [
			a("h2", { id: c }, x(e.title), 1),
			e.error ? (h(), i("p", M, x(e.host.error(e.error)), 1)) : r("", !0),
			a("div", N, [y(t.$slots, "default")]),
			a("div", ee, [a("button", {
				type: "button",
				class: "bpr-btn",
				disabled: e.busy,
				onClick: l
			}, x(e.submitLabel ? e.host.t("cancel") : e.host.t("close")), 9, te), e.submitLabel ? (h(), i("button", {
				key: 0,
				type: "submit",
				class: "bpr-btn bpr-primary",
				disabled: e.busy || !e.ready
			}, x(e.submitLabel), 9, ne)) : r("", !0)])
		], 32)], 544));
	}
}, F = "/api/v1/building-projects", I = "/admin/modules/building-projects", L = [
	"design",
	"tender",
	"works",
	"handover",
	"closed"
], re = [
	"expired",
	"expiring",
	"missing",
	"valid"
];
function R(e) {
	return String(e ?? "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}
function z(e, t) {
	let n = R(t.filter(Boolean).join(" "));
	return R(e).split(/\s+/).every((e) => n.includes(e));
}
function B(e, t) {
	return e ? new Intl.DateTimeFormat(t, {
		timeZone: "UTC",
		dateStyle: "short"
	}).format(/* @__PURE__ */ new Date(`${e}T00:00:00Z`)) : "";
}
function V(e) {
	let { status: t, data: n } = e?.response ?? {};
	return t === 422 && n?.errors ? {
		fields: Object.fromEntries(Object.entries(n.errors).map(([e, t]) => [e, t[0]])),
		general: "fields"
	} : t === 409 ? {
		fields: {},
		general: n?.message ?? "network"
	} : {
		fields: {},
		general: {
			403: "forbidden",
			404: "not_found"
		}[t] ?? "network"
	};
}
// Modules/BuildingProjects/resources/js/ConfirmDialog.vue
var H = {
	__name: "ConfirmDialog",
	props: {
		host: {
			type: Object,
			required: !0
		},
		title: {
			type: String,
			required: !0
		},
		text: {
			type: String,
			required: !0
		},
		submitLabel: {
			type: String,
			required: !0
		},
		action: {
			type: Function,
			required: !0
		}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let r = e, i = t, o = _(!1), s = _("");
		async function c() {
			o.value = !0, s.value = "";
			try {
				await r.action(), i("close");
			} catch (e) {
				s.value = V(e).general;
			} finally {
				o.value = !1;
			}
		}
		return (t, r) => (h(), n(P, {
			host: e.host,
			title: e.title,
			"submit-label": e.submitLabel,
			busy: o.value,
			error: s.value,
			onClose: r[0] ||= (e) => t.$emit("close"),
			onSubmit: c
		}, {
			default: O(() => [a("p", null, x(e.text), 1)]),
			_: 1
		}, 8, [
			"host",
			"title",
			"submit-label",
			"busy",
			"error"
		]));
	}
}, ie = {
	key: 0,
	"aria-hidden": "true"
}, ae = ["id"], U = {
	__name: "Field",
	props: {
		host: {
			type: Object,
			required: !0
		},
		label: {
			type: String,
			required: !0
		},
		error: {
			type: String,
			default: ""
		},
		hint: {
			type: String,
			default: ""
		},
		required: Boolean,
		wide: Boolean
	},
	setup(e) {
		let t = `bpr-${Math.random().toString(36).slice(2)}`;
		return (n, s) => (h(), i("div", { class: d({ "bpr-wide": e.wide }) }, [
			a("label", { for: t }, [o(x(e.label), 1), e.required ? (h(), i("span", ie, " *")) : r("", !0)]),
			y(n.$slots, "default", {
				id: t,
				describedby: e.error || e.hint ? `${t}-help` : void 0,
				invalid: e.error ? "true" : void 0
			}),
			e.error || e.hint ? (h(), i("p", {
				key: 0,
				id: `${t}-help`,
				class: d(e.error ? "bpr-error" : "bpr-quiet")
			}, x(e.error ? e.host.error(e.error) : e.hint), 11, ae)) : r("", !0)
		], 2));
	}
}, oe = [
	"id",
	"value",
	"required",
	"aria-describedby",
	"aria-invalid"
], se = {
	value: "",
	disabled: ""
}, ce = ["value"], W = {
	__name: "SelectField",
	props: {
		host: {
			type: Object,
			required: !0
		},
		label: {
			type: String,
			required: !0
		},
		modelValue: {
			type: [Number, String],
			default: null
		},
		options: {
			type: Array,
			required: !0
		},
		error: {
			type: String,
			default: ""
		},
		required: Boolean,
		wide: Boolean
	},
	emits: ["update:modelValue"],
	setup(t, { emit: r }) {
		let o = t, s = r;
		function c(e) {
			s("update:modelValue", o.options.find((t) => String(t.id) === e.target.value)?.id ?? null);
		}
		return (r, o) => (h(), n(U, f(l({
			host: t.host,
			label: t.label,
			error: t.error,
			required: t.required,
			wide: t.wide
		})), {
			default: O((n) => [a("select", {
				id: n.id,
				value: t.modelValue ?? "",
				required: t.required,
				"aria-describedby": n.describedby,
				"aria-invalid": n.invalid,
				onChange: c
			}, [a("option", se, x(t.host.t("choose")), 1), (h(!0), i(e, null, v(t.options, (e) => (h(), i("option", {
				key: e.id,
				value: e.id
			}, x(e.label), 9, ce))), 128))], 40, oe)]),
			_: 1
		}, 16));
	}
}, G = [
	"id",
	"aria-describedby",
	"aria-invalid"
], le = [
	"id",
	"type",
	"required",
	"aria-describedby",
	"aria-invalid"
], K = {
	__name: "TextField",
	props: {
		host: {
			type: Object,
			required: !0
		},
		label: {
			type: String,
			required: !0
		},
		modelValue: {
			type: String,
			default: ""
		},
		type: {
			type: String,
			default: "text"
		},
		error: {
			type: String,
			default: ""
		},
		hint: {
			type: String,
			default: ""
		},
		required: Boolean,
		wide: Boolean
	},
	emits: ["update:modelValue"],
	setup(e, { emit: r }) {
		let a = e, o = r, s = t({
			get: () => a.modelValue ?? "",
			set: (e) => o("update:modelValue", e)
		});
		return (t, r) => (h(), n(U, f(l({
			host: e.host,
			label: e.label,
			error: e.error,
			hint: e.hint,
			required: e.required,
			wide: e.wide
		})), {
			default: O((t) => [e.type === "textarea" ? k((h(), i("textarea", {
				key: 0,
				id: t.id,
				"onUpdate:modelValue": r[0] ||= (e) => s.value = e,
				rows: "3",
				"aria-describedby": t.describedby,
				"aria-invalid": t.invalid
			}, null, 8, G)), [[E, s.value]]) : k((h(), i("input", {
				key: 1,
				id: t.id,
				"onUpdate:modelValue": r[1] ||= (e) => s.value = e,
				type: e.type,
				required: e.required,
				"aria-describedby": t.describedby,
				"aria-invalid": t.invalid,
				autocomplete: "off"
			}, null, 8, le)), [[w, s.value]])]),
			_: 1
		}, 16));
	}
}, ue = { class: "bpr-fields" }, de = { class: "bpr-fields" }, fe = ["onClick"], pe = { class: "bpr-fields" }, q = {
	__name: "ContractorForm",
	props: {
		host: {
			type: Object,
			required: !0
		},
		contractor: {
			type: Object,
			default: null
		},
		withNewContact: Boolean
	},
	emits: ["close", "saved"],
	setup(r, { emit: o }) {
		let c = r, l = o, u = 0, d = () => ({
			key: u++,
			name: "",
			role: "",
			email: "",
			phone: ""
		}), f = c.contractor, p = g({
			name: f?.name ?? "",
			type_id: f?.type.id ?? null,
			trade_id: f?.trade.id ?? null,
			registration_number: f?.registration_number ?? "",
			address: f?.address ?? "",
			insurer: f?.insurer ?? "",
			insurance_policy: f?.insurance_policy ?? "",
			insurance_until: f?.insurance_until ?? "",
			note: f?.note ?? "",
			contacts: f ? f.contacts.map((e) => ({
				key: u++,
				...e
			})) : [d()]
		});
		c.withNewContact && p.contacts.push(d());
		let y = _(null), b = t(() => y.value?.registration === "siret"), S = _(!1), C = _(""), w = _({});
		m(async () => {
			try {
				y.value = (await c.host.client.get(`${F}/options`)).data;
			} catch (e) {
				C.value = V(e).general;
			}
		});
		function T() {
			p.contacts.push(d());
		}
		async function E() {
			let e = p.contacts.filter((e) => e.id || [
				e.name,
				e.role,
				e.email,
				e.phone
			].some((e) => e?.trim()));
			S.value = !0, C.value = "", w.value = {};
			let t = {
				...p,
				contacts: e.map(({ key: e, ...t }) => t)
			};
			try {
				let { data: e } = f ? await c.host.client.put(`${F}/contractors/${f.id}`, t) : await c.host.client.post(`${F}/contractors`, t);
				c.host.notify("success", c.host.t("saved")), l("saved", e.contractor);
			} catch (t) {
				let { fields: n, general: r } = V(t);
				w.value = Object.fromEntries(Object.entries(n).map(([t, n]) => [t.replace(/^contacts\.(\d+)/, (t, n) => `contacts.${p.contacts.indexOf(e[n])}`), n])), C.value = r;
			} finally {
				S.value = !1;
			}
		}
		return (t, o) => (h(), n(P, {
			host: r.host,
			title: r.host.t(r.contractor ? "edit_contractor" : "new_contractor"),
			"submit-label": r.host.t("save"),
			busy: S.value,
			ready: y.value !== null,
			error: C.value,
			onClose: o[9] ||= (e) => t.$emit("close"),
			onSubmit: E
		}, {
			default: O(() => [
				a("div", ue, [
					s(K, {
						modelValue: p.name,
						"onUpdate:modelValue": o[0] ||= (e) => p.name = e,
						host: r.host,
						label: r.host.t("name"),
						error: w.value.name,
						required: "",
						wide: ""
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"error"
					]),
					s(W, {
						modelValue: p.type_id,
						"onUpdate:modelValue": o[1] ||= (e) => p.type_id = e,
						host: r.host,
						label: r.host.t("type"),
						options: y.value?.types ?? [],
						error: w.value.type_id,
						required: ""
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"options",
						"error"
					]),
					s(W, {
						modelValue: p.trade_id,
						"onUpdate:modelValue": o[2] ||= (e) => p.trade_id = e,
						host: r.host,
						label: r.host.t("trade"),
						options: y.value?.trades ?? [],
						error: w.value.trade_id,
						required: ""
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"options",
						"error"
					]),
					s(K, {
						modelValue: p.registration_number,
						"onUpdate:modelValue": o[3] ||= (e) => p.registration_number = e,
						host: r.host,
						label: r.host.t(b.value ? "siret" : "registration"),
						hint: b.value ? r.host.t("siret_hint") : "",
						error: w.value.registration_number
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"hint",
						"error"
					]),
					s(K, {
						modelValue: p.address,
						"onUpdate:modelValue": o[4] ||= (e) => p.address = e,
						host: r.host,
						label: r.host.t("address"),
						error: w.value.address
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"error"
					])
				]),
				a("h3", null, x(r.host.t("contacts")), 1),
				(h(!0), i(e, null, v(p.contacts, (e, t) => (h(), i("fieldset", {
					key: e.key,
					class: "bpr-contact"
				}, [
					a("legend", null, x(t === 0 ? r.host.t("main_contact") : `${r.host.t("contact")} ${t + 1}`), 1),
					a("div", de, [
						s(K, {
							modelValue: e.name,
							"onUpdate:modelValue": (t) => e.name = t,
							host: r.host,
							label: r.host.t("name"),
							error: w.value[`contacts.${t}.name`],
							required: ""
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"host",
							"label",
							"error"
						]),
						s(K, {
							modelValue: e.role,
							"onUpdate:modelValue": (t) => e.role = t,
							host: r.host,
							label: r.host.t("role"),
							error: w.value[`contacts.${t}.role`]
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"host",
							"label",
							"error"
						]),
						s(K, {
							modelValue: e.email,
							"onUpdate:modelValue": (t) => e.email = t,
							type: "email",
							host: r.host,
							label: r.host.t("email"),
							error: w.value[`contacts.${t}.email`]
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"host",
							"label",
							"error"
						]),
						s(K, {
							modelValue: e.phone,
							"onUpdate:modelValue": (t) => e.phone = t,
							type: "tel",
							host: r.host,
							label: r.host.t("phone"),
							error: w.value[`contacts.${t}.phone`]
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"host",
							"label",
							"error"
						])
					]),
					a("button", {
						type: "button",
						class: "bpr-link",
						onClick: (e) => p.contacts.splice(t, 1)
					}, x(r.host.t("remove_contact")), 9, fe)
				]))), 128)),
				a("button", {
					type: "button",
					class: "bpr-btn",
					onClick: T
				}, x(r.host.t("add_contact")), 1),
				a("h3", null, x(r.host.t("insurance")), 1),
				a("div", pe, [
					s(K, {
						modelValue: p.insurer,
						"onUpdate:modelValue": o[5] ||= (e) => p.insurer = e,
						host: r.host,
						label: r.host.t("insurer"),
						error: w.value.insurer
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"error"
					]),
					s(K, {
						modelValue: p.insurance_policy,
						"onUpdate:modelValue": o[6] ||= (e) => p.insurance_policy = e,
						host: r.host,
						label: r.host.t("policy"),
						error: w.value.insurance_policy
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"error"
					]),
					s(K, {
						modelValue: p.insurance_until,
						"onUpdate:modelValue": o[7] ||= (e) => p.insurance_until = e,
						type: "date",
						host: r.host,
						label: r.host.t("until"),
						error: w.value.insurance_until
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"error"
					]),
					s(K, {
						modelValue: p.note,
						"onUpdate:modelValue": o[8] ||= (e) => p.note = e,
						type: "textarea",
						host: r.host,
						label: r.host.t("note"),
						hint: r.host.t("note_hint"),
						error: w.value.note,
						wide: ""
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"hint",
						"error"
					])
				])
			]),
			_: 1
		}, 8, [
			"host",
			"title",
			"submit-label",
			"busy",
			"ready",
			"error"
		]));
	}
}, J = {
	__name: "StatePill",
	props: {
		host: {
			type: Object,
			required: !0
		},
		kind: {
			type: String,
			required: !0
		},
		value: {
			type: String,
			required: !0
		}
	},
	setup(e) {
		let t = {
			phases: {
				design: "grey",
				tender: "blue",
				works: "amber",
				handover: "blue",
				closed: "green"
			},
			insurance_states: {
				missing: "grey",
				expired: "red",
				expiring: "amber",
				valid: "green"
			}
		};
		return (n, r) => (h(), i("span", { class: d(["bpr-pill", `bpr-${t[e.kind][e.value]}`]) }, x(e.host.t(`${e.kind}.${e.value}`)), 3));
	}
}, me = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, he = {
	key: 1,
	class: "bpr-quiet"
}, ge = { class: "bpr-pills" }, _e = { class: "bpr-quiet" }, ve = {
	key: 0,
	class: "bpr-pill bpr-grey"
}, ye = { class: "bpr" }, be = { class: "bpr-two" }, xe = { class: "bpr-card" }, Se = { class: "bpr-card-head" }, Ce = {
	key: 0,
	class: "bpr-empty"
}, we = { key: 1 }, Te = ["href"], Ee = ["href"], De = { class: "bpr-card" }, Oe = { class: "bpr-card-head" }, ke = {
	key: 0,
	class: "bpr-empty"
}, Ae = { key: 1 }, je = ["data-label"], Me = ["data-label"], Ne = { class: "bpr-card bpr-pad" }, Pe = { class: "bpr-card bpr-pad" }, Fe = { class: "bpr-note" }, Ie = {
	__name: "ContractorPage",
	props: {
		host: {
			type: Object,
			required: !0
		},
		id: {
			type: [String, Number],
			required: !0
		}
	},
	setup(c) {
		let l = c, u = _(null), f = _(!1), p = _(""), g = _(""), y = _(!1), C = `${F}/contractors/${l.id}`, w = t(() => B(u.value.insurance_until, l.host.t("locale"))), T = t(() => ({
			expired: "insurance_expired",
			expiring: "insurance_expiring"
		})[u.value.insurance_status]);
		m(async () => {
			try {
				let [e, t] = await Promise.all([l.host.client.get(C), l.host.client.get(`${F}/options`)]);
				f.value = t.data.registration === "siret", u.value = e.data.contractor;
			} catch (e) {
				p.value = V(e).general;
			}
		});
		async function E() {
			await l.host.client.post(`${C}/archive`), l.host.notify("success", l.host.t("done_archived")), l.host.go("contractors");
		}
		async function D() {
			try {
				await l.host.client.post(`${C}/restore`), u.value.archived = !1, l.host.notify("success", l.host.t("done_restored"));
			} catch (e) {
				l.host.notify("error", l.host.error(V(e).general));
			}
		}
		return (t, l) => {
			let m = b("router-link"), _ = b("BasePageHeader"), C = b("BasePage");
			return h(), n(C, null, {
				default: O(() => [s(m, {
					class: "bpr-back",
					to: `${S(I)}/contractors`
				}, {
					default: O(() => [o("← " + x(c.host.t("back_contractors")), 1)]),
					_: 1
				}, 8, ["to"]), p.value ? (h(), i("p", me, x(c.host.error(p.value)), 1)) : u.value ? (h(), i(e, { key: 2 }, [
					s(_, { title: u.value.name }, {
						actions: O(() => [u.value.archived ? (h(), i("button", {
							key: 0,
							type: "button",
							class: "bpr-btn",
							onClick: D
						}, x(c.host.t("restore")), 1)) : (h(), i(e, { key: 1 }, [a("button", {
							type: "button",
							class: "bpr-btn",
							onClick: l[0] ||= (e) => y.value = !0
						}, x(c.host.t("archive")), 1), a("button", {
							type: "button",
							class: "bpr-btn bpr-primary",
							onClick: l[1] ||= (e) => g.value = "all"
						}, x(c.host.t("edit")), 1)], 64))]),
						default: O(() => [a("div", ge, [a("span", _e, x(u.value.type.label) + " · " + x(u.value.trade.label), 1), u.value.archived ? (h(), i("span", ve, x(c.host.t("archived")), 1)) : r("", !0)])]),
						_: 1
					}, 8, ["title"]),
					a("div", ye, [T.value ? (h(), i("p", {
						key: 0,
						class: d(["bpr-notice", u.value.insurance_status === "expired" ? "bpr-red" : "bpr-amber"])
					}, x(c.host.t(T.value, { date: w.value })), 3)) : r("", !0), a("div", be, [a("div", null, [a("section", xe, [a("div", Se, [a("h2", null, x(c.host.t("contacts")), 1), u.value.archived ? r("", !0) : (h(), i("button", {
						key: 0,
						type: "button",
						class: "bpr-btn",
						onClick: l[2] ||= (e) => g.value = "contact"
					}, x(c.host.t("add_contact")), 1))]), u.value.contacts.length === 0 ? (h(), i("p", Ce, x(c.host.t("to_fill")), 1)) : (h(), i("table", we, [a("thead", null, [a("tr", null, [
						a("th", null, x(c.host.t("name")), 1),
						a("th", null, x(c.host.t("email")), 1),
						a("th", null, x(c.host.t("phone")), 1)
					])]), a("tbody", null, [(h(!0), i(e, null, v(u.value.contacts, (e, t) => (h(), i("tr", { key: e.id }, [
						a("td", null, [a("strong", null, x(e.name), 1), a("small", null, x([e.role, t === 0 && c.host.t("main_contact")].filter(Boolean).join(" · ")), 1)]),
						a("td", null, [e.email ? (h(), i("a", {
							key: 0,
							href: `mailto:${e.email}`
						}, x(e.email), 9, Te)) : r("", !0)]),
						a("td", null, [e.phone ? (h(), i("a", {
							key: 0,
							href: `tel:${e.phone.replace(/\s/g, "")}`
						}, x(e.phone), 9, Ee)) : r("", !0)])
					]))), 128))])]))]), a("section", De, [a("div", Oe, [a("h2", null, x(c.host.t("projects")), 1)]), u.value.lots.length === 0 ? (h(), i("p", ke, x(c.host.t("none_project")), 1)) : (h(), i("table", Ae, [a("thead", null, [a("tr", null, [
						a("th", null, x(c.host.t("project")), 1),
						a("th", null, x(c.host.t("lot")), 1),
						a("th", null, x(c.host.t("phase")), 1)
					])]), a("tbody", null, [(h(!0), i(e, null, v(u.value.lots, (e) => (h(), i("tr", { key: e.id }, [
						a("td", null, [s(m, { to: `${S(I)}/projects/${e.project.id}` }, {
							default: O(() => [o(x(e.project.name), 1)]),
							_: 2
						}, 1032, ["to"]), a("small", null, x(e.project.customer_name), 1)]),
						a("td", { "data-label": c.host.t("lot") }, x(e.label), 9, je),
						a("td", { "data-label": c.host.t("phase") }, [s(J, {
							host: c.host,
							kind: "phases",
							value: e.project.phase
						}, null, 8, ["host", "value"])], 8, Me)
					]))), 128))])]))])]), a("div", null, [a("section", Ne, [
						a("h2", null, x(c.host.t("insurance")), 1),
						a("p", null, [s(J, {
							host: c.host,
							kind: "insurance_states",
							value: u.value.insurance_status
						}, null, 8, ["host", "value"])]),
						a("dl", null, [
							a("dt", null, x(c.host.t("insurer")), 1),
							a("dd", null, x(u.value.insurer || c.host.t("to_fill")), 1),
							a("dt", null, x(c.host.t("policy")), 1),
							a("dd", null, x(u.value.insurance_policy || c.host.t("to_fill")), 1),
							a("dt", null, x(c.host.t("until")), 1),
							a("dd", null, x(w.value || c.host.t("to_fill")), 1)
						])
					]), a("section", Pe, [
						a("h2", null, x(c.host.t("details")), 1),
						a("dl", null, [
							a("dt", null, x(c.host.t(f.value ? "siret" : "registration")), 1),
							a("dd", null, x(u.value.registration_number || c.host.t("to_fill")), 1),
							a("dt", null, x(c.host.t("address")), 1),
							a("dd", null, x(u.value.address || c.host.t("to_fill")), 1)
						]),
						u.value.note ? (h(), i(e, { key: 0 }, [a("h3", null, x(c.host.t("note")), 1), a("p", Fe, x(u.value.note), 1)], 64)) : r("", !0)
					])])])]),
					g.value ? (h(), n(q, {
						key: 0,
						host: c.host,
						contractor: u.value,
						"with-new-contact": g.value === "contact",
						onClose: l[3] ||= (e) => g.value = "",
						onSaved: l[4] ||= (e) => {
							u.value = e, g.value = "";
						}
					}, null, 8, [
						"host",
						"contractor",
						"with-new-contact"
					])) : r("", !0),
					y.value ? (h(), n(H, {
						key: 1,
						host: c.host,
						title: c.host.t("archive"),
						text: c.host.t("confirm_archive_contractor", { name: u.value.name }),
						"submit-label": c.host.t("archive"),
						action: E,
						onClose: l[5] ||= (e) => y.value = !1
					}, null, 8, [
						"host",
						"title",
						"text",
						"submit-label"
					])) : r("", !0)
				], 64)) : (h(), i("p", he, x(c.host.t("loading")), 1))]),
				_: 1
			});
		};
	}
}, Le = { class: "bpr-quiet" }, Re = { class: "bpr-entries" }, ze = [
	"value",
	"aria-label",
	"disabled",
	"onChange"
], Be = [
	"aria-label",
	"disabled",
	"onClick"
], Ve = { class: "bpr-add" }, He = [
	"onUpdate:modelValue",
	"placeholder",
	"aria-label",
	"onKeydown"
], Ue = ["disabled", "onClick"], We = {
	__name: "ListsDialog",
	props: { host: {
		type: Object,
		required: !0
	} },
	emits: ["close"],
	setup(t) {
		let r = [{
			kind: "type",
			name: "types"
		}, {
			kind: "trade",
			name: "trades"
		}], o = t, s = _({
			types: [],
			trades: []
		}), c = g({
			type: "",
			trade: ""
		}), l = _(!1), u = _("");
		async function d(e) {
			l.value = !0, u.value = "";
			let t = !1;
			try {
				await e?.(), t = !0, s.value = (await o.host.client.get(`${F}/options`)).data;
			} catch (e) {
				let { fields: t, general: n } = V(e);
				u.value = t.label ?? n;
			} finally {
				l.value = !1;
			}
			return t;
		}
		async function f(e) {
			let t = c[e].trim();
			t && await d(() => o.host.client.post("/api/v1/building-projects/options", {
				kind: e,
				label: t
			})) && (c[e] = "");
		}
		async function p(e, t) {
			await d(() => o.host.client.put(`/api/v1/building-projects/options/${e.id}`, { label: t.value })) || (t.value = e.label);
		}
		return m(() => d()), (o, m) => (h(), n(P, {
			host: t.host,
			title: t.host.t("lists"),
			busy: l.value,
			error: u.value,
			onClose: m[1] ||= (e) => o.$emit("close"),
			onSubmit: () => {}
		}, {
			default: O(() => [a("p", Le, x(t.host.t("lists_hint")), 1), (h(), i(e, null, v(r, (n) => a("section", { key: n.kind }, [
				a("h3", null, x(t.host.t(n.name)), 1),
				a("ul", Re, [(h(!0), i(e, null, v(s.value[n.name], (e) => (h(), i("li", { key: e.id }, [a("input", {
					value: e.label,
					maxlength: "80",
					"aria-label": t.host.t("rename", { label: e.label }),
					disabled: l.value,
					onChange: (t) => p(e, t.target),
					onKeydown: m[0] ||= A(j((e) => e.target.blur(), ["prevent"]), ["enter"])
				}, null, 40, ze), a("button", {
					type: "button",
					class: "bpr-link",
					"aria-label": t.host.t("delete", { label: e.label }),
					disabled: l.value,
					onClick: (n) => d(() => t.host.client.delete(`${S(F)}/options/${e.id}`))
				}, x(t.host.t("remove")), 9, Be)]))), 128))]),
				a("div", Ve, [k(a("input", {
					"onUpdate:modelValue": (e) => c[n.kind] = e,
					maxlength: "80",
					placeholder: t.host.t("new_entry"),
					"aria-label": `${t.host.t(n.name)} : ${t.host.t("new_entry")}`,
					onKeydown: A(j((e) => f(n.kind), ["prevent"]), ["enter"])
				}, null, 40, He), [[E, c[n.kind]]]), a("button", {
					type: "button",
					class: "bpr-btn",
					disabled: l.value || !c[n.kind].trim(),
					onClick: (e) => f(n.kind)
				}, x(t.host.t("add")), 9, Ue)])
			])), 64))]),
			_: 1
		}, 8, [
			"host",
			"title",
			"busy",
			"error"
		]));
	}
}, Ge = { class: "bpr" }, Ke = { class: "bpr-tools" }, qe = ["placeholder", "aria-label"], Je = ["aria-label"], Ye = { value: "" }, Xe = ["value"], Ze = ["aria-label"], Qe = { value: "" }, $e = ["value"], et = { class: "bpr-check" }, tt = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, nt = {
	key: 1,
	class: "bpr-quiet"
}, rt = {
	key: 2,
	class: "bpr-card"
}, it = {
	key: 0,
	class: "bpr-empty"
}, at = { key: 1 }, ot = ["data-label"], st = ["data-label"], ct = ["data-label"], lt = { key: 0 }, ut = ["data-label"], dt = {
	__name: "ContractorsPage",
	props: { host: {
		type: Object,
		required: !0
	} },
	setup(c) {
		let l = c, u = _(null), d = _(""), f = _(""), p = _(""), m = _(""), g = _(!1), y = _(!1), w = _(!1), A = t(() => [...new Map((u.value ?? []).map((e) => [e.trade.id, e.trade.label]))].sort((e, t) => e[1].localeCompare(t[1]))), j = t(() => u.value.filter((e) => (!p.value || e.trade.id === p.value) && (!m.value || e.insurance_status === m.value) && z(f.value, [
			e.name,
			e.type.label,
			e.trade.label,
			...e.contacts.flatMap((e) => [e.name, e.email])
		])));
		async function M() {
			let e = g.value;
			d.value = "";
			try {
				let { data: t } = await l.host.client.get(`${F}/contractors`, { params: e ? { archived: 1 } : {} });
				e === g.value && (u.value = t.contractors);
			} catch (e) {
				d.value = V(e).general;
			}
		}
		function N() {
			w.value = !1, M();
		}
		return D(g, () => {
			u.value = null, p.value = "", M();
		}, { immediate: !0 }), (t, l) => {
			let _ = b("BasePageHeader"), D = b("router-link"), M = b("BasePage");
			return h(), n(M, null, {
				default: O(() => [
					s(_, {
						title: c.host.t("contractors"),
						help: c.host.t("contractors_help")
					}, {
						actions: O(() => [a("button", {
							type: "button",
							class: "bpr-btn",
							onClick: l[0] ||= (e) => w.value = !0
						}, x(c.host.t("lists")), 1), a("button", {
							type: "button",
							class: "bpr-btn bpr-primary",
							onClick: l[1] ||= (e) => y.value = !0
						}, x(c.host.t("new_contractor")), 1)]),
						_: 1
					}, 8, ["title", "help"]),
					a("div", Ge, [a("div", Ke, [
						k(a("input", {
							"onUpdate:modelValue": l[2] ||= (e) => f.value = e,
							type: "search",
							placeholder: c.host.t("search"),
							"aria-label": c.host.t("search")
						}, null, 8, qe), [[E, f.value]]),
						k(a("select", {
							"onUpdate:modelValue": l[3] ||= (e) => p.value = e,
							"aria-label": c.host.t("trade")
						}, [a("option", Ye, x(c.host.t("all_trades")), 1), (h(!0), i(e, null, v(A.value, ([e, t]) => (h(), i("option", {
							key: e,
							value: e
						}, x(t), 9, Xe))), 128))], 8, Je), [[T, p.value]]),
						k(a("select", {
							"onUpdate:modelValue": l[4] ||= (e) => m.value = e,
							"aria-label": c.host.t("insurance")
						}, [a("option", Qe, x(c.host.t("all_insurances")), 1), (h(!0), i(e, null, v(S(re), (e) => (h(), i("option", {
							key: e,
							value: e
						}, x(c.host.t(`insurance_states.${e}`)), 9, $e))), 128))], 8, Ze), [[T, m.value]]),
						a("label", et, [k(a("input", {
							"onUpdate:modelValue": l[5] ||= (e) => g.value = e,
							type: "checkbox"
						}, null, 512), [[C, g.value]]), o(" " + x(c.host.t("show_archived")), 1)])
					]), d.value ? (h(), i("p", tt, x(c.host.error(d.value)), 1)) : u.value === null ? (h(), i("p", nt, x(c.host.t("loading")), 1)) : (h(), i("div", rt, [j.value.length === 0 ? (h(), i("p", it, x(c.host.t(u.value.length ? "none_match" : g.value ? "none_archived" : "none_contractor")), 1)) : (h(), i("table", at, [a("thead", null, [a("tr", null, [
						a("th", null, x(c.host.t("contractor")), 1),
						a("th", null, x(c.host.t("trade")), 1),
						a("th", null, x(c.host.t("contact")), 1),
						a("th", null, x(c.host.t("insurance")), 1),
						a("th", null, x(c.host.t("projects")), 1)
					])]), a("tbody", null, [(h(!0), i(e, null, v(j.value, (e) => (h(), i("tr", { key: e.id }, [
						a("td", null, [s(D, { to: `${S(I)}/contractors/${e.id}` }, {
							default: O(() => [o(x(e.name), 1)]),
							_: 2
						}, 1032, ["to"]), a("small", null, x(e.type.label), 1)]),
						a("td", { "data-label": c.host.t("trade") }, x(e.trade.label), 9, ot),
						a("td", { "data-label": c.host.t("contact") }, [o(x(e.contacts[0]?.name), 1), a("small", null, x(e.contacts[0]?.phone), 1)], 8, st),
						a("td", { "data-label": c.host.t("insurance") }, [s(J, {
							host: c.host,
							kind: "insurance_states",
							value: e.insurance_status
						}, null, 8, ["host", "value"]), e.insurance_until ? (h(), i("small", lt, x(c.host.t("until_short", { date: S(B)(e.insurance_until, c.host.t("locale")) })), 1)) : r("", !0)], 8, ct),
						a("td", { "data-label": c.host.t("projects") }, x(e.projects_count), 9, ut)
					]))), 128))])]))]))]),
					y.value ? (h(), n(q, {
						key: 0,
						host: c.host,
						onClose: l[6] ||= (e) => y.value = !1,
						onSaved: l[7] ||= (e) => c.host.go(`contractors/${e.id}`)
					}, null, 8, ["host"])) : r("", !0),
					w.value ? (h(), n(We, {
						key: 1,
						host: c.host,
						onClose: N
					}, null, 8, ["host"])) : r("", !0)
				]),
				_: 1
			});
		};
	}
}, ft = {
	key: 0,
	class: "bpr-notice bpr-amber"
}, pt = { class: "bpr-fields" }, Y = {
	__name: "ProjectForm",
	props: {
		host: {
			type: Object,
			required: !0
		},
		project: {
			type: Object,
			default: null
		},
		customerId: {
			type: Number,
			default: null
		}
	},
	emits: ["close", "saved"],
	setup(e, { emit: o }) {
		let c = e, l = o, u = g({
			name: c.project?.name ?? "",
			customer_id: c.project?.customer.id ?? c.customerId,
			phase: c.project?.phase ?? "design",
			address: c.project?.address ?? "",
			starts_on: c.project?.starts_on ?? ""
		}), d = _(null), f = _(!1), p = _(""), v = _({}), y = L.map((e) => ({
			id: e,
			label: c.host.t(`phases.${e}`)
		})), b = t(() => {
			let e = (d.value ?? []).map((e) => ({
				id: e.id,
				label: e.name
			})), t = c.project?.customer;
			return t && !e.some((e) => e.id === t.id) && e.unshift({
				id: t.id,
				label: t.name
			}), e;
		});
		m(async () => {
			try {
				d.value = (await c.host.client.get(`${F}/customers`)).data.customers;
			} catch (e) {
				p.value = V(e).general;
			}
		});
		async function C() {
			f.value = !0, p.value = "", v.value = {};
			try {
				let { data: e } = c.project ? await c.host.client.put(`${F}/projects/${c.project.id}`, u) : await c.host.client.post(`${F}/projects`, u);
				c.host.notify("success", c.host.t("saved")), l("saved", e.project);
			} catch (e) {
				({fields: v.value, general: p.value} = V(e));
			} finally {
				f.value = !1;
			}
		}
		return (t, o) => (h(), n(P, {
			host: e.host,
			title: e.host.t(e.project ? "edit_project" : "new_project"),
			"submit-label": e.host.t("save"),
			busy: f.value,
			ready: d.value !== null,
			error: p.value,
			onClose: o[5] ||= (e) => t.$emit("close"),
			onSubmit: C
		}, {
			default: O(() => [d.value !== null && b.value.length === 0 ? (h(), i("p", ft, x(e.host.t("no_customer")), 1)) : r("", !0), a("div", pt, [
				s(K, {
					modelValue: u.name,
					"onUpdate:modelValue": o[0] ||= (e) => u.name = e,
					host: e.host,
					label: e.host.t("project_name"),
					error: v.value.name,
					required: "",
					wide: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"error"
				]),
				s(W, {
					modelValue: u.customer_id,
					"onUpdate:modelValue": o[1] ||= (e) => u.customer_id = e,
					host: e.host,
					label: e.host.t("customer"),
					options: b.value,
					error: v.value.customer_id,
					required: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"options",
					"error"
				]),
				s(W, {
					modelValue: u.phase,
					"onUpdate:modelValue": o[2] ||= (e) => u.phase = e,
					host: e.host,
					label: e.host.t("phase"),
					options: S(y),
					error: v.value.phase,
					required: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"options",
					"error"
				]),
				s(K, {
					modelValue: u.address,
					"onUpdate:modelValue": o[3] ||= (e) => u.address = e,
					host: e.host,
					label: e.host.t("site_address"),
					error: v.value.address,
					wide: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"error"
				]),
				s(K, {
					modelValue: u.starts_on,
					"onUpdate:modelValue": o[4] ||= (e) => u.starts_on = e,
					type: "date",
					host: e.host,
					label: e.host.t("starts_on"),
					error: v.value.starts_on
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"error"
				])
			])]),
			_: 1
		}, 8, [
			"host",
			"title",
			"submit-label",
			"busy",
			"ready",
			"error"
		]));
	}
}, mt = { class: "bpr bpr-card" }, ht = { class: "bpr-card-head" }, gt = {
	key: 0,
	class: "bpr-empty bpr-error",
	role: "alert"
}, _t = {
	key: 1,
	class: "bpr-empty"
}, vt = {
	key: 2,
	class: "bpr-empty"
}, yt = { key: 3 }, bt = ["data-label"], xt = ["data-label"], St = {
	__name: "CustomerProjects",
	props: {
		host: {
			type: Object,
			required: !0
		},
		customerId: {
			type: Number,
			required: !0
		}
	},
	setup(t) {
		let c = t, l = _(null), u = _(""), d = _(!1);
		return m(async () => {
			try {
				l.value = (await c.host.client.get(`${F}/projects`, { params: { customer_id: c.customerId } })).data.projects;
			} catch (e) {
				u.value = V(e).general;
			}
		}), (c, f) => {
			let p = b("router-link");
			return h(), i("section", mt, [
				a("div", ht, [a("h2", null, x(t.host.t("projects")), 1), a("button", {
					type: "button",
					class: "bpr-btn",
					onClick: f[0] ||= (e) => d.value = !0
				}, x(t.host.t("new_project")), 1)]),
				u.value ? (h(), i("p", gt, x(t.host.error(u.value)), 1)) : l.value === null ? (h(), i("p", _t, x(t.host.t("loading")), 1)) : l.value.length === 0 ? (h(), i("p", vt, x(t.host.t("none_project")), 1)) : (h(), i("table", yt, [a("thead", null, [a("tr", null, [
					a("th", null, x(t.host.t("project")), 1),
					a("th", null, x(t.host.t("phase")), 1),
					a("th", null, x(t.host.t("contractors")), 1)
				])]), a("tbody", null, [(h(!0), i(e, null, v(l.value, (e) => (h(), i("tr", { key: e.id }, [
					a("td", null, [s(p, { to: `${S(I)}/projects/${e.id}` }, {
						default: O(() => [o(x(e.name), 1)]),
						_: 2
					}, 1032, ["to"])]),
					a("td", { "data-label": t.host.t("phase") }, [s(J, {
						host: t.host,
						kind: "phases",
						value: e.phase
					}, null, 8, ["host", "value"])], 8, bt),
					a("td", { "data-label": t.host.t("contractors") }, x(e.contractors.join(", ") || "0"), 9, xt)
				]))), 128))])])),
				d.value ? (h(), n(Y, {
					key: 4,
					host: t.host,
					"customer-id": t.customerId,
					onClose: f[1] ||= (e) => d.value = !1,
					onSaved: f[2] ||= (e) => t.host.go(`projects/${e.id}`)
				}, null, 8, ["host", "customer-id"])) : r("", !0)
			]);
		};
	}
}, X = {
	fr: { building_projects: {
		locale: "fr-FR",
		projects: "Projets",
		project: "Projet",
		contractors: "Entreprises",
		contractor: "Entreprise",
		projects_help: "Un projet relie un client aux entreprises qui y travaillent, des études à la réception.",
		contractors_help: "Les entreprises du bâtiment et les autres intervenants de vos projets. Elles sont payées par vos clients : vos propres achats restent dans Fournisseurs.",
		new_project: "Nouveau projet",
		edit_project: "Modifier le projet",
		new_contractor: "Nouvelle entreprise",
		edit_contractor: "Modifier l’entreprise",
		customer: "Client",
		phase: "Phase",
		address: "Adresse",
		site_address: "Adresse du projet",
		starts_on: "Début des travaux",
		not_set: "Non fixé",
		to_fill: "À renseigner",
		phases: {
			design: "Études",
			tender: "Consultation des entreprises",
			works: "Travaux",
			handover: "Réception",
			closed: "Terminé"
		},
		name: "Nom",
		project_name: "Nom du projet",
		type: "Type",
		trade: "Métier",
		lot: "Lot",
		lot_hint: "Par exemple : Gros œuvre",
		registration: "Numéro d’immatriculation",
		siret: "SIRET",
		siret_hint: "14 chiffres, facultatif",
		contacts: "Contacts",
		contact: "Contact",
		main_contact: "Contact principal, reçoit les e-mails",
		add_contact: "Ajouter un contact",
		remove_contact: "Retirer ce contact",
		role: "Rôle",
		email: "E-mail",
		phone: "Téléphone",
		insurance: "Assurance décennale",
		insurer: "Assureur",
		policy: "Numéro de contrat",
		until: "Valable jusqu’au",
		until_short: "jusqu’au {date}",
		insurance_states: {
			missing: "À renseigner",
			expired: "Expirée",
			expiring: "Expire bientôt",
			valid: "À jour"
		},
		insurance_expired: "Assurance décennale expirée depuis le {date}. Demandez une nouvelle attestation.",
		insurance_expiring: "L’assurance décennale expire le {date}. Pensez à demander la nouvelle attestation.",
		project_expired: "Assurance décennale expirée : {names}. Demandez une nouvelle attestation avant l’intervention.",
		expired_count: "Assurances expirées : {count}",
		note: "Note interne",
		note_hint: "Visible par votre équipe seulement.",
		details: "Coordonnées",
		project_contractors: "Entreprises du projet",
		add_contractor: "Ajouter une entreprise",
		no_lot: "Aucune entreprise pour le moment. Ajoutez-les quand elles sont consultées ou retenues.",
		search: "Chercher un nom, un métier, un contact",
		search_projects: "Chercher un projet, un client, une adresse",
		all_trades: "Tous les métiers",
		all_insurances: "Toutes les assurances",
		all_phases: "Toutes les phases",
		show_archived: "Voir les archives",
		none_project: "Aucun projet pour le moment.",
		none_contractor: "Aucune entreprise pour le moment.",
		none_match: "Rien ne correspond à cette recherche.",
		none_archived: "Aucune archive.",
		lists: "Types et métiers",
		lists_hint: "Ces listes sont à vous. Une entrée déjà utilisée peut être renommée, pas supprimée.",
		types: "Types d’intervenant",
		trades: "Métiers",
		add: "Ajouter",
		rename: "Renommer {label}",
		delete: "Supprimer {label}",
		new_entry: "Nouvelle entrée",
		save: "Enregistrer",
		cancel: "Annuler",
		close: "Fermer",
		edit: "Modifier",
		remove: "Retirer",
		remove_named: "Retirer {name}",
		archive: "Archiver",
		restore: "Désarchiver",
		archived: "Archivé",
		choose: "Choisir…",
		loading: "Chargement…",
		back_projects: "Projets",
		back_contractors: "Entreprises",
		confirm_remove_title: "Retirer du projet",
		confirm_remove: "Retirer {name} du lot « {lot} » ? Sa fiche n’est pas supprimée.",
		confirm_archive_project: "Archiver « {name} » ? Le projet quitte la liste, son contenu est gardé et vous pourrez le désarchiver.",
		confirm_archive_contractor: "Archiver {name} ? Elle ne sera plus proposée, son historique est gardé et vous pourrez la désarchiver.",
		saved: "Enregistré.",
		done_archived: "Archivé.",
		done_restored: "Désarchivé.",
		done_removed: "Retirée du projet.",
		customer_deleted: "client supprimé",
		no_customer: "Créez d’abord un client dans le menu Clients.",
		no_contractor: "Créez d’abord une entreprise dans le menu Entreprises.",
		errors: {
			fields: "Corrigez les champs signalés.",
			required: "À remplir.",
			invalid: "Valeur non valable.",
			too_long: "Trop long.",
			duplicate: "Existe déjà.",
			email: "Adresse e-mail non valable.",
			date: "Date non valable.",
			siret: "SIRET non valable : 14 chiffres, à recopier exactement. Laissez vide si vous ne l’avez pas.",
			option_in_use: "Cette entrée est utilisée : renommez-la plutôt.",
			contractor_on_open_project: "Cette entreprise travaille sur un projet en cours : retirez-la d’abord de ce projet.",
			forbidden: "Vous n’avez pas accès à cette page.",
			not_found: "Introuvable.",
			network: "L’action n’a pas abouti. Réessayez."
		}
	} },
	en: { building_projects: {
		locale: "en-GB",
		projects: "Projects",
		project: "Project",
		contractors: "Contractors",
		contractor: "Contractor",
		projects_help: "A project links a customer to the contractors working on it, from design to handover.",
		contractors_help: "Contractors and other parties on your projects. Your customers pay them: your own purchases stay under Suppliers.",
		new_project: "New project",
		edit_project: "Edit project",
		new_contractor: "New contractor",
		edit_contractor: "Edit contractor",
		customer: "Customer",
		phase: "Phase",
		address: "Address",
		site_address: "Project address",
		starts_on: "Works start",
		not_set: "Not set",
		to_fill: "Not provided",
		phases: {
			design: "Design",
			tender: "Tender",
			works: "Works",
			handover: "Handover",
			closed: "Closed"
		},
		name: "Name",
		project_name: "Project name",
		type: "Type",
		trade: "Trade",
		lot: "Work package",
		lot_hint: "For example: Structural work",
		registration: "Registration number",
		siret: "SIRET",
		siret_hint: "14 digits, optional",
		contacts: "Contacts",
		contact: "Contact",
		main_contact: "Main contact, receives e-mails",
		add_contact: "Add a contact",
		remove_contact: "Remove this contact",
		role: "Role",
		email: "Email",
		phone: "Phone",
		insurance: "Liability insurance",
		insurer: "Insurer",
		policy: "Policy number",
		until: "Valid until",
		until_short: "until {date}",
		insurance_states: {
			missing: "Not provided",
			expired: "Expired",
			expiring: "Expires soon",
			valid: "Valid"
		},
		insurance_expired: "Insurance expired on {date}. Ask for a new certificate.",
		insurance_expiring: "Insurance expires on {date}. Remember to ask for the new certificate.",
		project_expired: "Insurance expired: {names}. Ask for a new certificate before work starts.",
		expired_count: "Expired insurances: {count}",
		note: "Internal note",
		note_hint: "Only your team can see it.",
		details: "Details",
		project_contractors: "Contractors on this project",
		add_contractor: "Add a contractor",
		no_lot: "No contractor yet. Add them once consulted or chosen.",
		search: "Search a name, a trade, a contact",
		search_projects: "Search a project, a customer, an address",
		all_trades: "All trades",
		all_insurances: "All insurances",
		all_phases: "All phases",
		show_archived: "Show archived",
		none_project: "No project yet.",
		none_contractor: "No contractor yet.",
		none_match: "Nothing matches this search.",
		none_archived: "Nothing archived.",
		lists: "Types and trades",
		lists_hint: "These lists are yours. An entry already in use can be renamed, not deleted.",
		types: "Contractor types",
		trades: "Trades",
		add: "Add",
		rename: "Rename {label}",
		delete: "Delete {label}",
		new_entry: "New entry",
		save: "Save",
		cancel: "Cancel",
		close: "Close",
		edit: "Edit",
		remove: "Remove",
		remove_named: "Remove {name}",
		archive: "Archive",
		restore: "Restore",
		archived: "Archived",
		choose: "Choose…",
		loading: "Loading…",
		back_projects: "Projects",
		back_contractors: "Contractors",
		confirm_remove_title: "Remove from the project",
		confirm_remove: "Remove {name} from “{lot}”? Their record is kept.",
		confirm_archive_project: "Archive “{name}”? It leaves the list, its content is kept and you can restore it.",
		confirm_archive_contractor: "Archive {name}? They will no longer be offered, their history is kept and you can restore them.",
		saved: "Saved.",
		done_archived: "Archived.",
		done_restored: "Restored.",
		done_removed: "Removed from the project.",
		customer_deleted: "deleted customer",
		no_customer: "Create a customer first, in the Customers menu.",
		no_contractor: "Create a contractor first, in the Contractors menu.",
		errors: {
			fields: "Please correct the fields below.",
			required: "Required.",
			invalid: "Invalid value.",
			too_long: "Too long.",
			duplicate: "Already exists.",
			email: "Invalid email address.",
			date: "Invalid date.",
			siret: "Invalid SIRET: 14 digits, copied exactly. Leave it empty if you do not have it.",
			option_in_use: "This entry is in use: rename it instead.",
			contractor_on_open_project: "This contractor works on an open project: remove them from it first.",
			forbidden: "You cannot access this page.",
			not_found: "Not found.",
			network: "The action failed. Please try again."
		}
	} }
}, Ct = {
	key: 0,
	class: "bpr-notice bpr-amber"
}, wt = { class: "bpr-fields" }, Tt = {
	__name: "LotForm",
	props: {
		host: {
			type: Object,
			required: !0
		},
		projectId: {
			type: Number,
			required: !0
		}
	},
	emits: ["close", "saved"],
	setup(e, { emit: o }) {
		let c = e, l = o, u = g({
			contractor_id: null,
			label: ""
		}), d = _(null), f = _(!1), p = _(""), v = _({}), y = t(() => (d.value ?? []).map((e) => ({
			id: e.id,
			label: `${e.name} (${e.trade.label}, ${c.host.t("insurance").toLowerCase()} : ${c.host.t(`insurance_states.${e.insurance_status}`).toLowerCase()})`
		})));
		m(async () => {
			try {
				d.value = (await c.host.client.get(`${F}/contractors`)).data.contractors;
			} catch (e) {
				p.value = V(e).general;
			}
		});
		async function b() {
			f.value = !0, p.value = "", v.value = {};
			try {
				let { data: e } = await c.host.client.post(`${F}/projects/${c.projectId}/lots`, u);
				c.host.notify("success", c.host.t("saved")), l("saved", e.project);
			} catch (e) {
				({fields: v.value, general: p.value} = V(e));
			} finally {
				f.value = !1;
			}
		}
		return (t, o) => (h(), n(P, {
			host: e.host,
			title: e.host.t("add_contractor"),
			"submit-label": e.host.t("add"),
			busy: f.value,
			ready: d.value !== null,
			error: p.value,
			onClose: o[2] ||= (e) => t.$emit("close"),
			onSubmit: b
		}, {
			default: O(() => [d.value?.length === 0 ? (h(), i("p", Ct, x(e.host.t("no_contractor")), 1)) : r("", !0), a("div", wt, [s(W, {
				modelValue: u.contractor_id,
				"onUpdate:modelValue": o[0] ||= (e) => u.contractor_id = e,
				host: e.host,
				label: e.host.t("contractor"),
				options: y.value,
				error: v.value.contractor_id,
				required: "",
				wide: ""
			}, null, 8, [
				"modelValue",
				"host",
				"label",
				"options",
				"error"
			]), s(K, {
				modelValue: u.label,
				"onUpdate:modelValue": o[1] ||= (e) => u.label = e,
				host: e.host,
				label: e.host.t("lot"),
				hint: e.host.t("lot_hint"),
				error: v.value.label,
				required: "",
				wide: ""
			}, null, 8, [
				"modelValue",
				"host",
				"label",
				"hint",
				"error"
			])])]),
			_: 1
		}, 8, [
			"host",
			"title",
			"submit-label",
			"busy",
			"ready",
			"error"
		]));
	}
}, Et = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, Dt = {
	key: 1,
	class: "bpr-quiet"
}, Ot = { class: "bpr-pills" }, kt = {
	key: 0,
	class: "bpr-pill bpr-grey"
}, At = { class: "bpr" }, jt = {
	key: 0,
	class: "bpr-notice bpr-red"
}, Mt = { class: "bpr-two" }, Nt = { class: "bpr-card" }, Pt = { class: "bpr-card-head" }, Ft = {
	key: 0,
	class: "bpr-empty"
}, It = { key: 1 }, Lt = { key: 0 }, Rt = { class: "bpr-hidden" }, zt = ["data-label"], Bt = { key: 0 }, Vt = ["aria-label", "onClick"], Ht = { class: "bpr-card bpr-pad" }, Ut = {
	__name: "ProjectPage",
	props: {
		host: {
			type: Object,
			required: !0
		},
		id: {
			type: [String, Number],
			required: !0
		}
	},
	setup(c) {
		let l = c, u = _(null), d = _(""), f = _(!1), p = _(!1), g = _(null), y = _(!1), C = `${F}/projects/${l.id}`, w = t(() => [...new Set(u.value.lots.filter((e) => e.contractor.insurance_status === "expired").map((e) => e.contractor.name))].join(", "));
		m(async () => {
			try {
				u.value = (await l.host.client.get(C)).data.project;
			} catch (e) {
				d.value = V(e).general;
			}
		});
		async function T() {
			u.value = (await l.host.client.delete(`${C}/lots/${g.value.id}`)).data.project, l.host.notify("success", l.host.t("done_removed"));
		}
		async function E() {
			await l.host.client.post(`${C}/archive`), l.host.notify("success", l.host.t("done_archived")), l.host.go("projects");
		}
		async function D() {
			try {
				await l.host.client.post(`${C}/restore`), u.value.archived = !1, l.host.notify("success", l.host.t("done_restored"));
			} catch (e) {
				l.host.notify("error", l.host.error(V(e).general));
			}
		}
		return (t, l) => {
			let m = b("router-link"), _ = b("BasePageHeader"), C = b("BasePage");
			return h(), n(C, null, {
				default: O(() => [s(m, {
					class: "bpr-back",
					to: `${S(I)}/projects`
				}, {
					default: O(() => [o("← " + x(c.host.t("back_projects")), 1)]),
					_: 1
				}, 8, ["to"]), d.value ? (h(), i("p", Et, x(c.host.error(d.value)), 1)) : u.value ? (h(), i(e, { key: 2 }, [
					s(_, { title: u.value.name }, {
						actions: O(() => [u.value.archived ? (h(), i("button", {
							key: 0,
							type: "button",
							class: "bpr-btn",
							onClick: D
						}, x(c.host.t("restore")), 1)) : (h(), i(e, { key: 1 }, [a("button", {
							type: "button",
							class: "bpr-btn",
							onClick: l[0] ||= (e) => y.value = !0
						}, x(c.host.t("archive")), 1), a("button", {
							type: "button",
							class: "bpr-btn bpr-primary",
							onClick: l[1] ||= (e) => f.value = !0
						}, x(c.host.t("edit")), 1)], 64))]),
						default: O(() => [a("div", Ot, [s(J, {
							host: c.host,
							kind: "phases",
							value: u.value.phase
						}, null, 8, ["host", "value"]), u.value.archived ? (h(), i("span", kt, x(c.host.t("archived")), 1)) : r("", !0)])]),
						_: 1
					}, 8, ["title"]),
					a("div", At, [w.value ? (h(), i("p", jt, x(c.host.t("project_expired", { names: w.value })), 1)) : r("", !0), a("div", Mt, [a("section", Nt, [a("div", Pt, [a("h2", null, x(c.host.t("project_contractors")), 1), u.value.archived ? r("", !0) : (h(), i("button", {
						key: 0,
						type: "button",
						class: "bpr-btn",
						onClick: l[2] ||= (e) => p.value = !0
					}, x(c.host.t("add_contractor")), 1))]), u.value.lots.length === 0 ? (h(), i("p", Ft, x(c.host.t("no_lot")), 1)) : (h(), i("table", It, [a("thead", null, [a("tr", null, [
						a("th", null, x(c.host.t("lot")), 1),
						a("th", null, x(c.host.t("contractor")), 1),
						a("th", null, x(c.host.t("insurance")), 1),
						u.value.archived ? r("", !0) : (h(), i("th", Lt, [a("span", Rt, x(c.host.t("remove")), 1)]))
					])]), a("tbody", null, [(h(!0), i(e, null, v(u.value.lots, (e) => (h(), i("tr", { key: e.id }, [
						a("td", null, [a("strong", null, x(e.label), 1)]),
						a("td", null, [s(m, { to: `${S(I)}/contractors/${e.contractor.id}` }, {
							default: O(() => [o(x(e.contractor.name), 1)]),
							_: 2
						}, 1032, ["to"]), a("small", null, x(e.contractor.contact?.phone), 1)]),
						a("td", { "data-label": c.host.t("insurance") }, [s(J, {
							host: c.host,
							kind: "insurance_states",
							value: e.contractor.insurance_status
						}, null, 8, ["host", "value"])], 8, zt),
						u.value.archived ? r("", !0) : (h(), i("td", Bt, [a("button", {
							type: "button",
							class: "bpr-link",
							"aria-label": c.host.t("remove_named", { name: `${e.contractor.name}, ${e.label}` }),
							onClick: (t) => g.value = e
						}, x(c.host.t("remove")), 9, Vt)]))
					]))), 128))])]))]), a("section", Ht, [a("h2", null, x(c.host.t("project")), 1), a("dl", null, [
						a("dt", null, x(c.host.t("customer")), 1),
						a("dd", null, [u.value.customer.exists ? (h(), n(m, {
							key: 0,
							to: `/admin/customers/${u.value.customer.id}/view`
						}, {
							default: O(() => [o(x(u.value.customer.name), 1)]),
							_: 1
						}, 8, ["to"])) : (h(), i(e, { key: 1 }, [o(x(u.value.customer.name) + " (" + x(c.host.t("customer_deleted")) + ")", 1)], 64))]),
						a("dt", null, x(c.host.t("address")), 1),
						a("dd", null, x(u.value.address || c.host.t("to_fill")), 1),
						a("dt", null, x(c.host.t("starts_on")), 1),
						a("dd", null, x(S(B)(u.value.starts_on, c.host.t("locale")) || c.host.t("not_set")), 1)
					])])])]),
					f.value ? (h(), n(Y, {
						key: 0,
						host: c.host,
						project: u.value,
						onClose: l[3] ||= (e) => f.value = !1,
						onSaved: l[4] ||= (e) => {
							u.value = e, f.value = !1;
						}
					}, null, 8, ["host", "project"])) : r("", !0),
					p.value ? (h(), n(Tt, {
						key: 1,
						host: c.host,
						"project-id": u.value.id,
						onClose: l[5] ||= (e) => p.value = !1,
						onSaved: l[6] ||= (e) => {
							u.value = e, p.value = !1;
						}
					}, null, 8, ["host", "project-id"])) : r("", !0),
					g.value ? (h(), n(H, {
						key: 2,
						host: c.host,
						title: c.host.t("confirm_remove_title"),
						text: c.host.t("confirm_remove", {
							name: g.value.contractor.name,
							lot: g.value.label
						}),
						"submit-label": c.host.t("remove"),
						action: T,
						onClose: l[7] ||= (e) => g.value = null
					}, null, 8, [
						"host",
						"title",
						"text",
						"submit-label"
					])) : r("", !0),
					y.value ? (h(), n(H, {
						key: 3,
						host: c.host,
						title: c.host.t("archive"),
						text: c.host.t("confirm_archive_project", { name: u.value.name }),
						"submit-label": c.host.t("archive"),
						action: E,
						onClose: l[8] ||= (e) => y.value = !1
					}, null, 8, [
						"host",
						"title",
						"text",
						"submit-label"
					])) : r("", !0)
				], 64)) : (h(), i("p", Dt, x(c.host.t("loading")), 1))]),
				_: 1
			});
		};
	}
}, Wt = { class: "bpr" }, Gt = { class: "bpr-tools" }, Kt = ["placeholder", "aria-label"], qt = ["aria-label"], Jt = { value: "" }, Yt = ["value"], Z = { class: "bpr-check" }, Xt = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, Zt = {
	key: 1,
	class: "bpr-quiet"
}, Qt = {
	key: 2,
	class: "bpr-card"
}, $t = {
	key: 0,
	class: "bpr-empty"
}, en = { key: 1 }, tn = ["data-label"], nn = ["data-label"], rn = ["data-label"], an = {
	key: 0,
	class: "bpr-error"
}, on = {
	__name: "ProjectsPage",
	props: { host: {
		type: Object,
		required: !0
	} },
	setup(c) {
		let l = c, u = _(null), d = _(""), f = _(""), p = _(""), m = _(!1), g = _(!1), y = t(() => u.value.filter((e) => (!p.value || e.phase === p.value) && z(f.value, [
			e.name,
			e.customer.name,
			e.address,
			...e.contractors
		])));
		return D(m, async (e) => {
			u.value = null, d.value = "";
			try {
				let { data: t } = await l.host.client.get(`${F}/projects`, { params: e ? { archived: 1 } : {} });
				e === m.value && (u.value = t.projects);
			} catch (e) {
				d.value = V(e).general;
			}
		}, { immediate: !0 }), (t, l) => {
			let _ = b("BasePageHeader"), w = b("router-link"), D = b("BasePage");
			return h(), n(D, null, {
				default: O(() => [
					s(_, {
						title: c.host.t("projects"),
						help: c.host.t("projects_help")
					}, {
						actions: O(() => [a("button", {
							type: "button",
							class: "bpr-btn bpr-primary",
							onClick: l[0] ||= (e) => g.value = !0
						}, x(c.host.t("new_project")), 1)]),
						_: 1
					}, 8, ["title", "help"]),
					a("div", Wt, [a("div", Gt, [
						k(a("input", {
							"onUpdate:modelValue": l[1] ||= (e) => f.value = e,
							type: "search",
							placeholder: c.host.t("search_projects"),
							"aria-label": c.host.t("search_projects")
						}, null, 8, Kt), [[E, f.value]]),
						k(a("select", {
							"onUpdate:modelValue": l[2] ||= (e) => p.value = e,
							"aria-label": c.host.t("phase")
						}, [a("option", Jt, x(c.host.t("all_phases")), 1), (h(!0), i(e, null, v(S(L), (e) => (h(), i("option", {
							key: e,
							value: e
						}, x(c.host.t(`phases.${e}`)), 9, Yt))), 128))], 8, qt), [[T, p.value]]),
						a("label", Z, [k(a("input", {
							"onUpdate:modelValue": l[3] ||= (e) => m.value = e,
							type: "checkbox"
						}, null, 512), [[C, m.value]]), o(" " + x(c.host.t("show_archived")), 1)])
					]), d.value ? (h(), i("p", Xt, x(c.host.error(d.value)), 1)) : u.value === null ? (h(), i("p", Zt, x(c.host.t("loading")), 1)) : (h(), i("div", Qt, [y.value.length === 0 ? (h(), i("p", $t, x(c.host.t(u.value.length ? "none_match" : m.value ? "none_archived" : "none_project")), 1)) : (h(), i("table", en, [a("thead", null, [a("tr", null, [
						a("th", null, x(c.host.t("project")), 1),
						a("th", null, x(c.host.t("customer")), 1),
						a("th", null, x(c.host.t("phase")), 1),
						a("th", null, x(c.host.t("contractors")), 1)
					])]), a("tbody", null, [(h(!0), i(e, null, v(y.value, (e) => (h(), i("tr", { key: e.id }, [
						a("td", null, [s(w, { to: `${S(I)}/projects/${e.id}` }, {
							default: O(() => [o(x(e.name), 1)]),
							_: 2
						}, 1032, ["to"]), a("small", null, x(e.address), 1)]),
						a("td", { "data-label": c.host.t("customer") }, x(e.customer.name), 9, tn),
						a("td", { "data-label": c.host.t("phase") }, [s(J, {
							host: c.host,
							kind: "phases",
							value: e.phase
						}, null, 8, ["host", "value"])], 8, nn),
						a("td", { "data-label": c.host.t("contractors") }, [o(x(e.contractors.length), 1), e.expired_insurances ? (h(), i("small", an, x(c.host.t("expired_count", { count: e.expired_insurances })), 1)) : r("", !0)], 8, rn)
					]))), 128))])]))]))]),
					g.value ? (h(), n(Y, {
						key: 0,
						host: c.host,
						onClose: l[4] ||= (e) => g.value = !1,
						onSaved: l[5] ||= (e) => c.host.go(`projects/${e.id}`)
					}, null, 8, ["host"])) : r("", !0)
				]),
				_: 1
			});
		};
	}
}, Q = "building-projects", $ = "building-projects:manage-projects", sn = Object.keys(X.en.building_projects.errors);
window.InvoiceShelf.booting((e, t, n) => {
	n.addMessages(X);
	let r = (t, n) => e.config.globalProperties.$t(`building_projects.${t}`, n ?? {}), i = {
		client: n.client,
		t: r,
		error: (e) => r(`errors.${sn.includes(e) ? e : "invalid"}`),
		notify: (e, t) => n.notify(e, t),
		go: (e) => t.push(`/admin/modules/${Q}/${e}`)
	}, a = (e) => c({
		inheritAttrs: !1,
		setup: (t, { attrs: n }) => () => u(e, {
			...n,
			key: n.id,
			host: i
		})
	});
	for (let [e, t, r, i] of [
		[
			"projects",
			"projects",
			on,
			"projects"
		],
		[
			"project",
			"projects/:id(\\d+)",
			Ut,
			"project"
		],
		[
			"contractors",
			"contractors",
			dt,
			"contractors"
		],
		[
			"contractor",
			"contractors/:id(\\d+)",
			Ie,
			"contractor"
		]
	]) n.registerPage({
		id: e,
		module: Q,
		path: t,
		component: a(r),
		meta: {
			ability: $,
			title: `building_projects.${i}`
		}
	});
	n.registerEntityPanel("customer", {
		id: `${Q}.customer-projects`,
		component: c({
			props: { context: {
				type: Object,
				required: !0
			} },
			setup: (e) => () => {
				let t = e.context.record();
				return t && e.context.can($) ? u(St, {
					key: t.id,
					customerId: t.id,
					host: i
				}) : null;
			}
		})
	});
});
