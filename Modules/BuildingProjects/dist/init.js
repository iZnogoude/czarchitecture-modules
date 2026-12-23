const { Fragment: e, computed: t, createBlock: n, createCommentVNode: r, createElementBlock: i, createElementVNode: a, createSlots: o, createTextVNode: s, createVNode: c, defineComponent: l, guardReactiveProps: u, h: d, mergeProps: f, normalizeClass: p, normalizeProps: m, onBeforeUnmount: h, onMounted: g, openBlock: _, reactive: v, ref: y, renderList: b, renderSlot: x, resolveComponent: S, toDisplayString: C, unref: w, vModelCheckbox: T, vModelDynamic: E, vModelSelect: D, vModelText: O, watch: k, withCtx: A, withDirectives: j, withKeys: M, withModifiers: N } = window.__invoiceshelf_vue;
// Modules/BuildingProjects/resources/js/FormDialog.vue
var P = {
	key: 0,
	class: "bpr-dialog-error bpr-red",
	role: "alert"
}, F = { class: "bpr-dialog-body" }, I = { class: "bpr-dialog-foot" }, ee = ["disabled"], L = ["disabled"], R = {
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
		let n = e, o = t, s = y(null), c = `bpr-dialog-${Math.random().toString(36).slice(2)}`;
		function l() {
			n.busy || o("close");
		}
		return g(() => s.value.showModal()), h(() => s.value?.close()), (t, n) => (_(), i("dialog", {
			ref_key: "dialog",
			ref: s,
			class: "bpr-dialog",
			"aria-labelledby": c,
			onCancel: N(l, ["prevent"])
		}, [a("form", {
			novalidate: "",
			onSubmit: n[0] ||= N((e) => t.$emit("submit"), ["prevent"])
		}, [
			a("h2", { id: c }, C(e.title), 1),
			e.error ? (_(), i("p", P, C(e.host.error(e.error)), 1)) : r("", !0),
			a("div", F, [x(t.$slots, "default")]),
			a("div", I, [a("button", {
				type: "button",
				class: "bpr-btn",
				disabled: e.busy,
				onClick: l
			}, C(e.submitLabel ? e.host.t("cancel") : e.host.t("close")), 9, ee), e.submitLabel ? (_(), i("button", {
				key: 0,
				type: "submit",
				class: "bpr-btn bpr-primary",
				disabled: e.busy || !e.ready
			}, C(e.submitLabel), 9, L)) : r("", !0)])
		], 32)], 544));
	}
}, te = {
	key: 0,
	"aria-hidden": "true"
}, ne = ["id"], z = {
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
		return (n, o) => (_(), i("div", { class: p({ "bpr-wide": e.wide }) }, [
			a("label", { for: t }, [s(C(e.label), 1), e.required ? (_(), i("span", te, " *")) : r("", !0)]),
			x(n.$slots, "default", {
				id: t,
				describedby: e.error || e.hint ? `${t}-help` : void 0,
				invalid: e.error ? "true" : void 0
			}),
			e.error || e.hint ? (_(), i("p", {
				key: 0,
				id: `${t}-help`,
				class: p(e.error ? "bpr-error" : "bpr-quiet")
			}, C(e.error ? e.host.error(e.error) : e.hint), 11, ne)) : r("", !0)
		], 2));
	}
}, re = [
	"id",
	"aria-describedby",
	"aria-invalid"
], ie = [
	"id",
	"type",
	"inputmode",
	"required",
	"aria-describedby",
	"aria-invalid"
], B = {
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
		inputmode: {
			type: String,
			default: void 0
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
		return (t, r) => (_(), n(z, m(u({
			host: e.host,
			label: e.label,
			error: e.error,
			hint: e.hint,
			required: e.required,
			wide: e.wide
		})), {
			default: A((t) => [e.type === "textarea" ? j((_(), i("textarea", {
				key: 0,
				id: t.id,
				"onUpdate:modelValue": r[0] ||= (e) => s.value = e,
				rows: "3",
				"aria-describedby": t.describedby,
				"aria-invalid": t.invalid
			}, null, 8, re)), [[O, s.value]]) : j((_(), i("input", {
				key: 1,
				id: t.id,
				"onUpdate:modelValue": r[1] ||= (e) => s.value = e,
				type: e.type,
				inputmode: e.inputmode,
				required: e.required,
				"aria-describedby": t.describedby,
				"aria-invalid": t.invalid,
				autocomplete: "off"
			}, null, 8, ie)), [[E, s.value]])]),
			_: 1
		}, 16));
	}
}, V = "/api/v1/building-projects", ae = (e) => `/api/v1/${e}/customer/building-projects/documents`, H = "/admin/modules/building-projects", oe = [
	"design",
	"tender",
	"works",
	"handover",
	"closed"
], se = [
	"expired",
	"expiring",
	"missing",
	"valid"
];
function ce(e) {
	return String(e ?? "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}
function le(e, t) {
	let n = ce(t.filter(Boolean).join(" "));
	return ce(e).split(/\s+/).every((e) => n.includes(e));
}
function U(e, t) {
	return e ? new Intl.DateTimeFormat(t, {
		timeZone: "UTC",
		dateStyle: "short"
	}).format(/* @__PURE__ */ new Date(`${e}T00:00:00Z`)) : "";
}
function W(e, t) {
	return e ? new Intl.DateTimeFormat(t, {
		dateStyle: "short",
		timeStyle: "short"
	}).format(new Date(e)) : "";
}
function G(e) {
	let { status: t, data: n } = e?.response ?? {};
	return t === 422 && n?.errors ? {
		fields: Object.fromEntries(Object.entries(n.errors).map(([e, t]) => [e, t[0]])),
		general: "fields"
	} : t === 409 || t === 429 ? {
		fields: {},
		general: (t === 429 && !/^\w+$/.test(n?.message ?? "") ? "too_many" : n?.message) ?? "network"
	} : {
		fields: {},
		general: {
			401: "signed_out",
			403: "forbidden",
			404: "not_found",
			413: "file_too_big"
		}[t] ?? "network"
	};
}
// Modules/BuildingProjects/resources/js/useSubmit.js
function K() {
	let e = y(!1), t = y(""), n = y({});
	async function r(r) {
		e.value = !0, t.value = "", n.value = {};
		try {
			return await r(), !0;
		} catch (e) {
			return {fields: n.value, general: t.value} = G(e), !1;
		} finally {
			e.value = !1;
		}
	}
	return {
		busy: e,
		error: t,
		errors: n,
		submit: r
	};
}
// Modules/BuildingProjects/resources/js/ConfirmDialog.vue
var ue = {
	key: 0,
	class: "bpr-fields"
}, q = {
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
		withReason: Boolean,
		action: {
			type: Function,
			required: !0
		}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let o = e, s = t, l = y(""), { busy: u, error: d, errors: f, submit: p } = K();
		async function m() {
			await p(() => o.action(l.value)) && s("close");
		}
		return (t, o) => (_(), n(R, {
			host: e.host,
			title: e.title,
			"submit-label": e.submitLabel,
			busy: w(u),
			error: w(d),
			onClose: o[1] ||= (e) => t.$emit("close"),
			onSubmit: m
		}, {
			default: A(() => [a("p", null, C(e.text), 1), e.withReason ? (_(), i("div", ue, [c(B, {
				modelValue: l.value,
				"onUpdate:modelValue": o[0] ||= (e) => l.value = e,
				host: e.host,
				type: "textarea",
				label: e.host.t("change_reason"),
				hint: e.host.t("change_reason_hint"),
				error: w(f).reason,
				required: "",
				wide: ""
			}, null, 8, [
				"modelValue",
				"host",
				"label",
				"hint",
				"error"
			])])) : r("", !0)]),
			_: 1
		}, 8, [
			"host",
			"title",
			"submit-label",
			"busy",
			"error"
		]));
	}
}, de = { key: 0 }, fe = { key: 1 }, pe = {
	key: 1,
	class: "bpr-tools-inline"
}, me = ["aria-label"], he = ["aria-label"], ge = { key: 2 }, _e = {
	__name: "ContactAccess",
	props: {
		host: {
			type: Object,
			required: !0
		},
		contact: {
			type: Object,
			required: !0
		},
		frozen: Boolean
	},
	emits: ["give", "cut"],
	setup(n) {
		let o = {
			active: "green",
			invited: "amber",
			expired: "red",
			cut: "grey"
		}, s = n, c = t(() => ["invited", "expired"].includes(s.contact.access?.state)), l = (e) => W(e, s.host.t("locale"));
		return (t, s) => (_(), i(e, null, [n.contact.access ? (_(), i(e, { key: 0 }, [
			a("span", { class: p(["bpr-pill", `bpr-${o[n.contact.access.state]}`]) }, C(n.host.t(`access_states.${n.contact.access.state}`)), 3),
			n.contact.access.state === "active" && n.contact.access.last_seen_at ? (_(), i("small", de, C(n.host.t("last_seen", { date: l(n.contact.access.last_seen_at) })), 1)) : r("", !0),
			n.contact.access.state === "invited" ? (_(), i("small", fe, C(n.host.t("invited_until", { date: l(n.contact.access.until) })), 1)) : r("", !0)
		], 64)) : r("", !0), n.frozen ? r("", !0) : (_(), i("div", pe, [
			n.contact.access?.state === "active" || n.contact.access?.state === "invited" ? (_(), i("button", {
				key: 0,
				type: "button",
				class: "bpr-link",
				"aria-label": `${n.host.t("cut_access")} : ${n.contact.name}`,
				onClick: s[0] ||= (e) => t.$emit("cut")
			}, C(n.host.t("cut_access")), 9, me)) : r("", !0),
			n.contact.access?.state !== "active" && n.contact.email ? (_(), i("button", {
				key: 1,
				type: "button",
				class: "bpr-link",
				"aria-label": `${n.host.t(c.value ? "invite_again" : "give_access")} : ${n.contact.name}`,
				onClick: s[1] ||= (e) => t.$emit("give")
			}, C(n.host.t(c.value ? "invite_again" : "give_access")), 9, he)) : r("", !0),
			n.contact.email ? r("", !0) : (_(), i("small", ge, C(n.host.t("access_needs_email")), 1))
		]))], 64));
	}
}, ve = [
	"id",
	"value",
	"required",
	"aria-describedby",
	"aria-invalid"
], ye = {
	value: "",
	disabled: ""
}, be = ["value"], J = {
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
		return (r, o) => (_(), n(z, m(u({
			host: t.host,
			label: t.label,
			error: t.error,
			required: t.required,
			wide: t.wide
		})), {
			default: A((n) => [a("select", {
				id: n.id,
				value: t.modelValue ?? "",
				required: t.required,
				"aria-describedby": n.describedby,
				"aria-invalid": n.invalid,
				onChange: c
			}, [a("option", ye, C(t.host.t("choose")), 1), (_(!0), i(e, null, b(t.options, (e) => (_(), i("option", {
				key: e.id,
				value: e.id
			}, C(e.label), 9, be))), 128))], 40, ve)]),
			_: 1
		}, 16));
	}
}, xe = { class: "bpr-fields" }, Se = { class: "bpr-fields" }, Ce = ["onClick"], we = { class: "bpr-fields" }, Te = {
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
		let s = r, l = o, u = 0, d = () => ({
			key: u++,
			name: "",
			role: "",
			email: "",
			phone: ""
		}), f = (e) => !!e.access && e.email?.trim().toLowerCase() !== p.contacts.find((t) => t.id === e.id)?.email?.toLowerCase(), p = s.contractor, m = v({
			name: p?.name ?? "",
			type_id: p?.type.id ?? null,
			trade_id: p?.trade.id ?? null,
			registration_number: p?.registration_number ?? "",
			address: p?.address ?? "",
			insurer: p?.insurer ?? "",
			insurance_policy: p?.insurance_policy ?? "",
			insurance_until: p?.insurance_until ?? "",
			note: p?.note ?? "",
			contacts: p ? p.contacts.map((e) => ({
				key: u++,
				...e
			})) : [d()]
		});
		s.withNewContact && m.contacts.push(d());
		let h = y(null), x = t(() => h.value?.registration === "siret"), S = y(!1), w = y(""), T = y({});
		g(async () => {
			try {
				h.value = (await s.host.client.get(`${V}/options`)).data;
			} catch (e) {
				w.value = G(e).general;
			}
		});
		function E() {
			m.contacts.push(d());
		}
		async function D() {
			let e = m.contacts.filter((e) => e.id || [
				e.name,
				e.role,
				e.email,
				e.phone
			].some((e) => e?.trim()));
			S.value = !0, w.value = "", T.value = {};
			let t = {
				...m,
				contacts: e.map(({ key: e, access: t, ...n }) => n)
			};
			try {
				let { data: e } = p ? await s.host.client.put(`${V}/contractors/${p.id}`, t) : await s.host.client.post(`${V}/contractors`, t);
				s.host.notify("success", s.host.t("saved")), l("saved", e.contractor);
			} catch (t) {
				let { fields: n, general: r } = G(t);
				T.value = Object.fromEntries(Object.entries(n).map(([t, n]) => [t.replace(/^contacts\.(\d+)/, (t, n) => `contacts.${m.contacts.indexOf(e[n])}`), n])), w.value = r;
			} finally {
				S.value = !1;
			}
		}
		return (t, o) => (_(), n(R, {
			host: r.host,
			title: r.host.t(r.contractor ? "edit_contractor" : "new_contractor"),
			"submit-label": r.host.t("save"),
			busy: S.value,
			ready: h.value !== null,
			error: w.value,
			onClose: o[9] ||= (e) => t.$emit("close"),
			onSubmit: D
		}, {
			default: A(() => [
				a("div", xe, [
					c(B, {
						modelValue: m.name,
						"onUpdate:modelValue": o[0] ||= (e) => m.name = e,
						host: r.host,
						label: r.host.t("name"),
						error: T.value.name,
						required: "",
						wide: ""
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"error"
					]),
					c(J, {
						modelValue: m.type_id,
						"onUpdate:modelValue": o[1] ||= (e) => m.type_id = e,
						host: r.host,
						label: r.host.t("type"),
						options: h.value?.types ?? [],
						error: T.value.type_id,
						required: ""
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"options",
						"error"
					]),
					c(J, {
						modelValue: m.trade_id,
						"onUpdate:modelValue": o[2] ||= (e) => m.trade_id = e,
						host: r.host,
						label: r.host.t("trade"),
						options: h.value?.trades ?? [],
						error: T.value.trade_id,
						required: ""
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"options",
						"error"
					]),
					c(B, {
						modelValue: m.registration_number,
						"onUpdate:modelValue": o[3] ||= (e) => m.registration_number = e,
						host: r.host,
						label: r.host.t(x.value ? "siret" : "registration"),
						hint: x.value ? r.host.t("siret_hint") : "",
						error: T.value.registration_number
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"hint",
						"error"
					]),
					c(B, {
						modelValue: m.address,
						"onUpdate:modelValue": o[4] ||= (e) => m.address = e,
						host: r.host,
						label: r.host.t("address"),
						error: T.value.address
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"error"
					])
				]),
				a("h3", null, C(r.host.t("contacts")), 1),
				(_(!0), i(e, null, b(m.contacts, (e, t) => (_(), i("fieldset", {
					key: e.key,
					class: "bpr-contact"
				}, [
					a("legend", null, C(t === 0 ? r.host.t("main_contact") : `${r.host.t("contact")} ${t + 1}`), 1),
					a("div", Se, [
						c(B, {
							modelValue: e.name,
							"onUpdate:modelValue": (t) => e.name = t,
							host: r.host,
							label: r.host.t("name"),
							error: T.value[`contacts.${t}.name`],
							required: ""
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"host",
							"label",
							"error"
						]),
						c(B, {
							modelValue: e.role,
							"onUpdate:modelValue": (t) => e.role = t,
							host: r.host,
							label: r.host.t("role"),
							error: T.value[`contacts.${t}.role`]
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"host",
							"label",
							"error"
						]),
						c(B, {
							modelValue: e.email,
							"onUpdate:modelValue": (t) => e.email = t,
							type: "email",
							host: r.host,
							label: r.host.t("email"),
							hint: f(e) ? r.host.t("access_lost") : "",
							error: T.value[`contacts.${t}.email`]
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"host",
							"label",
							"hint",
							"error"
						]),
						c(B, {
							modelValue: e.phone,
							"onUpdate:modelValue": (t) => e.phone = t,
							type: "tel",
							host: r.host,
							label: r.host.t("phone"),
							error: T.value[`contacts.${t}.phone`]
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
						onClick: (e) => m.contacts.splice(t, 1)
					}, C(r.host.t("remove_contact")), 9, Ce)
				]))), 128)),
				a("button", {
					type: "button",
					class: "bpr-btn",
					onClick: E
				}, C(r.host.t("add_contact")), 1),
				a("h3", null, C(r.host.t("insurance")), 1),
				a("div", we, [
					c(B, {
						modelValue: m.insurer,
						"onUpdate:modelValue": o[5] ||= (e) => m.insurer = e,
						host: r.host,
						label: r.host.t("insurer"),
						error: T.value.insurer
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"error"
					]),
					c(B, {
						modelValue: m.insurance_policy,
						"onUpdate:modelValue": o[6] ||= (e) => m.insurance_policy = e,
						host: r.host,
						label: r.host.t("policy"),
						error: T.value.insurance_policy
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"error"
					]),
					c(B, {
						modelValue: m.insurance_until,
						"onUpdate:modelValue": o[7] ||= (e) => m.insurance_until = e,
						type: "date",
						host: r.host,
						label: r.host.t("until"),
						error: T.value.insurance_until
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"error"
					]),
					c(B, {
						modelValue: m.note,
						"onUpdate:modelValue": o[8] ||= (e) => m.note = e,
						type: "textarea",
						host: r.host,
						label: r.host.t("note"),
						hint: r.host.t("note_hint"),
						error: T.value.note,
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
}, Y = {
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
		return (n, r) => (_(), i("span", { class: p(["bpr-pill", `bpr-${t[e.kind][e.value]}`]) }, C(e.host.t(`${e.kind}.${e.value}`)), 3));
	}
}, Ee = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, De = {
	key: 1,
	class: "bpr-quiet"
}, Oe = { class: "bpr-pills" }, ke = { class: "bpr-quiet" }, Ae = {
	key: 0,
	class: "bpr-pill bpr-grey"
}, je = { class: "bpr" }, Me = { class: "bpr-two" }, Ne = { class: "bpr-card" }, Pe = { class: "bpr-card-head" }, Fe = {
	key: 0,
	class: "bpr-empty"
}, Ie = { key: 1 }, Le = ["href"], Re = ["href"], ze = ["data-label"], Be = {
	key: 2,
	class: "bpr-empty"
}, Ve = { class: "bpr-card" }, He = { class: "bpr-card-head" }, Ue = {
	key: 0,
	class: "bpr-empty"
}, We = { key: 1 }, Ge = ["data-label"], Ke = ["data-label"], qe = { class: "bpr-card bpr-pad" }, Je = { class: "bpr-card bpr-pad" }, Ye = { class: "bpr-note" }, Xe = {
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
	setup(o) {
		let l = o, u = y(null), d = y(!1), f = y(""), m = y(""), h = y(!1), v = y(""), x = y(null), T = `${V}/contractors/${l.id}`, E = t(() => U(u.value.insurance_until, l.host.t("locale"))), D = t(() => ({
			expired: "insurance_expired",
			expiring: "insurance_expiring"
		})[u.value.insurance_status]);
		g(async () => {
			try {
				let [e, t] = await Promise.all([l.host.client.get(T), l.host.client.get(`${V}/options`)]);
				d.value = t.data.registration === "siret", u.value = e.data.contractor;
			} catch (e) {
				f.value = G(e).general;
			}
		});
		async function O() {
			await l.host.client.post(`${T}/archive`), l.host.notify("success", l.host.t("done_archived")), l.host.go("contractors");
		}
		let k = () => `${T}/contacts/${x.value.id}/access`;
		async function j() {
			u.value = (await l.host.client.post(k())).data.contractor, l.host.notify("success", l.host.t("invitation_sent"));
		}
		async function M() {
			u.value = (await l.host.client.delete(k())).data.contractor, l.host.notify("success", l.host.t("access_cut"));
		}
		async function N() {
			try {
				await l.host.client.post(`${T}/restore`), u.value.archived = !1, l.host.notify("success", l.host.t("done_restored"));
			} catch (e) {
				l.host.notify("error", l.host.error(G(e).general));
			}
		}
		return (t, l) => {
			let g = S("router-link"), y = S("BasePageHeader"), T = S("BasePage");
			return _(), n(T, null, {
				default: A(() => [c(g, {
					class: "bpr-back",
					to: `${w(H)}/contractors`
				}, {
					default: A(() => [s("← " + C(o.host.t("back_contractors")), 1)]),
					_: 1
				}, 8, ["to"]), f.value ? (_(), i("p", Ee, C(o.host.error(f.value)), 1)) : u.value ? (_(), i(e, { key: 2 }, [
					c(y, { title: u.value.name }, {
						actions: A(() => [u.value.archived ? (_(), i("button", {
							key: 0,
							type: "button",
							class: "bpr-btn",
							onClick: N
						}, C(o.host.t("restore")), 1)) : (_(), i(e, { key: 1 }, [a("button", {
							type: "button",
							class: "bpr-btn",
							onClick: l[0] ||= (e) => h.value = !0
						}, C(o.host.t("archive")), 1), a("button", {
							type: "button",
							class: "bpr-btn bpr-primary",
							onClick: l[1] ||= (e) => m.value = "all"
						}, C(o.host.t("edit")), 1)], 64))]),
						default: A(() => [a("div", Oe, [a("span", ke, C(u.value.type.label) + " · " + C(u.value.trade.label), 1), u.value.archived ? (_(), i("span", Ae, C(o.host.t("archived")), 1)) : r("", !0)])]),
						_: 1
					}, 8, ["title"]),
					a("div", je, [D.value ? (_(), i("p", {
						key: 0,
						class: p(["bpr-notice", u.value.insurance_status === "expired" ? "bpr-red" : "bpr-amber"])
					}, C(o.host.t(D.value, { date: E.value })), 3)) : r("", !0), a("div", Me, [a("div", null, [a("section", Ne, [
						a("div", Pe, [a("h2", null, C(o.host.t("contacts")), 1), u.value.archived ? r("", !0) : (_(), i("button", {
							key: 0,
							type: "button",
							class: "bpr-btn",
							onClick: l[2] ||= (e) => m.value = "contact"
						}, C(o.host.t("add_contact")), 1))]),
						u.value.contacts.length === 0 ? (_(), i("p", Fe, C(o.host.t("to_fill")), 1)) : (_(), i("table", Ie, [a("thead", null, [a("tr", null, [
							a("th", null, C(o.host.t("name")), 1),
							a("th", null, C(o.host.t("email")), 1),
							a("th", null, C(o.host.t("phone")), 1),
							a("th", null, C(o.host.t("access_title")), 1)
						])]), a("tbody", null, [(_(!0), i(e, null, b(u.value.contacts, (e, t) => (_(), i("tr", { key: e.id }, [
							a("td", null, [a("strong", null, C(e.name), 1), a("small", null, C([e.role, t === 0 && o.host.t("main_contact")].filter(Boolean).join(" · ")), 1)]),
							a("td", null, [e.email ? (_(), i("a", {
								key: 0,
								href: `mailto:${e.email}`
							}, C(e.email), 9, Le)) : r("", !0)]),
							a("td", null, [e.phone ? (_(), i("a", {
								key: 0,
								href: `tel:${e.phone.replace(/\s/g, "")}`
							}, C(e.phone), 9, Re)) : r("", !0)]),
							a("td", { "data-label": o.host.t("access_title") }, [c(_e, {
								host: o.host,
								contact: e,
								frozen: u.value.archived,
								onGive: (t) => {
									x.value = e, v.value = "give";
								},
								onCut: (t) => {
									x.value = e, v.value = "cut";
								}
							}, null, 8, [
								"host",
								"contact",
								"frozen",
								"onGive",
								"onCut"
							])], 8, ze)
						]))), 128))])])),
						u.value.contacts.length ? (_(), i("p", Be, C(o.host.t("access_help")), 1)) : r("", !0)
					]), a("section", Ve, [a("div", He, [a("h2", null, C(o.host.t("projects")), 1)]), u.value.lots.length === 0 ? (_(), i("p", Ue, C(o.host.t("none_project")), 1)) : (_(), i("table", We, [a("thead", null, [a("tr", null, [
						a("th", null, C(o.host.t("project")), 1),
						a("th", null, C(o.host.t("lot")), 1),
						a("th", null, C(o.host.t("phase")), 1)
					])]), a("tbody", null, [(_(!0), i(e, null, b(u.value.lots, (e) => (_(), i("tr", { key: e.id }, [
						a("td", null, [c(g, { to: `${w(H)}/projects/${e.project.id}` }, {
							default: A(() => [s(C(e.project.name), 1)]),
							_: 2
						}, 1032, ["to"]), a("small", null, C(e.project.customer_name), 1)]),
						a("td", { "data-label": o.host.t("lot") }, C(e.label), 9, Ge),
						a("td", { "data-label": o.host.t("phase") }, [c(Y, {
							host: o.host,
							kind: "phases",
							value: e.project.phase
						}, null, 8, ["host", "value"])], 8, Ke)
					]))), 128))])]))])]), a("div", null, [a("section", qe, [
						a("h2", null, C(o.host.t("insurance")), 1),
						a("p", null, [c(Y, {
							host: o.host,
							kind: "insurance_states",
							value: u.value.insurance_status
						}, null, 8, ["host", "value"])]),
						a("dl", null, [
							a("dt", null, C(o.host.t("insurer")), 1),
							a("dd", null, C(u.value.insurer || o.host.t("to_fill")), 1),
							a("dt", null, C(o.host.t("policy")), 1),
							a("dd", null, C(u.value.insurance_policy || o.host.t("to_fill")), 1),
							a("dt", null, C(o.host.t("until")), 1),
							a("dd", null, C(E.value || o.host.t("to_fill")), 1)
						])
					]), a("section", Je, [
						a("h2", null, C(o.host.t("details")), 1),
						a("dl", null, [
							a("dt", null, C(o.host.t(d.value ? "siret" : "registration")), 1),
							a("dd", null, C(u.value.registration_number || o.host.t("to_fill")), 1),
							a("dt", null, C(o.host.t("address")), 1),
							a("dd", null, C(u.value.address || o.host.t("to_fill")), 1)
						]),
						u.value.note ? (_(), i(e, { key: 0 }, [a("h3", null, C(o.host.t("note")), 1), a("p", Ye, C(u.value.note), 1)], 64)) : r("", !0)
					])])])]),
					m.value ? (_(), n(Te, {
						key: 0,
						host: o.host,
						contractor: u.value,
						"with-new-contact": m.value === "contact",
						onClose: l[3] ||= (e) => m.value = "",
						onSaved: l[4] ||= (e) => {
							u.value = e, m.value = "";
						}
					}, null, 8, [
						"host",
						"contractor",
						"with-new-contact"
					])) : r("", !0),
					v.value === "give" ? (_(), n(q, {
						key: 1,
						host: o.host,
						title: o.host.t("give_access"),
						text: o.host.t("give_access_text", {
							name: x.value.name,
							email: x.value.email,
							contractor: u.value.name
						}),
						"submit-label": o.host.t("send_invitation"),
						action: j,
						onClose: l[5] ||= (e) => v.value = ""
					}, null, 8, [
						"host",
						"title",
						"text",
						"submit-label"
					])) : r("", !0),
					v.value === "cut" ? (_(), n(q, {
						key: 2,
						host: o.host,
						title: o.host.t("cut_access"),
						text: o.host.t("cut_access_text", { name: x.value.name }),
						"submit-label": o.host.t("cut_access"),
						action: M,
						onClose: l[6] ||= (e) => v.value = ""
					}, null, 8, [
						"host",
						"title",
						"text",
						"submit-label"
					])) : r("", !0),
					h.value ? (_(), n(q, {
						key: 3,
						host: o.host,
						title: o.host.t("archive"),
						text: o.host.t("confirm_archive_contractor", { name: u.value.name }),
						"submit-label": o.host.t("archive"),
						action: O,
						onClose: l[7] ||= (e) => h.value = !1
					}, null, 8, [
						"host",
						"title",
						"text",
						"submit-label"
					])) : r("", !0)
				], 64)) : (_(), i("p", De, C(o.host.t("loading")), 1))]),
				_: 1
			});
		};
	}
}, Ze = { class: "bpr-quiet" }, Qe = { class: "bpr-entries" }, $e = [
	"value",
	"aria-label",
	"disabled",
	"onChange"
], et = [
	"aria-label",
	"disabled",
	"onClick"
], tt = { class: "bpr-add" }, nt = [
	"onUpdate:modelValue",
	"placeholder",
	"aria-label",
	"onKeydown"
], rt = ["disabled", "onClick"], it = {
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
		}], o = t, s = y({
			types: [],
			trades: []
		}), c = v({
			type: "",
			trade: ""
		}), l = y(!1), u = y("");
		async function d(e) {
			l.value = !0, u.value = "";
			let t = !1;
			try {
				await e?.(), t = !0, s.value = (await o.host.client.get(`${V}/options`)).data;
			} catch (e) {
				let { fields: t, general: n } = G(e);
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
		return g(() => d()), (o, m) => (_(), n(R, {
			host: t.host,
			title: t.host.t("lists"),
			busy: l.value,
			error: u.value,
			onClose: m[1] ||= (e) => o.$emit("close"),
			onSubmit: () => {}
		}, {
			default: A(() => [a("p", Ze, C(t.host.t("lists_hint")), 1), (_(), i(e, null, b(r, (n) => a("section", { key: n.kind }, [
				a("h3", null, C(t.host.t(n.name)), 1),
				a("ul", Qe, [(_(!0), i(e, null, b(s.value[n.name], (e) => (_(), i("li", { key: e.id }, [a("input", {
					value: e.label,
					maxlength: "80",
					"aria-label": t.host.t("rename", { label: e.label }),
					disabled: l.value,
					onChange: (t) => p(e, t.target),
					onKeydown: m[0] ||= M(N((e) => e.target.blur(), ["prevent"]), ["enter"])
				}, null, 40, $e), a("button", {
					type: "button",
					class: "bpr-link",
					"aria-label": t.host.t("delete", { label: e.label }),
					disabled: l.value,
					onClick: (n) => d(() => t.host.client.delete(`${w(V)}/options/${e.id}`))
				}, C(t.host.t("remove")), 9, et)]))), 128))]),
				a("div", tt, [j(a("input", {
					"onUpdate:modelValue": (e) => c[n.kind] = e,
					maxlength: "80",
					placeholder: t.host.t("new_entry"),
					"aria-label": `${t.host.t(n.name)} : ${t.host.t("new_entry")}`,
					onKeydown: M(N((e) => f(n.kind), ["prevent"]), ["enter"])
				}, null, 40, nt), [[O, c[n.kind]]]), a("button", {
					type: "button",
					class: "bpr-btn",
					disabled: l.value || !c[n.kind].trim(),
					onClick: (e) => f(n.kind)
				}, C(t.host.t("add")), 9, rt)])
			])), 64))]),
			_: 1
		}, 8, [
			"host",
			"title",
			"busy",
			"error"
		]));
	}
}, at = { class: "bpr" }, ot = { class: "bpr-tools" }, st = ["placeholder", "aria-label"], ct = ["aria-label"], lt = { value: "" }, ut = ["value"], dt = ["aria-label"], ft = { value: "" }, pt = ["value"], mt = { class: "bpr-check" }, ht = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, gt = {
	key: 1,
	class: "bpr-quiet"
}, _t = {
	key: 2,
	class: "bpr-card"
}, vt = {
	key: 0,
	class: "bpr-empty"
}, yt = { key: 1 }, bt = ["data-label"], xt = ["data-label"], St = ["data-label"], Ct = { key: 0 }, wt = ["data-label"], Tt = {
	__name: "ContractorsPage",
	props: { host: {
		type: Object,
		required: !0
	} },
	setup(o) {
		let l = o, u = y(null), d = y(""), f = y(""), p = y(""), m = y(""), h = y(!1), g = y(!1), v = y(!1), x = t(() => [...new Map((u.value ?? []).map((e) => [e.trade.id, e.trade.label]))].sort((e, t) => e[1].localeCompare(t[1]))), E = t(() => u.value.filter((e) => (!p.value || e.trade.id === p.value) && (!m.value || e.insurance_status === m.value) && le(f.value, [
			e.name,
			e.type.label,
			e.trade.label,
			...e.contacts.flatMap((e) => [e.name, e.email])
		])));
		async function M() {
			let e = h.value;
			d.value = "";
			try {
				let { data: t } = await l.host.client.get(`${V}/contractors`, { params: e ? { archived: 1 } : {} });
				e === h.value && (u.value = t.contractors);
			} catch (e) {
				d.value = G(e).general;
			}
		}
		function N() {
			v.value = !1, M();
		}
		return k(h, () => {
			u.value = null, p.value = "", M();
		}, { immediate: !0 }), (t, l) => {
			let y = S("BasePageHeader"), k = S("router-link"), M = S("BasePage");
			return _(), n(M, null, {
				default: A(() => [
					c(y, {
						title: o.host.t("contractors"),
						help: o.host.t("contractors_help")
					}, {
						actions: A(() => [a("button", {
							type: "button",
							class: "bpr-btn",
							onClick: l[0] ||= (e) => v.value = !0
						}, C(o.host.t("lists")), 1), a("button", {
							type: "button",
							class: "bpr-btn bpr-primary",
							onClick: l[1] ||= (e) => g.value = !0
						}, C(o.host.t("new_contractor")), 1)]),
						_: 1
					}, 8, ["title", "help"]),
					a("div", at, [a("div", ot, [
						j(a("input", {
							"onUpdate:modelValue": l[2] ||= (e) => f.value = e,
							type: "search",
							placeholder: o.host.t("search"),
							"aria-label": o.host.t("search")
						}, null, 8, st), [[O, f.value]]),
						j(a("select", {
							"onUpdate:modelValue": l[3] ||= (e) => p.value = e,
							"aria-label": o.host.t("trade")
						}, [a("option", lt, C(o.host.t("all_trades")), 1), (_(!0), i(e, null, b(x.value, ([e, t]) => (_(), i("option", {
							key: e,
							value: e
						}, C(t), 9, ut))), 128))], 8, ct), [[D, p.value]]),
						j(a("select", {
							"onUpdate:modelValue": l[4] ||= (e) => m.value = e,
							"aria-label": o.host.t("insurance")
						}, [a("option", ft, C(o.host.t("all_insurances")), 1), (_(!0), i(e, null, b(w(se), (e) => (_(), i("option", {
							key: e,
							value: e
						}, C(o.host.t(`insurance_states.${e}`)), 9, pt))), 128))], 8, dt), [[D, m.value]]),
						a("label", mt, [j(a("input", {
							"onUpdate:modelValue": l[5] ||= (e) => h.value = e,
							type: "checkbox"
						}, null, 512), [[T, h.value]]), s(" " + C(o.host.t("show_archived")), 1)])
					]), d.value ? (_(), i("p", ht, C(o.host.error(d.value)), 1)) : u.value === null ? (_(), i("p", gt, C(o.host.t("loading")), 1)) : (_(), i("div", _t, [E.value.length === 0 ? (_(), i("p", vt, C(o.host.t(u.value.length ? "none_match" : h.value ? "none_archived" : "none_contractor")), 1)) : (_(), i("table", yt, [a("thead", null, [a("tr", null, [
						a("th", null, C(o.host.t("contractor")), 1),
						a("th", null, C(o.host.t("trade")), 1),
						a("th", null, C(o.host.t("contact")), 1),
						a("th", null, C(o.host.t("insurance")), 1),
						a("th", null, C(o.host.t("projects")), 1)
					])]), a("tbody", null, [(_(!0), i(e, null, b(E.value, (e) => (_(), i("tr", { key: e.id }, [
						a("td", null, [c(k, { to: `${w(H)}/contractors/${e.id}` }, {
							default: A(() => [s(C(e.name), 1)]),
							_: 2
						}, 1032, ["to"]), a("small", null, C(e.type.label), 1)]),
						a("td", { "data-label": o.host.t("trade") }, C(e.trade.label), 9, bt),
						a("td", { "data-label": o.host.t("contact") }, [s(C(e.contacts[0]?.name), 1), a("small", null, C(e.contacts[0]?.phone), 1)], 8, xt),
						a("td", { "data-label": o.host.t("insurance") }, [c(Y, {
							host: o.host,
							kind: "insurance_states",
							value: e.insurance_status
						}, null, 8, ["host", "value"]), e.insurance_until ? (_(), i("small", Ct, C(o.host.t("until_short", { date: w(U)(e.insurance_until, o.host.t("locale")) })), 1)) : r("", !0)], 8, St),
						a("td", { "data-label": o.host.t("projects") }, C(e.projects_count), 9, wt)
					]))), 128))])]))]))]),
					g.value ? (_(), n(Te, {
						key: 0,
						host: o.host,
						onClose: l[6] ||= (e) => g.value = !1,
						onSaved: l[7] ||= (e) => o.host.go(`contractors/${e.id}`)
					}, null, 8, ["host"])) : r("", !0),
					v.value ? (_(), n(it, {
						key: 1,
						host: o.host,
						onClose: N
					}, null, 8, ["host"])) : r("", !0)
				]),
				_: 1
			});
		};
	}
}, Et = {
	key: 0,
	class: "bpr-notice bpr-amber"
}, Dt = { class: "bpr-fields" }, Ot = {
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
		let s = e, l = o, u = v({
			name: s.project?.name ?? "",
			customer_id: s.project?.customer.id ?? s.customerId,
			phase: s.project?.phase ?? "design",
			address: s.project?.address ?? "",
			starts_on: s.project?.starts_on ?? ""
		}), d = y(null), f = y(!1), p = y(""), m = y({}), h = oe.map((e) => ({
			id: e,
			label: s.host.t(`phases.${e}`)
		})), b = t(() => {
			let e = (d.value ?? []).map((e) => ({
				id: e.id,
				label: e.name
			})), t = s.project?.customer;
			return t && !e.some((e) => e.id === t.id) && e.unshift({
				id: t.id,
				label: t.name
			}), e;
		});
		g(async () => {
			try {
				d.value = (await s.host.client.get(`${V}/customers`)).data.customers;
			} catch (e) {
				p.value = G(e).general;
			}
		});
		async function x() {
			f.value = !0, p.value = "", m.value = {};
			try {
				let { data: e } = s.project ? await s.host.client.put(`${V}/projects/${s.project.id}`, u) : await s.host.client.post(`${V}/projects`, u);
				s.host.notify("success", s.host.t("saved")), l("saved", e.project);
			} catch (e) {
				({fields: m.value, general: p.value} = G(e));
			} finally {
				f.value = !1;
			}
		}
		return (t, o) => (_(), n(R, {
			host: e.host,
			title: e.host.t(e.project ? "edit_project" : "new_project"),
			"submit-label": e.host.t("save"),
			busy: f.value,
			ready: d.value !== null,
			error: p.value,
			onClose: o[5] ||= (e) => t.$emit("close"),
			onSubmit: x
		}, {
			default: A(() => [d.value !== null && b.value.length === 0 ? (_(), i("p", Et, C(e.host.t("no_customer")), 1)) : r("", !0), a("div", Dt, [
				c(B, {
					modelValue: u.name,
					"onUpdate:modelValue": o[0] ||= (e) => u.name = e,
					host: e.host,
					label: e.host.t("project_name"),
					error: m.value.name,
					required: "",
					wide: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"error"
				]),
				c(J, {
					modelValue: u.customer_id,
					"onUpdate:modelValue": o[1] ||= (e) => u.customer_id = e,
					host: e.host,
					label: e.host.t("customer"),
					options: b.value,
					error: m.value.customer_id,
					required: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"options",
					"error"
				]),
				c(J, {
					modelValue: u.phase,
					"onUpdate:modelValue": o[2] ||= (e) => u.phase = e,
					host: e.host,
					label: e.host.t("phase"),
					options: w(h),
					error: m.value.phase,
					required: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"options",
					"error"
				]),
				c(B, {
					modelValue: u.address,
					"onUpdate:modelValue": o[3] ||= (e) => u.address = e,
					host: e.host,
					label: e.host.t("site_address"),
					error: m.value.address,
					wide: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"error"
				]),
				c(B, {
					modelValue: u.starts_on,
					"onUpdate:modelValue": o[4] ||= (e) => u.starts_on = e,
					type: "date",
					host: e.host,
					label: e.host.t("starts_on"),
					error: m.value.starts_on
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
}, kt = { class: "bpr bpr-card" }, At = { class: "bpr-card-head" }, jt = {
	key: 0,
	class: "bpr-empty bpr-error",
	role: "alert"
}, Mt = {
	key: 1,
	class: "bpr-empty"
}, Nt = {
	key: 2,
	class: "bpr-empty"
}, Pt = { key: 3 }, Ft = ["data-label"], It = ["data-label"], Lt = {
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
		let o = t, l = y(null), u = y(""), d = y(!1);
		return g(async () => {
			try {
				l.value = (await o.host.client.get(`${V}/projects`, { params: { customer_id: o.customerId } })).data.projects;
			} catch (e) {
				u.value = G(e).general;
			}
		}), (o, f) => {
			let p = S("router-link");
			return _(), i("section", kt, [
				a("div", At, [a("h2", null, C(t.host.t("projects")), 1), a("button", {
					type: "button",
					class: "bpr-btn",
					onClick: f[0] ||= (e) => d.value = !0
				}, C(t.host.t("new_project")), 1)]),
				u.value ? (_(), i("p", jt, C(t.host.error(u.value)), 1)) : l.value === null ? (_(), i("p", Mt, C(t.host.t("loading")), 1)) : l.value.length === 0 ? (_(), i("p", Nt, C(t.host.t("none_project")), 1)) : (_(), i("table", Pt, [a("thead", null, [a("tr", null, [
					a("th", null, C(t.host.t("project")), 1),
					a("th", null, C(t.host.t("phase")), 1),
					a("th", null, C(t.host.t("contractors")), 1)
				])]), a("tbody", null, [(_(!0), i(e, null, b(l.value, (e) => (_(), i("tr", { key: e.id }, [
					a("td", null, [c(p, { to: `${w(H)}/projects/${e.id}` }, {
						default: A(() => [s(C(e.name), 1)]),
						_: 2
					}, 1032, ["to"])]),
					a("td", { "data-label": t.host.t("phase") }, [c(Y, {
						host: t.host,
						kind: "phases",
						value: e.phase
					}, null, 8, ["host", "value"])], 8, Ft),
					a("td", { "data-label": t.host.t("contractors") }, C(e.contractors.join(", ") || "0"), 9, It)
				]))), 128))])])),
				d.value ? (_(), n(Ot, {
					key: 4,
					host: t.host,
					"customer-id": t.customerId,
					onClose: f[1] ||= (e) => d.value = !1,
					onSaved: f[2] ||= (e) => t.host.go(`projects/${e.id}`)
				}, null, 8, ["host", "customer-id"])) : r("", !0)
			]);
		};
	}
}, Rt = [
	"office",
	"customer",
	"contractor"
], zt = [
	"deposit",
	"decision",
	"task",
	"handover"
], Bt = [
	"email",
	"letter",
	"phone",
	"in_person"
], Vt = {
	refused: "red",
	done: "green",
	dropped: "grey",
	filed: "grey"
};
function X(e, t, n) {
	return e.actor === "type" ? e.actor_label ?? "" : e.actor === "customer" && n ? n.project.customer : e.actor === "contractor" && n?.contractor ? n.contractor.name : t(`actors.${e.actor}`);
}
function Z(e) {
	let t = e.state === "refused" ? "refused" : e.action === "task" ? "done" : "accepted";
	return {
		key: t,
		tone: t === "refused" ? "red" : "green",
		text: `portal.${t}`
	};
}
function Ht(e, t) {
	return e.state !== "running" || !e.step ? {
		tone: Vt[e.state] ?? "grey",
		text: t(`document_states.${e.state}`)
	} : e.step.untold ? {
		tone: "amber",
		text: t("customer_untold", { name: X(e.step, t, e) })
	} : e.step.actor === "office" ? {
		tone: "amber",
		text: t("your_turn", { step: e.step.label })
	} : {
		tone: "blue",
		text: t("waiting_for", { name: X(e.step, t, e) })
	};
}
function Ut(e, t, n) {
	let r = e.data, i = [t(`events.${e.kind}`, {
		step: r.step,
		version: r.version,
		file: r.file,
		before: r.before?.label,
		email: r.email
	})];
	return r.channel === "portal" ? i.push(t("answered_in_portal")) : r.channel && i.push(t("answer_received", {
		name: X(r, t, n),
		channel: t(`channels.${r.channel}`).toLowerCase()
	})), r.comment && i.push(t("comment_was", { text: r.comment })), r.reason && i.push(t("reason_was", { text: r.reason })), i.join(" ");
}
function Wt(e) {
	let t = [];
	return e.forEach((e, n) => {
		t.at(-1)?.round !== e.round && t.push({
			round: e.round,
			steps: []
		}), t.at(-1).steps.push({
			...e,
			number: n + 1
		});
	}), t;
}
function Gt(e) {
	return String(e ?? "").replace(/[\s\u00A0\u202F]/g, "").replace(",", ".");
}
function Q(e, t, n) {
	return e == null ? "" : new Intl.NumberFormat(n, t ? {
		style: "currency",
		currency: t
	} : { minimumFractionDigits: 2 }).format(e / 100);
}
function Kt(e) {
	let t = new FormData();
	for (let [n, r] of Object.entries(e)) r != null && r !== "" && t.append(n, r);
	return t;
}
// Modules/BuildingProjects/resources/js/FileField.vue
var qt = [
	"id",
	"accept",
	"required",
	"aria-describedby",
	"aria-invalid"
], Jt = {
	__name: "FileField",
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
			type: Object,
			default: null
		},
		error: {
			type: String,
			default: ""
		},
		hint: {
			type: String,
			default: ""
		},
		accept: {
			type: String,
			default: ".pdf,.jpg,.jpeg,.png,.webp,.heic,.doc,.docx,.xls,.xlsx,.odt,.ods,.dwg,.dxf"
		},
		required: Boolean
	},
	emits: ["update:modelValue"],
	setup(e) {
		return (t, r) => (_(), n(z, f({
			host: e.host,
			label: e.label,
			error: e.error,
			required: e.required
		}, {
			hint: e.hint || e.host.t("file_hint"),
			wide: ""
		}), {
			default: A((n) => [a("input", {
				id: n.id,
				type: "file",
				accept: e.accept,
				required: e.required,
				"aria-describedby": n.describedby,
				"aria-invalid": n.invalid,
				onChange: r[0] ||= (e) => t.$emit("update:modelValue", e.target.files[0] ?? null)
			}, null, 40, qt)]),
			_: 1
		}, 16, ["hint"]));
	}
}, Yt = { key: 0 }, Xt = { key: 1 }, Zt = { class: "bpr-fields" }, Qt = {
	__name: "AnswerDialog",
	props: {
		host: {
			type: Object,
			required: !0
		},
		document: {
			type: Object,
			required: !0
		},
		step: {
			type: Object,
			required: !0
		},
		refusing: Boolean
	},
	emits: ["close", "saved"],
	setup(e, { emit: o }) {
		let s = e, l = o, u = s.step.actor === "office", d = v({
			channel: null,
			comment: "",
			file: null
		}), { busy: f, error: p, errors: m, submit: h } = K(), g = t(() => u ? `${s.host.t(s.refusing ? "refuse" : "accept")} : ${s.step.label}` : s.host.t(s.refusing ? "refusal_of" : "approval_of", { name: X(s.step, s.host.t, s.document) }));
		async function y() {
			let e;
			await h(async () => {
				e = (await s.host.client.post(`/api/v1/building-projects/documents/${s.document.id}/steps/${s.step.id}/${s.refusing ? "refuse" : "accept"}`, Kt(d))).data.document;
			}) && l("saved", e);
		}
		return (t, o) => (_(), n(R, {
			host: e.host,
			title: g.value,
			"submit-label": e.host.t(e.refusing ? "save_refusal" : u ? "accept" : "save_approval"),
			busy: w(f),
			error: w(p),
			onClose: o[3] ||= (e) => t.$emit("close"),
			onSubmit: y
		}, {
			default: A(() => [u && !e.refusing ? (_(), i("p", Yt, C(e.host.t("accepting", {
				version: e.document.version,
				name: e.document.name
			})), 1)) : u ? r("", !0) : (_(), i("p", Xt, C(e.host.t("answer_for_other")), 1)), a("div", Zt, [
				u ? r("", !0) : (_(), n(J, {
					key: 0,
					modelValue: d.channel,
					"onUpdate:modelValue": o[0] ||= (e) => d.channel = e,
					host: e.host,
					label: e.host.t("received_by"),
					options: w(Bt).map((t) => ({
						id: t,
						label: e.host.t(`channels.${t}`)
					})),
					error: w(m).channel,
					required: "",
					wide: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"options",
					"error"
				])),
				c(B, {
					modelValue: d.comment,
					"onUpdate:modelValue": o[1] ||= (e) => d.comment = e,
					host: e.host,
					type: "textarea",
					label: e.host.t(e.refusing ? "refusal_reason" : "comment"),
					hint: e.refusing ? "" : e.host.t("optional"),
					error: w(m).comment,
					required: e.refusing,
					wide: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"hint",
					"error",
					"required"
				]),
				!u && !e.refusing ? (_(), n(Jt, {
					key: 1,
					modelValue: d.file,
					"onUpdate:modelValue": o[2] ||= (e) => d.file = e,
					host: e.host,
					label: e.host.t("proof_optional"),
					error: w(m).file
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"error"
				])) : r("", !0)
			])]),
			_: 1
		}, 8, [
			"host",
			"title",
			"submit-label",
			"busy",
			"error"
		]));
	}
}, $t = { class: "bpr-turn" }, en = { key: 0 }, tn = {
	key: 1,
	class: "bpr-error"
}, nn = ["disabled"], rn = {
	__name: "ContractorTurn",
	props: {
		host: {
			type: Object,
			required: !0
		},
		turn: {
			type: Object,
			required: !0
		},
		contractorId: {
			type: Number,
			required: !0
		},
		handedOver: Boolean,
		busy: Boolean
	},
	emits: ["notify"],
	setup(o) {
		let c = o, l = t(() => c.turn.access === "open" || c.handedOver && c.turn.access === "off_project");
		return (t, c) => {
			let u = S("router-link");
			return _(), i("div", $t, [l.value ? (_(), i(e, { key: 0 }, [o.turn.notified_at ? (_(), i("p", en, C(o.host.t("contractor_told_on", { date: w(W)(o.turn.notified_at, o.host.t("locale")) })), 1)) : (_(), i("p", tn, [a("strong", null, C(o.host.t(o.turn.failed ? "contractor_notice_failed" : "contractor_not_told")), 1)])), a("button", {
				type: "button",
				class: p(["bpr-btn", { "bpr-primary": !o.turn.notified_at }]),
				disabled: o.busy,
				onClick: c[0] ||= (e) => t.$emit("notify")
			}, C(o.host.t(o.turn.notified_at || o.turn.failed ? "send_again" : "send_email")), 11, nn)], 64)) : (_(), i(e, { key: 1 }, [a("p", null, [a("strong", null, C(o.host.t(`contractor_access.${o.turn.access}${o.handedOver ? "_handover" : ""}`)), 1)]), o.turn.access === "none" ? (_(), n(u, {
				key: 0,
				class: "bpr-btn",
				to: `${w(H)}/contractors/${o.contractorId}`
			}, {
				default: A(() => [s(C(o.host.t("give_access")), 1)]),
				_: 1
			}, 8, ["to"])) : r("", !0)], 64))]);
		};
	}
}, an = { class: "bpr-turn" }, on = { key: 0 }, sn = {
	key: 1,
	class: "bpr-error"
}, cn = ["disabled"], ln = ["disabled"], un = {
	__name: "CustomerTurn",
	props: {
		host: {
			type: Object,
			required: !0
		},
		turn: {
			type: Object,
			required: !0
		},
		customerId: {
			type: Number,
			required: !0
		},
		busy: Boolean
	},
	emits: ["notify", "open-portal"],
	setup(t) {
		return (o, c) => {
			let l = S("router-link");
			return _(), i("div", an, [t.turn.access === "open" ? (_(), i(e, { key: 0 }, [t.turn.notified_at ? (_(), i("p", on, C(t.host.t("told_on", {
				date: w(W)(t.turn.notified_at, t.host.t("locale")),
				email: t.turn.email
			})), 1)) : (_(), i("p", sn, [a("strong", null, C(t.host.t(t.turn.failed ? "notice_failed" : "not_told", { email: t.turn.email })), 1)])), a("button", {
				type: "button",
				class: p(["bpr-btn", { "bpr-primary": !t.turn.notified_at }]),
				disabled: t.busy,
				onClick: c[0] ||= (e) => o.$emit("notify")
			}, C(t.host.t(t.turn.notified_at || t.turn.failed ? "send_again" : "send_email")), 11, cn)], 64)) : (_(), i(e, { key: 1 }, [a("p", null, [a("strong", null, C(t.host.t(`access.${t.turn.access}`)), 1)]), t.turn.access === "closed" ? (_(), i("button", {
				key: 0,
				type: "button",
				class: "bpr-btn bpr-primary",
				disabled: t.busy,
				onClick: c[1] ||= (e) => o.$emit("open-portal")
			}, C(t.host.t("open_portal")), 9, ln)) : t.turn.access === "no_email" ? (_(), n(l, {
				key: 1,
				class: "bpr-btn",
				to: `/admin/customers/${t.customerId}/edit`
			}, {
				default: A(() => [s(C(t.host.t("edit_customer")), 1)]),
				_: 1
			}, 8, ["to"])) : r("", !0)], 64))]);
		};
	}
}, dn = { class: "bpr-states" }, fn = {
	key: 0,
	class: "bpr-pill bpr-red"
}, pn = {
	__name: "DocumentState",
	props: {
		host: {
			type: Object,
			required: !0
		},
		document: {
			type: Object,
			required: !0
		}
	},
	setup(e) {
		let n = e, o = t(() => Ht(n.document, n.host.t));
		return (t, n) => (_(), i("span", dn, [a("span", { class: p(["bpr-pill bpr-wrap", `bpr-${o.value.tone}`]) }, C(o.value.text), 3), e.document.step?.late ? (_(), i("span", fn, C(e.host.t("late", { date: w(U)(e.document.step.due_on, e.host.t("locale")) })), 1)) : r("", !0)]));
	}
}, mn = { class: "bpr-preview" }, hn = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, gn = {
	key: 1,
	class: "bpr-quiet"
}, _n = ["src", "title"], vn = ["src", "alt"], yn = {
	key: 3,
	class: "bpr-quiet"
}, bn = { class: "bpr-pills" }, xn = ["href"], Sn = ["disabled"], Cn = {
	__name: "FilePreview",
	props: {
		host: {
			type: Object,
			required: !0
		},
		base: {
			type: String,
			required: !0
		},
		version: {
			type: Object,
			required: !0
		}
	},
	setup(t) {
		let n = t, o = y(""), s = y(""), c = y(!1);
		async function l() {
			c.value = !0, s.value = "";
			let { number: e } = n.version;
			try {
				let { data: t } = await n.host.client.get(`${n.base}/versions/${e}/file`, { responseType: "blob" });
				e === n.version.number && (o.value = URL.createObjectURL(t));
			} catch (e) {
				s.value = G(e).general;
			} finally {
				c.value = !1;
			}
		}
		async function u() {
			o.value || await l(), o.value && Object.assign(document.createElement("a"), {
				href: o.value,
				download: n.version.file_name
			}).click();
		}
		function d() {
			o.value && URL.revokeObjectURL(o.value), o.value = "";
		}
		return k(() => n.version.number, () => {
			d(), n.version.shown && l();
		}, { immediate: !0 }), h(d), (n, l) => (_(), i("div", mn, [s.value ? (_(), i("p", hn, C(t.host.error(s.value)), 1)) : t.version.shown && !o.value ? (_(), i("p", gn, C(t.host.t("loading")), 1)) : t.version.shown ? (_(), i(e, { key: 2 }, [t.version.shown === "pdf" ? (_(), i("iframe", {
			key: 0,
			src: `${o.value}#toolbar=0&view=FitH`,
			title: t.version.file_name
		}, null, 8, _n)) : (_(), i("img", {
			key: 1,
			src: o.value,
			alt: t.version.file_name
		}, null, 8, vn))], 64)) : (_(), i("p", yn, C(t.host.t("no_preview")), 1)), a("div", bn, [o.value && t.version.shown ? (_(), i("a", {
			key: 0,
			class: "bpr-btn",
			href: o.value,
			target: "_blank",
			rel: "noopener"
		}, C(t.host.t("open")), 9, xn)) : r("", !0), a("button", {
			type: "button",
			class: "bpr-btn",
			disabled: c.value,
			onClick: u
		}, C(t.host.t("download")), 9, Sn)])]));
	}
}, wn = { key: 0 }, Tn = { class: "bpr-fields" }, En = {
	key: 0,
	class: "bpr-check bpr-wide"
}, Dn = {
	__name: "MessageDialog",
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
			default: ""
		},
		submitLabel: {
			type: String,
			required: !0
		},
		label: {
			type: String,
			required: !0
		},
		hint: {
			type: String,
			default: ""
		},
		start: {
			type: String,
			default: ""
		},
		field: {
			type: String,
			default: "message"
		},
		required: Boolean,
		choice: {
			type: String,
			default: ""
		},
		action: {
			type: Function,
			required: !0
		}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let o = e, c = t, l = y(!o.choice), u = y(o.start), { busy: d, error: f, errors: p, submit: m } = K();
		async function h() {
			await m(() => o.action({
				[o.field]: l.value ? u.value : null,
				...o.choice ? { tell: l.value } : {}
			})) && c("close");
		}
		return (t, o) => (_(), n(R, {
			host: e.host,
			title: e.title,
			"submit-label": e.submitLabel,
			busy: w(d),
			error: w(f),
			onClose: o[2] ||= (e) => t.$emit("close"),
			onSubmit: h
		}, {
			default: A(() => [e.text ? (_(), i("p", wn, C(e.text), 1)) : r("", !0), a("div", Tn, [e.choice ? (_(), i("label", En, [j(a("input", {
				"onUpdate:modelValue": o[0] ||= (e) => l.value = e,
				type: "checkbox"
			}, null, 512), [[T, l.value]]), s(C(e.choice), 1)])) : r("", !0), l.value ? (_(), n(B, {
				key: 1,
				modelValue: u.value,
				"onUpdate:modelValue": o[1] ||= (e) => u.value = e,
				host: e.host,
				type: "textarea",
				label: e.label,
				hint: e.hint,
				error: w(p)[e.field],
				required: e.required,
				wide: ""
			}, null, 8, [
				"modelValue",
				"host",
				"label",
				"hint",
				"error",
				"required"
			])) : r("", !0)])]),
			_: 1
		}, 8, [
			"host",
			"title",
			"submit-label",
			"busy",
			"error"
		]));
	}
}, On = { class: "bpr-fields" }, kn = {
	key: 0,
	class: "bpr-quiet bpr-wide"
}, An = "last", jn = {
	__name: "StepDialog",
	props: {
		host: {
			type: Object,
			required: !0
		},
		step: {
			type: Object,
			default: null
		},
		openSteps: {
			type: Array,
			default: null
		},
		send: {
			type: Function,
			required: !0
		}
	},
	emits: ["close"],
	setup(o, { emit: s }) {
		let l = o, u = s, d = l.step, f = v({
			label: d?.label ?? "",
			actor: d ? d.actor === "type" ? `type:${d.actor_type_id}` : d.actor : "office",
			action: d?.action ?? "decision",
			days: d?.days ? String(d.days) : "",
			before: An,
			reason: ""
		}), p = y(null), { busy: m, error: h, errors: b, submit: x } = K(), S = t(() => Object.fromEntries(Object.entries(b.value).map(([e, t]) => [e.replace(/^steps\.\d+\./, ""), t]))), T = t(() => [...Rt.map((e) => ({
			id: e,
			label: l.host.t(`actor_choices.${e}`)
		})), ...(p.value ?? []).map((e) => ({
			id: `type:${e.id}`,
			label: e.label
		}))]), E = t(() => [...l.openSteps.map((e) => ({
			id: e.id,
			label: l.host.t("before", { step: e.label })
		})), {
			id: An,
			label: l.host.t("at_the_end")
		}]);
		g(async () => {
			try {
				p.value = (await l.host.client.get(`${V}/options`)).data.types;
			} catch (e) {
				h.value = G(e).general;
			}
		});
		async function D() {
			let [e, t] = f.actor.split(":"), n = {
				label: f.label,
				actor: e,
				actor_type_id: t ? Number(t) : null,
				action: f.action,
				days: f.days.trim() || null
			};
			await x(() => l.send(n, {
				before: f.before === An ? null : f.before,
				reason: f.reason
			})) && u("close");
		}
		return (t, s) => (_(), n(R, {
			host: o.host,
			title: o.host.t(o.step ? "edit_step" : "add_step"),
			"submit-label": o.host.t(o.step ? "save" : "add"),
			busy: w(m),
			ready: p.value !== null,
			error: w(h),
			onClose: s[6] ||= (e) => t.$emit("close"),
			onSubmit: D
		}, {
			default: A(() => [a("div", On, [
				c(B, {
					modelValue: f.label,
					"onUpdate:modelValue": s[0] ||= (e) => f.label = e,
					host: o.host,
					label: o.host.t("step_name"),
					error: S.value.label,
					required: "",
					wide: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"error"
				]),
				c(J, {
					modelValue: f.actor,
					"onUpdate:modelValue": s[1] ||= (e) => f.actor = e,
					host: o.host,
					label: o.host.t("who_acts"),
					options: T.value,
					error: S.value.actor ?? S.value.actor_type_id,
					required: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"options",
					"error"
				]),
				c(J, {
					modelValue: f.action,
					"onUpdate:modelValue": s[2] ||= (e) => f.action = e,
					host: o.host,
					label: o.host.t("what_to_do"),
					options: w(zt).map((e) => ({
						id: e,
						label: o.host.t(`actions.${e}`)
					})),
					error: S.value.action,
					required: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"options",
					"error"
				]),
				f.action === "handover" ? (_(), i("p", kn, C(o.host.t("handover_hint")), 1)) : r("", !0),
				c(B, {
					modelValue: f.days,
					"onUpdate:modelValue": s[3] ||= (e) => f.days = e,
					host: o.host,
					label: o.host.t("days"),
					hint: o.host.t("optional"),
					error: S.value.days,
					inputmode: "numeric"
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"hint",
					"error"
				]),
				o.openSteps ? (_(), i(e, { key: 1 }, [o.step ? r("", !0) : (_(), n(J, {
					key: 0,
					modelValue: f.before,
					"onUpdate:modelValue": s[4] ||= (e) => f.before = e,
					host: o.host,
					label: o.host.t("place"),
					options: E.value,
					required: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"options"
				])), c(B, {
					modelValue: f.reason,
					"onUpdate:modelValue": s[5] ||= (e) => f.reason = e,
					host: o.host,
					type: "textarea",
					label: o.host.t("change_reason"),
					hint: o.host.t("change_reason_hint"),
					error: S.value.reason,
					required: "",
					wide: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"hint",
					"error"
				])], 64)) : r("", !0)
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
}, Mn = { key: 0 }, Nn = { class: "bpr-fields" }, Pn = {
	__name: "VersionDialog",
	props: {
		host: {
			type: Object,
			required: !0
		},
		document: {
			type: Object,
			required: !0
		}
	},
	emits: ["close", "saved"],
	setup(e, { emit: o }) {
		let s = e, l = o, u = s.document.amount, d = v({
			file: null,
			amount: u === null ? "" : (u / 100).toFixed(2).replace(".", s.host.t("decimal_mark"))
		}), { busy: f, error: p, errors: m, submit: h } = K(), g = t(() => {
			let e = s.document.steps.find((e) => e.state === "current")?.action === "deposit";
			return s.document.state === "running" && !e ? s.host.t("version_resets", { version: s.document.version }) : "";
		});
		async function y() {
			let e;
			await h(async () => {
				e = (await s.host.client.post(`/api/v1/building-projects/documents/${s.document.id}/versions`, Kt({
					after: s.document.version,
					file: d.file,
					amount: Gt(d.amount)
				}))).data.document;
			}) && l("saved", e);
		}
		return (t, o) => (_(), n(R, {
			host: e.host,
			title: e.host.t("new_version"),
			"submit-label": e.host.t("add_document"),
			busy: w(f),
			error: w(p),
			onClose: o[2] ||= (e) => t.$emit("close"),
			onSubmit: y
		}, {
			default: A(() => [g.value ? (_(), i("p", Mn, C(g.value), 1)) : r("", !0), a("div", Nn, [c(Jt, {
				modelValue: d.file,
				"onUpdate:modelValue": o[0] ||= (e) => d.file = e,
				host: e.host,
				label: e.host.t("file"),
				error: w(m).file,
				required: ""
			}, null, 8, [
				"modelValue",
				"host",
				"label",
				"error"
			]), c(B, {
				modelValue: d.amount,
				"onUpdate:modelValue": o[1] ||= (e) => d.amount = e,
				host: e.host,
				label: e.host.t("amount"),
				hint: e.host.t("amount_hint"),
				error: w(m).amount,
				inputmode: "decimal"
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
			"error"
		]));
	}
}, Fn = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, In = {
	key: 1,
	class: "bpr-quiet"
}, Ln = { class: "bpr-pills" }, Rn = { class: "bpr" }, zn = {
	key: 0,
	class: "bpr-notice bpr-grey"
}, Bn = {
	key: 1,
	class: "bpr-notice bpr-red"
}, Vn = { class: "bpr-pills" }, Hn = ["disabled"], Un = ["disabled"], Wn = { class: "bpr-two" }, Gn = {
	key: 0,
	class: "bpr-card"
}, Kn = { class: "bpr-card-head" }, qn = {
	key: 0,
	class: "bpr-round"
}, Jn = { class: "bpr-steps" }, Yn = ["aria-current"], Xn = {
	class: "bpr-dot",
	"aria-hidden": "true"
}, Zn = {
	key: 0,
	class: "bpr-comment"
}, Qn = {
	key: 1,
	class: "bpr-comment"
}, $n = ["onClick"], er = {
	key: 5,
	class: "bpr-pills"
}, tr = {
	key: 2,
	class: "bpr-quiet"
}, nr = ["disabled", "onClick"], rr = {
	key: 0,
	class: "bpr-tools-inline"
}, ir = ["aria-label", "onClick"], ar = ["aria-label", "onClick"], or = {
	key: 1,
	class: "bpr-card bpr-pad bpr-quiet"
}, sr = { class: "bpr-card" }, cr = { class: "bpr-history" }, lr = { class: "bpr-card bpr-pad" }, ur = { class: "bpr-card" }, dr = { class: "bpr-card-head" }, fr = { class: "bpr-history" }, pr = ["aria-pressed", "onClick"], mr = { key: 0 }, hr = {
	__name: "DocumentPage",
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
	setup(l) {
		let u = {
			done: "✓",
			refused: "×",
			replaced: "–",
			skipped: "–"
		}, d = l, f = `${V}/documents/${d.id}`, m = y(null), h = y(""), v = y(!1), x = y(""), T = y(null), E = y(null), D = t(() => m.value.versions.find((e) => e.number === E.value) ?? m.value.versions[0]), O = t(() => m.value.steps.find((e) => e.state === "current")), k = t(() => Wt(m.value.steps)), j = t(() => m.value.project.archived || ["done", "dropped"].includes(m.value.state)), M = t(() => !j.value && m.value.state === "running"), N = t(() => {
			let e = Math.max(...m.value.steps.map((e) => e.round)), t = m.value.steps.find((t) => t.round === e);
			return t?.actor === "contractor" && t.action === "deposit";
		}), P = t(() => m.value.state === "refused" ? m.value.steps.findLast((e) => e.state === "refused")?.comment ?? "" : ""), F = (e) => e.actor === "contractor" && m.value.contractor_access === "open", I = (e) => ["waiting", "current"].includes(e.state);
		function ee(e) {
			let { t } = d.host, n = [e.channel === "portal" ? e.decided_by : X(e, t, m.value)], r = W(e.at, t("locale"));
			return e.state === "done" && n.push(t("done_on", {
				date: r,
				version: e.version
			})), e.state === "refused" && n.push(t("refused_on", {
				date: r,
				version: e.version
			})), e.channel === "portal" ? n.push(t("in_portal")) : e.channel ? n.push(t("recorded_by", {
				name: e.decided_by,
				channel: t(`channels.${e.channel}`).toLowerCase()
			})) : e.decided_by && n.push(e.decided_by), e.state === "replaced" && n.push(t("replaced")), e.state === "skipped" && n.push(t("skipped")), e.due_on ? n.push(t("due_on", { date: U(e.due_on, t("locale")) })) : e.days && e.state === "waiting" && n.push(t("within", { days: e.days })), n.join(" · ");
		}
		function L(e, t = "saved") {
			m.value = e, E.value = null, x.value = "", e.customer_turn?.failed ? d.host.notify("error", d.host.t("notice_failed", { email: e.customer_turn.email })) : e.contractor_turn?.failed ? d.host.notify("error", d.host.t("contractor_notice_failed")) : d.host.notify("success", d.host.t(t));
		}
		async function R(e, t) {
			v.value = !0;
			try {
				L((await d.host.client.post(`${f}/${e}`)).data.document, t);
			} catch (e) {
				d.host.notify("error", d.host.error(G(e).general)), e?.response?.status === 409 && await se();
			} finally {
				v.value = !1;
			}
		}
		function te(e) {
			T.value = e, x.value = "step";
		}
		async function ne(e, { before: t, reason: n }) {
			let { data: r } = T.value ? await d.host.client.put(`${f}/steps/${T.value.id}`, {
				...e,
				reason: n
			}) : await d.host.client.post(`${f}/steps`, {
				...e,
				before: t,
				reason: n
			});
			L(r.document);
		}
		let z = async (e) => L((await d.host.client.delete(`${f}/steps/${T.value.id}`, { data: { reason: e } })).data.document), re = async () => L((await d.host.client.post(`${f}/portal`)).data.document, "portal_opened"), ie = async (e) => L((await d.host.client.post(`${f}/drop`, typeof e == "object" ? e : {})).data.document), B = async (e) => L((await d.host.client.post(`${f}/restart`, e)).data.document), ae = async (e) => L((await d.host.client.post(`${f}/steps/${O.value.id}/accept`, e)).data.document);
		async function oe(e) {
			try {
				let { data: t } = await d.host.client.get(`${f}/steps/${e.id}/proof`, { responseType: "blob" }), n = URL.createObjectURL(t);
				Object.assign(document.createElement("a"), {
					href: n,
					download: e.proof_name
				}).click(), setTimeout(() => URL.revokeObjectURL(n), 1e4);
			} catch (e) {
				d.host.notify("error", d.host.error(G(e).general));
			}
		}
		async function se() {
			try {
				m.value = (await d.host.client.get(f)).data.document;
			} catch (e) {
				h.value = G(e).general;
			}
		}
		return g(se), (t, d) => {
			let g = S("router-link"), y = S("BasePageHeader"), V = S("BasePage");
			return _(), n(V, null, {
				default: A(() => [c(g, {
					class: "bpr-back",
					to: m.value ? `${w(H)}/projects/${m.value.project.id}` : `${w(H)}/documents`
				}, {
					default: A(() => [s("← " + C(m.value ? m.value.project.name : l.host.t("documents")), 1)]),
					_: 1
				}, 8, ["to"]), h.value ? (_(), i("p", Fn, C(l.host.error(h.value)), 1)) : m.value ? (_(), i(e, { key: 2 }, [
					c(y, { title: m.value.name }, o({
						default: A(() => [a("div", Ln, [c(pn, {
							host: l.host,
							document: m.value
						}, null, 8, ["host", "document"])])]),
						_: 2
					}, [!j.value && m.value.state !== "refused" ? {
						name: "actions",
						fn: A(() => [a("button", {
							type: "button",
							class: "bpr-btn",
							onClick: d[0] ||= (e) => x.value = "drop"
						}, C(l.host.t("drop")), 1), O.value?.action === "deposit" ? r("", !0) : (_(), i("button", {
							key: 0,
							type: "button",
							class: "bpr-btn",
							onClick: d[1] ||= (e) => x.value = "version"
						}, C(l.host.t("new_version")), 1))]),
						key: "0"
					} : void 0]), 1032, ["title"]),
					a("div", Rn, [m.value.project.archived ? (_(), i("p", zn, C(l.host.t("errors.project_archived")), 1)) : m.value.state === "refused" ? (_(), i("div", Bn, [a("p", null, [a("strong", null, C(l.host.t("refused_question")), 1)]), a("div", Vn, [a("button", {
						type: "button",
						class: "bpr-btn bpr-primary",
						disabled: v.value,
						onClick: d[2] ||= (e) => N.value ? x.value = "ask" : R("restart")
					}, C(l.host.t("ask_new_version")), 9, Hn), a("button", {
						type: "button",
						class: "bpr-btn",
						disabled: v.value,
						onClick: d[3] ||= (e) => x.value = "drop"
					}, C(l.host.t("drop")), 9, Un)])])) : r("", !0), a("div", Wn, [a("div", null, [m.value.steps.length ? (_(), i("section", Gn, [a("div", Kn, [a("h2", null, C(l.host.t("circuit")), 1), M.value ? (_(), i("button", {
						key: 0,
						type: "button",
						class: "bpr-btn",
						onClick: d[4] ||= (e) => te(null)
					}, C(l.host.t("add_step")), 1)) : r("", !0)]), (_(!0), i(e, null, b(k.value, (t) => (_(), i(e, { key: t.round }, [t.round > 1 ? (_(), i("h3", qn, C(l.host.t("round", { number: t.round })), 1)) : r("", !0), a("ol", Jn, [(_(!0), i(e, null, b(t.steps, (t) => (_(), i("li", {
						key: t.id,
						class: p(`bpr-is-${t.state}`),
						"aria-current": t.state === "current" ? "step" : void 0
					}, [
						a("span", Xn, C(u[t.state] ?? t.number), 1),
						a("div", null, [
							a("strong", null, C(t.label), 1),
							a("small", null, C(ee(t)), 1),
							t.request ? (_(), i("p", Zn, C(t.request), 1)) : r("", !0),
							t.comment ? (_(), i("p", Qn, C(t.comment), 1)) : r("", !0),
							t.proof_name ? (_(), i("button", {
								key: 2,
								type: "button",
								class: "bpr-link",
								onClick: (e) => oe(t)
							}, C(l.host.t("see_proof")), 9, $n)) : r("", !0),
							t.state === "current" && !j.value && m.value.customer_turn ? (_(), n(un, {
								key: 3,
								host: l.host,
								turn: m.value.customer_turn,
								"customer-id": m.value.project.customer_id,
								busy: v.value,
								onNotify: d[5] ||= (e) => R("notify", "email_sent"),
								onOpenPortal: d[6] ||= (e) => x.value = "portal"
							}, null, 8, [
								"host",
								"turn",
								"customer-id",
								"busy"
							])) : r("", !0),
							m.value.contractor_turn?.step === t.id ? (_(), n(rn, {
								key: 4,
								host: l.host,
								turn: m.value.contractor_turn,
								"contractor-id": m.value.contractor.id,
								"handed-over": t.action === "handover",
								busy: v.value,
								onNotify: d[7] ||= (e) => R("notify", "email_sent")
							}, null, 8, [
								"host",
								"turn",
								"contractor-id",
								"handed-over",
								"busy"
							])) : r("", !0),
							t.state === "current" && !j.value && !m.value.customer_turn ? (_(), i("div", er, [t.action === "deposit" ? (_(), i("button", {
								key: 0,
								type: "button",
								class: p(["bpr-btn", { "bpr-primary": !F(t) }]),
								onClick: d[8] ||= (e) => x.value = "version"
							}, C(l.host.t(F(t) ? "add_for_them" : "add_new_version")), 3)) : t.action === "handover" ? (_(), i("button", {
								key: 1,
								type: "button",
								class: "bpr-btn bpr-primary",
								onClick: d[9] ||= (e) => x.value = "handover"
							}, C(l.host.t("hand_over")), 1)) : F(t) ? (_(), i("p", tr, C(l.host.t("answers_in_portal")), 1)) : t.action === "task" ? (_(), i("button", {
								key: 3,
								type: "button",
								class: "bpr-btn bpr-primary",
								disabled: v.value,
								onClick: (e) => R(`steps/${t.id}/accept`)
							}, C(l.host.t("done")), 9, nr)) : (_(), i(e, { key: 4 }, [a("button", {
								type: "button",
								class: "bpr-btn bpr-primary",
								onClick: d[10] ||= (e) => x.value = "accept"
							}, C(l.host.t(t.actor === "office" ? "accept" : "record_approval")), 1), t.actor === "office" && N.value ? (_(), i("button", {
								key: 0,
								type: "button",
								class: "bpr-btn",
								onClick: d[11] ||= (e) => x.value = "ask"
							}, C(l.host.t("ask_new_version")), 1)) : (_(), i("button", {
								key: 1,
								type: "button",
								class: "bpr-btn",
								onClick: d[12] ||= (e) => x.value = "refuse"
							}, C(l.host.t(t.actor === "office" ? "refuse" : "record_refusal")), 1))], 64))])) : r("", !0)
						]),
						M.value && I(t) ? (_(), i("div", rr, [a("button", {
							type: "button",
							class: "bpr-link",
							"aria-label": `${l.host.t("edit")} : ${t.label}`,
							onClick: (e) => te(t)
						}, C(l.host.t("edit")), 9, ir), a("button", {
							type: "button",
							class: "bpr-link",
							"aria-label": l.host.t("remove_named", { name: t.label }),
							onClick: (e) => {
								T.value = t, x.value = "remove";
							}
						}, C(l.host.t("remove")), 9, ar)])) : r("", !0)
					], 10, Yn))), 128))])], 64))), 128))])) : (_(), i("p", or, C(l.host.t("filed_help")), 1)), a("details", sr, [a("summary", null, C(l.host.t("history", { count: m.value.events.length })), 1), a("ul", cr, [(_(!0), i(e, null, b(m.value.events, (e) => (_(), i("li", { key: e.id }, [a("small", null, C(w(W)(e.at, l.host.t("locale"))) + ", " + C(e.user_name), 1), s(C(w(Ut)(e, l.host.t, m.value)), 1)]))), 128))])])]), a("div", null, [a("section", lr, [
						a("h2", null, C(D.value.file_name), 1),
						c(Cn, {
							host: l.host,
							base: f,
							version: D.value
						}, null, 8, ["host", "version"]),
						a("dl", null, [
							a("dt", null, C(l.host.t("type")), 1),
							a("dd", null, C(m.value.type), 1),
							m.value.contractor ? (_(), i(e, { key: 0 }, [a("dt", null, C(l.host.t("contractor")), 1), a("dd", null, [c(g, { to: `${w(H)}/contractors/${m.value.contractor.id}` }, {
								default: A(() => [s(C(m.value.contractor.name), 1)]),
								_: 1
							}, 8, ["to"])])], 64)) : r("", !0),
							D.value.amount === null ? r("", !0) : (_(), i(e, { key: 1 }, [a("dt", null, C(l.host.t("amount")), 1), a("dd", null, C(w(Q)(D.value.amount, m.value.currency, l.host.t("locale"))), 1)], 64)),
							a("dt", null, C(l.host.t("customer")), 1),
							a("dd", null, C(m.value.project.customer), 1)
						])
					]), a("section", ur, [a("div", dr, [a("h2", null, C(l.host.t("versions")), 1)]), a("ul", fr, [(_(!0), i(e, null, b(m.value.versions, (e) => (_(), i("li", { key: e.number }, [
						a("button", {
							type: "button",
							class: "bpr-link",
							"aria-pressed": e.number === D.value.number,
							onClick: (t) => E.value = e.number
						}, C(l.host.t("version_number", { number: e.number })), 9, pr),
						e.number === D.value.number ? (_(), i("strong", mr, " · " + C(l.host.t("shown")), 1)) : r("", !0),
						a("small", null, C(e.file_name) + ", " + C(w(W)(e.at, l.host.t("locale"))) + ", " + C(e.user_name), 1)
					]))), 128))])])])])]),
					x.value === "version" ? (_(), n(Pn, {
						key: 0,
						host: l.host,
						document: m.value,
						onClose: d[13] ||= (e) => x.value = "",
						onSaved: d[14] ||= (e) => L(e)
					}, null, 8, ["host", "document"])) : r("", !0),
					x.value === "accept" || x.value === "refuse" ? (_(), n(Qt, {
						key: 1,
						host: l.host,
						document: m.value,
						step: O.value,
						refusing: x.value === "refuse",
						onClose: d[15] ||= (e) => x.value = "",
						onSaved: d[16] ||= (e) => L(e)
					}, null, 8, [
						"host",
						"document",
						"step",
						"refusing"
					])) : r("", !0),
					x.value === "step" ? (_(), n(jn, {
						key: 2,
						host: l.host,
						step: T.value,
						"open-steps": m.value.steps.filter(I),
						send: ne,
						onClose: d[17] ||= (e) => x.value = ""
					}, null, 8, [
						"host",
						"step",
						"open-steps"
					])) : r("", !0),
					x.value === "remove" ? (_(), n(q, {
						key: 3,
						host: l.host,
						title: l.host.t("remove_step"),
						text: l.host.t("confirm_remove_step", { step: T.value.label }),
						"submit-label": l.host.t("remove"),
						"with-reason": "",
						action: z,
						onClose: d[18] ||= (e) => x.value = ""
					}, null, 8, [
						"host",
						"title",
						"text",
						"submit-label"
					])) : r("", !0),
					x.value === "portal" ? (_(), n(q, {
						key: 4,
						host: l.host,
						title: l.host.t("open_portal_title"),
						text: l.host.t("open_portal_text", {
							name: m.value.project.customer,
							email: m.value.customer_turn.email
						}),
						"submit-label": l.host.t("open_portal"),
						action: re,
						onClose: d[19] ||= (e) => x.value = ""
					}, null, 8, [
						"host",
						"title",
						"text",
						"submit-label"
					])) : r("", !0),
					x.value === "ask" ? (_(), n(Dn, {
						key: 5,
						host: l.host,
						title: l.host.t("ask_new_version"),
						text: m.value.contractor_access === "open" ? "" : l.host.t("contractor_access.none"),
						"submit-label": l.host.t(m.value.contractor_access === "open" ? "ask_and_tell" : "ask_new_version"),
						label: l.host.t("message_for", { name: m.value.contractor.name }),
						hint: l.host.t(P.value ? "message_from_refusal" : "message_read"),
						start: P.value,
						required: "",
						action: B,
						onClose: d[20] ||= (e) => x.value = ""
					}, null, 8, [
						"host",
						"title",
						"text",
						"submit-label",
						"label",
						"hint",
						"start"
					])) : r("", !0),
					x.value === "handover" ? (_(), n(Dn, {
						key: 6,
						host: l.host,
						title: O.value.label,
						text: l.host.t(m.value.contractor_access === "none" ? "hand_over_alone" : "hand_over_text", {
							name: m.value.name,
							version: m.value.version,
							contractor: m.value.contractor.name
						}),
						"submit-label": l.host.t("hand_over"),
						label: l.host.t("hand_over_terms"),
						hint: l.host.t("hand_over_terms_hint"),
						field: "comment",
						action: ae,
						onClose: d[21] ||= (e) => x.value = ""
					}, null, 8, [
						"host",
						"title",
						"text",
						"submit-label",
						"label",
						"hint"
					])) : r("", !0),
					x.value === "drop" && m.value.contractor_sees && m.value.contractor_access !== "none" ? (_(), n(Dn, {
						key: 7,
						host: l.host,
						title: l.host.t("drop"),
						text: l.host.t("confirm_drop", { name: m.value.name }),
						"submit-label": l.host.t("drop"),
						choice: l.host.t("tell_contractor", { name: m.value.contractor.name }),
						label: l.host.t("message_for", { name: m.value.contractor.name }),
						hint: l.host.t("optional"),
						action: ie,
						onClose: d[22] ||= (e) => x.value = ""
					}, null, 8, [
						"host",
						"title",
						"text",
						"submit-label",
						"choice",
						"label",
						"hint"
					])) : x.value === "drop" ? (_(), n(q, {
						key: 8,
						host: l.host,
						title: l.host.t("drop"),
						text: l.host.t("confirm_drop", { name: m.value.name }),
						"submit-label": l.host.t("drop"),
						action: ie,
						onClose: d[23] ||= (e) => x.value = ""
					}, null, 8, [
						"host",
						"title",
						"text",
						"submit-label"
					])) : r("", !0)
				], 64)) : (_(), i("p", In, C(l.host.t("loading")), 1))]),
				_: 1
			});
		};
	}
}, gr = {
	key: 0,
	class: "bpr-notice bpr-amber"
}, _r = { class: "bpr-fields" }, vr = {
	key: 0,
	class: "bpr-notice bpr-amber bpr-wide"
}, yr = {
	key: 2,
	class: "bpr-quiet bpr-wide"
}, br = {
	__name: "DocumentForm",
	props: {
		host: {
			type: Object,
			required: !0
		},
		project: {
			type: Object,
			default: null
		}
	},
	emits: ["close", "saved"],
	setup(e, { emit: o }) {
		let s = e, l = o, u = v({
			project_id: s.project?.id ?? null,
			type_id: null,
			contractor_id: null,
			name: "",
			amount: "",
			file: null
		}), d = y(s.project ? [s.project] : null), f = y(null), p = y(null), { busy: m, error: h, errors: b, submit: x } = K(), S = t(() => f.value?.find((e) => e.id === u.type_id)), T = t(() => !!(S.value?.needs_contractor && p.value?.length === 0));
		g(async () => {
			try {
				let [e, t] = await Promise.all([s.host.client.get(`${V}/document-types`), s.project ? null : s.host.client.get(`${V}/projects`)]);
				f.value = e.data.types, t && (d.value = t.data.projects);
			} catch (e) {
				h.value = G(e).general;
			}
		}), k(() => u.project_id, async (e) => {
			if (u.contractor_id = null, p.value = null, e) try {
				let { lots: t } = (await s.host.client.get(`${V}/projects/${e}`)).data.project;
				if (e !== u.project_id) return;
				p.value = [...new Map(t.map((e) => [e.contractor.id, {
					id: e.contractor.id,
					label: e.contractor.name
				}])).values()], p.value.length === 1 && (u.contractor_id = p.value[0].id);
			} catch (e) {
				h.value = G(e).general;
			}
		}, { immediate: !0 });
		async function E() {
			let e;
			await x(async () => {
				let t = {
					...u,
					amount: Gt(u.amount),
					contractor_id: S.value?.needs_contractor ? u.contractor_id : null
				};
				e = (await s.host.client.post("/api/v1/building-projects/documents", Kt(t))).data.document;
			}) && (s.host.notify("success", s.host.t("document_added")), l("saved", e));
		}
		return (t, o) => (_(), n(R, {
			host: e.host,
			title: e.host.t("add_document"),
			"submit-label": e.host.t("add_document"),
			busy: w(m),
			ready: d.value !== null && f.value !== null && !T.value,
			error: w(h),
			onClose: o[6] ||= (e) => t.$emit("close"),
			onSubmit: E
		}, {
			default: A(() => [d.value?.length === 0 ? (_(), i("p", gr, C(e.host.t("no_project")), 1)) : r("", !0), a("div", _r, [
				c(J, {
					modelValue: u.project_id,
					"onUpdate:modelValue": o[0] ||= (e) => u.project_id = e,
					host: e.host,
					label: e.host.t("project"),
					options: (d.value ?? []).map((e) => ({
						id: e.id,
						label: `${e.name} (${e.customer.name})`
					})),
					error: w(b).project_id,
					required: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"options",
					"error"
				]),
				c(J, {
					modelValue: u.type_id,
					"onUpdate:modelValue": o[1] ||= (e) => u.type_id = e,
					host: e.host,
					label: e.host.t("document_type"),
					options: f.value ?? [],
					error: w(b).type_id,
					required: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"options",
					"error"
				]),
				T.value ? (_(), i("p", vr, C(e.host.t("no_contractor_on_project")), 1)) : S.value?.needs_contractor && u.project_id ? (_(), n(J, {
					key: 1,
					modelValue: u.contractor_id,
					"onUpdate:modelValue": o[2] ||= (e) => u.contractor_id = e,
					host: e.host,
					label: e.host.t("contractor"),
					options: p.value ?? [],
					error: w(b).contractor_id,
					required: "",
					wide: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"options",
					"error"
				])) : r("", !0),
				c(B, {
					modelValue: u.name,
					"onUpdate:modelValue": o[3] ||= (e) => u.name = e,
					host: e.host,
					label: e.host.t("document_name"),
					hint: e.host.t("document_name_hint"),
					error: w(b).name,
					required: "",
					wide: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"hint",
					"error"
				]),
				c(B, {
					modelValue: u.amount,
					"onUpdate:modelValue": o[4] ||= (e) => u.amount = e,
					host: e.host,
					label: e.host.t("amount"),
					hint: e.host.t("optional"),
					error: w(b).amount,
					inputmode: "decimal"
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"hint",
					"error"
				]),
				c(Jt, {
					modelValue: u.file,
					"onUpdate:modelValue": o[5] ||= (e) => u.file = e,
					host: e.host,
					label: e.host.t("file"),
					error: w(b).file,
					required: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"error"
				]),
				S.value ? (_(), i("p", yr, C(S.value.steps.length ? e.host.t("will_follow", { steps: S.value.steps.map((e) => e.label).join(" → ") }) : e.host.t("will_be_filed")), 1)) : r("", !0)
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
}, xr = { key: 0 }, Sr = ["data-label"], Cr = ["data-label"], wr = { key: 2 }, Tr = ["data-label"], Er = {
	__name: "DocumentTable",
	props: {
		host: {
			type: Object,
			required: !0
		},
		documents: {
			type: Array,
			required: !0
		},
		withProject: Boolean
	},
	setup(t) {
		return (n, o) => {
			let l = S("router-link");
			return _(), i("table", null, [a("thead", null, [a("tr", null, [
				a("th", null, C(t.host.t("document")), 1),
				t.withProject ? (_(), i("th", xr, C(t.host.t("project")), 1)) : r("", !0),
				a("th", null, C(t.host.t("amount")), 1),
				a("th", null, C(t.host.t("progress")), 1),
				a("th", null, C(t.host.t("version")), 1)
			])]), a("tbody", null, [(_(!0), i(e, null, b(t.documents, (e) => (_(), i("tr", { key: e.id }, [
				a("td", null, [c(l, { to: `${w(H)}/documents/${e.id}` }, {
					default: A(() => [s(C(e.name), 1)]),
					_: 2
				}, 1032, ["to"]), a("small", null, C([e.type, e.contractor?.name].filter(Boolean).join(" · ")), 1)]),
				t.withProject ? (_(), i("td", {
					key: 0,
					"data-label": t.host.t("project")
				}, [c(l, { to: `${w(H)}/projects/${e.project.id}` }, {
					default: A(() => [s(C(e.project.name), 1)]),
					_: 2
				}, 1032, ["to"])], 8, Sr)) : r("", !0),
				e.amount === null ? (_(), i("td", wr)) : (_(), i("td", {
					key: 1,
					"data-label": t.host.t("amount")
				}, C(w(Q)(e.amount, e.currency, t.host.t("locale"))), 9, Cr)),
				a("td", null, [c(pn, {
					host: t.host,
					document: e
				}, null, 8, ["host", "document"])]),
				a("td", { "data-label": t.host.t("version") }, C(e.version), 9, Tr)
			]))), 128))])]);
		};
	}
}, Dr = { class: "bpr" }, Or = { class: "bpr-tabs" }, kr = ["aria-pressed", "onClick"], Ar = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, jr = {
	key: 1,
	class: "bpr-quiet"
}, Mr = {
	key: 2,
	class: "bpr-card"
}, Nr = {
	key: 0,
	class: "bpr-empty"
}, Pr = ["disabled"], Fr = {
	__name: "DocumentsPage",
	props: { host: {
		type: Object,
		required: !0
	} },
	setup(t) {
		let o = [
			"mine",
			"others",
			"closed"
		], l = t, u = y("mine"), d = y(null), f = y(null), p = y(1), m = y(!1), h = y(!1), g = y(""), v = y(!1);
		async function x(e) {
			let t = u.value;
			h.value = !0, g.value = "";
			try {
				let { data: n } = await l.host.client.get(`${V}/documents`, { params: {
					view: t,
					page: e
				} });
				if (t !== u.value) return;
				d.value = e === 1 ? n.documents : [...d.value, ...n.documents], f.value = n.counts, m.value = n.more, p.value = e;
			} catch (e) {
				g.value = G(e).general;
			} finally {
				h.value = !1;
			}
		}
		return k(u, () => {
			d.value = null, m.value = !1, x(1);
		}, { immediate: !0 }), (l, y) => {
			let w = S("BasePageHeader"), T = S("BasePage");
			return _(), n(T, null, {
				default: A(() => [
					c(w, {
						title: t.host.t("documents"),
						help: t.host.t("documents_help")
					}, {
						actions: A(() => [a("button", {
							type: "button",
							class: "bpr-btn",
							onClick: y[0] ||= (e) => t.host.go("documents/types")
						}, C(t.host.t("document_types")), 1), a("button", {
							type: "button",
							class: "bpr-btn bpr-primary",
							onClick: y[1] ||= (e) => v.value = !0
						}, C(t.host.t("add_document")), 1)]),
						_: 1
					}, 8, ["title", "help"]),
					a("div", Dr, [
						a("div", Or, [(_(), i(e, null, b(o, (e) => a("button", {
							key: e,
							type: "button",
							"aria-pressed": e === u.value,
							onClick: (t) => u.value = e
						}, [a("strong", null, C(f.value?.[e] ?? "…"), 1), s(C(t.host.t(`views.${e}`)), 1)], 8, kr)), 64))]),
						g.value ? (_(), i("p", Ar, C(t.host.error(g.value)), 1)) : d.value === null ? (_(), i("p", jr, C(t.host.t("loading")), 1)) : (_(), i("div", Mr, [d.value.length === 0 ? (_(), i("p", Nr, C(t.host.t(`no_document.${u.value}`)), 1)) : (_(), n(Er, {
							key: 1,
							host: t.host,
							documents: d.value,
							"with-project": ""
						}, null, 8, ["host", "documents"]))])),
						m.value ? (_(), i("button", {
							key: 3,
							type: "button",
							class: "bpr-btn bpr-start",
							disabled: h.value,
							onClick: y[2] ||= (e) => x(p.value + 1)
						}, C(t.host.t("older")), 9, Pr)) : r("", !0)
					]),
					v.value ? (_(), n(br, {
						key: 0,
						host: t.host,
						onClose: y[3] ||= (e) => v.value = !1,
						onSaved: y[4] ||= (e) => t.host.go(`documents/${e.id}`)
					}, null, 8, ["host"])) : r("", !0)
				]),
				_: 1
			});
		};
	}
}, Ir = { class: "bpr-fields" }, Lr = {
	__name: "DocumentTypeForm",
	props: {
		host: {
			type: Object,
			required: !0
		},
		type: {
			type: Object,
			default: null
		},
		send: {
			type: Function,
			required: !0
		}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let r = e, i = t, o = v({
			label: r.type?.label ?? "",
			from: r.type?.from_contractor ? "contractor" : "office"
		}), { busy: s, error: l, errors: u, submit: d } = K();
		async function f() {
			await d(() => r.send({
				label: o.label,
				from_contractor: o.from === "contractor"
			})) && i("close");
		}
		return (t, r) => (_(), n(R, {
			host: e.host,
			title: e.host.t(e.type ? "edit_type" : "new_type"),
			"submit-label": e.host.t("save"),
			busy: w(s),
			error: w(l),
			onClose: r[2] ||= (e) => t.$emit("close"),
			onSubmit: f
		}, {
			default: A(() => [a("div", Ir, [c(B, {
				modelValue: o.label,
				"onUpdate:modelValue": r[0] ||= (e) => o.label = e,
				host: e.host,
				label: e.host.t("name"),
				hint: e.host.t("type_hint"),
				error: w(u).label,
				required: "",
				wide: ""
			}, null, 8, [
				"modelValue",
				"host",
				"label",
				"hint",
				"error"
			]), c(J, {
				modelValue: o.from,
				"onUpdate:modelValue": r[1] ||= (e) => o.from = e,
				host: e.host,
				label: e.host.t("comes_from"),
				options: [{
					id: "office",
					label: e.host.t("from_office")
				}, {
					id: "contractor",
					label: e.host.t("from_contractor")
				}],
				required: "",
				wide: ""
			}, null, 8, [
				"modelValue",
				"host",
				"label",
				"options"
			])])]),
			_: 1
		}, 8, [
			"host",
			"title",
			"submit-label",
			"busy",
			"error"
		]));
	}
}, Rr = { class: "bpr" }, zr = { class: "bpr-quiet" }, Br = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, Vr = {
	key: 1,
	class: "bpr-quiet"
}, Hr = { class: "bpr-card-head" }, Ur = { class: "bpr-tools-inline" }, Wr = ["aria-label", "onClick"], Gr = ["aria-label", "onClick"], Kr = ["onClick"], qr = {
	key: 0,
	class: "bpr-empty"
}, Jr = {
	key: 1,
	class: "bpr-steps"
}, Yr = {
	class: "bpr-dot",
	"aria-hidden": "true"
}, Xr = { class: "bpr-tools-inline" }, Zr = [
	"aria-label",
	"disabled",
	"onClick"
], Qr = ["aria-label", "onClick"], $r = [
	"aria-label",
	"disabled",
	"onClick"
], ei = {
	__name: "DocumentTypesPage",
	props: { host: {
		type: Object,
		required: !0
	} },
	setup(t) {
		let o = t, l = `${V}/document-types`, u = y(null), d = y(""), f = y(!1), p = y(""), m = y(null), h = y(-1);
		function v(e, t, n = -1) {
			m.value = t, h.value = n, p.value = e;
		}
		async function x(e, t) {
			let n = {
				label: e?.label,
				from_contractor: e?.from_contractor,
				steps: e?.steps ?? [],
				...t
			}, { data: r } = e ? await o.host.client.put(`${l}/${e.id}`, n) : await o.host.client.post(l, n);
			u.value = e ? u.value.map((t) => t.id === e.id ? r.type : t) : [...u.value, r.type], o.host.notify("success", o.host.t("saved"));
		}
		function T(e) {
			let t = [...m.value.steps];
			return t.splice(h.value < 0 ? t.length : h.value, h.value < 0 ? 0 : 1, e), x(m.value, { steps: t });
		}
		function E(e, t) {
			let n = [...e];
			return n.splice(t - 1, 0, ...n.splice(t, 1)), n;
		}
		async function D(e, t) {
			f.value = !0;
			try {
				await x(e, { steps: t });
			} catch (e) {
				o.host.notify("error", o.host.error(G(e).general));
			} finally {
				f.value = !1;
			}
		}
		async function O() {
			await o.host.client.delete(`${l}/${m.value.id}`), u.value = u.value.filter((e) => e.id !== m.value.id);
		}
		return g(async () => {
			try {
				u.value = (await o.host.client.get(l)).data.types;
			} catch (e) {
				d.value = G(e).general;
			}
		}), (o, l) => {
			let g = S("router-link"), y = S("BasePageHeader"), k = S("BasePage");
			return _(), n(k, null, {
				default: A(() => [
					c(g, {
						class: "bpr-back",
						to: `${w(H)}/documents`
					}, {
						default: A(() => [s("← " + C(t.host.t("documents")), 1)]),
						_: 1
					}, 8, ["to"]),
					c(y, {
						title: t.host.t("document_types"),
						help: t.host.t("document_types_help")
					}, {
						actions: A(() => [a("button", {
							type: "button",
							class: "bpr-btn bpr-primary",
							onClick: l[0] ||= (e) => v("type", null)
						}, C(t.host.t("new_type")), 1)]),
						_: 1
					}, 8, ["title", "help"]),
					a("div", Rr, [
						a("p", zr, C(t.host.t("document_types_help")), 1),
						d.value ? (_(), i("p", Br, C(t.host.error(d.value)), 1)) : u.value === null ? (_(), i("p", Vr, C(t.host.t("loading")), 1)) : r("", !0),
						(_(!0), i(e, null, b(u.value ?? [], (n) => (_(), i("section", {
							key: n.id,
							class: "bpr-card"
						}, [a("div", Hr, [a("h2", null, [s(C(n.label), 1), a("small", null, C(t.host.t("comes_from")) + " : " + C(t.host.t(n.from_contractor ? "from_contractor" : "from_office")), 1)]), a("div", Ur, [
							a("button", {
								type: "button",
								class: "bpr-link",
								"aria-label": `${t.host.t("edit")} : ${n.label}`,
								onClick: (e) => v("type", n)
							}, C(t.host.t("edit")), 9, Wr),
							a("button", {
								type: "button",
								class: "bpr-link",
								"aria-label": t.host.t("delete", { label: n.label }),
								onClick: (e) => v("delete", n)
							}, C(t.host.t("delete_short")), 9, Gr),
							a("button", {
								type: "button",
								class: "bpr-btn",
								onClick: (e) => v("step", n)
							}, C(t.host.t("add_step")), 9, Kr)
						])]), n.steps.length === 0 ? (_(), i("p", qr, C(t.host.t("no_step")), 1)) : (_(), i("ol", Jr, [(_(!0), i(e, null, b(n.steps, (e, o) => (_(), i("li", { key: o }, [
							a("span", Yr, C(o + 1), 1),
							a("div", null, [a("strong", null, C(e.label), 1), a("small", null, C([
								w(X)(e, t.host.t),
								t.host.t(`actions.${e.action}`),
								e.days && t.host.t("within", { days: e.days })
							].filter(Boolean).join(" · ")), 1)]),
							a("div", Xr, [
								o ? (_(), i("button", {
									key: 0,
									type: "button",
									class: "bpr-link",
									"aria-label": `${t.host.t("move_up")} : ${e.label}`,
									disabled: f.value,
									onClick: (e) => D(n, E(n.steps, o))
								}, C(t.host.t("move_up")), 9, Zr)) : r("", !0),
								a("button", {
									type: "button",
									class: "bpr-link",
									"aria-label": `${t.host.t("edit")} : ${e.label}`,
									onClick: (e) => v("step", n, o)
								}, C(t.host.t("edit")), 9, Qr),
								a("button", {
									type: "button",
									class: "bpr-link",
									"aria-label": t.host.t("remove_named", { name: e.label }),
									disabled: f.value,
									onClick: (e) => D(n, n.steps.filter((e, t) => t !== o))
								}, C(t.host.t("remove")), 9, $r)
							])
						]))), 128))]))]))), 128))
					]),
					p.value === "type" ? (_(), n(Lr, {
						key: 0,
						host: t.host,
						type: m.value,
						send: (e) => x(m.value, e),
						onClose: l[1] ||= (e) => p.value = ""
					}, null, 8, [
						"host",
						"type",
						"send"
					])) : r("", !0),
					p.value === "step" ? (_(), n(jn, {
						key: 1,
						host: t.host,
						step: m.value.steps[h.value],
						send: T,
						onClose: l[2] ||= (e) => p.value = ""
					}, null, 8, ["host", "step"])) : r("", !0),
					p.value === "delete" ? (_(), n(q, {
						key: 2,
						host: t.host,
						title: t.host.t("delete_type"),
						text: t.host.t("confirm_delete_type", { label: m.value.label }),
						"submit-label": t.host.t("delete_short"),
						action: O,
						onClose: l[3] ||= (e) => p.value = ""
					}, null, 8, [
						"host",
						"title",
						"text",
						"submit-label"
					])) : r("", !0)
				]),
				_: 1
			});
		};
	}
}, ti = {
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
		main_contact: "Contact principal",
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
		documents: "Documents",
		document: "Document",
		documents_help: "Tous les documents de vos projets, et qui doit agir.",
		add_document: "Déposer un document",
		document_added: "Document déposé.",
		views: {
			mine: "À faire par vous",
			others: "En attente des autres",
			closed: "Terminés et classés"
		},
		no_document: {
			mine: "Rien ne vous attend.",
			others: "Aucun document en attente.",
			closed: "Aucun document terminé ou classé.",
			project: "Aucun document pour le moment."
		},
		older: "Plus anciens",
		amount: "Montant TTC",
		amount_hint: "Corrigez-le s’il a changé.",
		progress: "Où ça en est",
		version: "Version",
		versions: "Versions",
		version_number: "Version {number}",
		shown: "affichée",
		new_version: "Nouvelle version",
		add_new_version: "Déposer la nouvelle version",
		document_type: "Type de document",
		document_name: "Nom du document",
		document_name_hint: "Par exemple : Devis gros œuvre D-101",
		file: "Fichier",
		file_hint: "PDF, image, Word, Excel ou plan DWG/DXF.",
		optional: "Facultatif",
		decimal_mark: ",",
		will_follow: "Circuit : {steps}",
		will_be_filed: "Pas de circuit : le document sera seulement classé.",
		no_project: "Créez d’abord un projet.",
		no_contractor_on_project: "Ce document vient d’une entreprise : ajoutez-la d’abord au projet.",
		document_states: {
			refused: "Refusé, à vous de décider",
			done: "Terminé",
			dropped: "Abandonné",
			filed: "Classé"
		},
		your_turn: "À vous : {step}",
		waiting_for: "En attente : {name}",
		late: "En retard depuis le {date}",
		actors: {
			office: "Vous",
			customer: "Client",
			contractor: "Entreprise"
		},
		actor_choices: {
			office: "Vous (votre équipe)",
			customer: "Le client du projet",
			contractor: "L’entreprise du document"
		},
		actions: {
			deposit: "Dépose le document",
			decision: "Accepte ou refuse",
			task: "Agit, puis confirme",
			handover: "Transmet l’accord à l’entreprise"
		},
		channels: {
			email: "E-mail",
			letter: "Courrier",
			phone: "Téléphone",
			in_person: "En main propre"
		},
		circuit: "Circuit de ce document",
		round: "Tour {number}",
		filed_help: "Document classé, sans circuit : il est rangé dans le projet avec ses versions, personne n’a à le valider.",
		done_on: "fait le {date}, version {version}",
		refused_on: "refusé le {date}, version {version}",
		recorded_by: "réponse reçue par {channel}, saisie par {name}",
		replaced: "remplacée par une nouvelle version",
		skipped: "sans suite",
		due_on: "à faire avant le {date}",
		within: "sous {days} jours",
		accept: "Accepter",
		refuse: "Refuser",
		record_approval: "Saisir son accord",
		record_refusal: "Saisir son refus",
		done: "C’est fait",
		save_approval: "Enregistrer son accord",
		save_refusal: "Enregistrer le refus",
		approval_of: "Accord de {name}",
		refusal_of: "Refus de {name}",
		accepting: "Vous acceptez la version {version} de « {name} ».",
		answer_for_other: "Notez la réponse que vous avez reçue. L’historique indiquera que c’est vous qui l’avez saisie.",
		received_by: "Réponse reçue par",
		comment: "Commentaire",
		refusal_reason: "Motif du refus",
		proof_optional: "Preuve (facultatif)",
		see_proof: "Voir la preuve",
		refused_question: "Ce document a été refusé. Que voulez-vous faire ?",
		ask_new_version: "Demander une nouvelle version",
		drop: "Abandonner",
		confirm_drop: "Abandonner « {name} » ? Le circuit s’arrête. Le document et son historique restent dans le projet.",
		version_resets: "Les validations déjà données portaient sur la version {version} : elles seront à redemander.",
		add_step: "Ajouter une étape",
		edit_step: "Modifier l’étape",
		remove_step: "Retirer l’étape",
		confirm_remove_step: "Retirer « {step} » de ce document ?",
		step_name: "Nom de l’étape",
		who_acts: "Qui agit",
		what_to_do: "Que fait-il ?",
		days: "Délai en jours",
		place: "Placer",
		before: "Avant « {step} »",
		at_the_end: "À la fin",
		change_reason: "Raison du changement",
		change_reason_hint: "Gardée dans l’historique. Seul ce document change.",
		history: "Historique ({count})",
		answer_received: "Réponse de {name}, reçue par {channel}.",
		comment_was: "Commentaire : {text}",
		reason_was: "Raison : {text}",
		events: {
			handed_over: "« {step} » : transmis à l’entreprise.",
			contractor_told: "E-mail envoyé à l’entreprise, à {email}.",
			contractor_not_told: "E-mail à l’entreprise non parti, à {email}.",
			notified: "E-mail envoyé au client, à {email} : « {step} ».",
			notice_failed: "E-mail au client non parti, à {email} : « {step} ».",
			version: "Version {version} déposée : {file}.",
			accepted: "« {step} » : accepté, version {version}.",
			completed: "« {step} » : fait.",
			refused: "« {step} » : refusé, version {version}.",
			restarted: "Nouvelle version demandée.",
			dropped: "Document abandonné.",
			step_added: "Étape ajoutée : « {step} ».",
			step_changed: "Étape modifiée : « {before} », maintenant « {step} ».",
			step_removed: "Étape retirée : « {step} »."
		},
		open: "Ouvrir",
		download: "Télécharger",
		no_preview: "Pas d’aperçu pour ce format : téléchargez le fichier.",
		document_types: "Types et circuits",
		document_types_help: "Le circuit proposé pour chaque type de document. Chaque document en reçoit une copie : un changement ici ne touche que les prochains.",
		new_type: "Nouveau type de document",
		edit_type: "Modifier le type",
		delete_type: "Supprimer le type",
		confirm_delete_type: "Supprimer « {label} » et son circuit ?",
		delete_short: "Supprimer",
		type_hint: "Par exemple : Compte rendu de chantier",
		comes_from: "Origine",
		from_office: "Votre équipe",
		from_contractor: "Une entreprise du projet",
		no_step: "Pas de circuit : ces documents sont seulement classés dans le projet, avec leurs versions.",
		move_up: "Monter",
		customer_untold: "Client non prévenu : {name}",
		told_on: "Prévenu par e-mail le {date}, à {email}.",
		not_told: "Client pas encore prévenu.",
		notice_failed: "L’e-mail à {email} n’est pas parti. Le document attend bien le client.",
		send_email: "Envoyer l’e-mail",
		send_again: "Renvoyer l’e-mail",
		email_sent: "E-mail envoyé.",
		access: {
			closed: "Ce client n’a pas accès au portail : il n’a pas été prévenu et ne peut pas répondre.",
			no_email: "Ce client n’a pas d’adresse e-mail valable : il ne peut ni être prévenu, ni se connecter.",
			deleted: "Ce client a été supprimé : choisissez un autre client dans le projet, ou changez cette étape."
		},
		handover_hint: "L’entreprise lira le nom de cette étape dans son portail. Par exemple : Bon pour accord.",
		hand_over: "Transmettre à l’entreprise",
		hand_over_text: "{contractor} sera prévenue par e-mail et lira votre accord dans son portail, pour la version {version} de « {name} ».",
		hand_over_alone: "{contractor} n’a pas d’accès au portail : transmettez-lui aussi vous-même votre accord pour la version {version} de « {name} ».",
		hand_over_terms: "Modalités",
		hand_over_terms_hint: "Facultatif : date de démarrage, acompte… L’entreprise lira ce texte.",
		ask_and_tell: "Demander et prévenir",
		message_for: "Message pour {name}",
		message_read: "L’entreprise lira ce texte dans son portail.",
		message_from_refusal: "Ce texte reprend le motif du refus. Adaptez-le : l’entreprise le lira.",
		tell_contractor: "Prévenir {name}",
		add_for_them: "Déposer à sa place",
		answers_in_portal: "L’entreprise répond dans son portail.",
		contractor_told_on: "Entreprise prévenue par e-mail le {date}.",
		contractor_not_told: "Entreprise pas encore prévenue.",
		contractor_notice_failed: "L’e-mail à l’entreprise n’est pas parti.",
		contractor_access: {
			none: "Cette entreprise n’a pas d’accès au portail : prévenez-la vous-même.",
			none_handover: "Cette entreprise n’a pas d’accès au portail : transmettez-lui votre accord vous-même.",
			off_project: "Cette entreprise a été retirée du projet : elle ne peut plus agir sur ce document.",
			off_project_handover: ""
		},
		access_title: "Accès au portail",
		access_help: "Avec un accès, un contact dépose les devis et factures de l’entreprise et suit leur état. Il voit les projets où elle est rattachée (nom, adresse, lot) et ses propres documents. Jamais les autres entreprises, le nom du client, ni vos commentaires.",
		access_states: {
			active: "Actif",
			invited: "Invité",
			expired: "Invitation périmée",
			cut: "Coupé"
		},
		last_seen: "dernière connexion le {date}",
		invited_until: "lien valable jusqu’au {date}",
		access_needs_email: "Ajoutez une adresse e-mail pour donner l’accès.",
		access_lost: "Changer cette adresse coupe l’accès au portail : il faudra inviter la nouvelle.",
		give_access: "Donner l’accès",
		invite_again: "Renvoyer l’invitation",
		send_invitation: "Envoyer l’invitation",
		give_access_text: "{name} recevra une invitation à {email} et choisira son mot de passe. Cette personne verra les projets et les documents de {contractor}, et pourra en déposer.",
		invitation_sent: "Invitation envoyée.",
		cut_access: "Couper l’accès",
		cut_access_text: "{name} sera déconnecté tout de suite et ne pourra plus entrer. Les documents déposés restent.",
		access_cut: "Accès coupé.",
		contractors_portal: {
			menu: "Menu du portail",
			sign_out: "Se déconnecter",
			title: "Espace entreprises",
			password: "Mot de passe",
			sign_in: "Se connecter",
			forgot: "Mot de passe oublié ?",
			no_access: "Pas encore d’accès ? Demandez une invitation à {company}.",
			forgot_title: "Mot de passe oublié",
			forgot_help: "Indiquez votre adresse : vous recevrez un lien pour choisir un nouveau mot de passe.",
			send_link: "Recevoir le lien",
			link_sent: "Si {email} a un accès, un e-mail vient de partir. Pensez à regarder dans les indésirables.",
			back_to_sign_in: "Retour à la connexion",
			go_to_sign_in: "Aller à la connexion",
			your_access: "Votre accès",
			choose: "{name}, choisissez le mot de passe de {email}.",
			password_hint: "12 caractères au moins.",
			once_more: "Le même, encore une fois",
			save_and_enter: "Enregistrer et me connecter",
			help: "Déposez vos devis et vos factures, et suivez leur état.",
			todo: "À faire par vous ({count})",
			nothing_todo: "Rien à faire pour le moment",
			nothing_help: "Un e-mail vous préviendra si {company} attend quelque chose de vous.",
			see_request: "Voir la demande",
			your_documents: "Vos documents",
			your_projects: "Vos projets",
			your_lot: "Votre lot",
			state: "État",
			no_project: "Aucun projet pour le moment. {company} vous y ajoutera.",
			states: {
				to_correct: "Nouvelle version demandée",
				to_answer: "Votre réponse est attendue",
				to_deposit: "Votre document est attendu",
				with_office: "Chez {company}",
				with_customer: "Chez le client",
				you_accepted: "Vous avez accepté",
				you_did: "Fait",
				finished: "Terminé",
				you_refused: "Vous avez refusé",
				dropped: "Sans suite"
			},
			correct_title: "Une nouvelle version est demandée",
			deposit_title: "Votre document est attendu",
			handed_over: "{label}, version {version}, transmis le {date}.",
			dropped: "Ce document est sans suite.",
			nothing_here: "Rien à faire de votre côté : un e-mail vous préviendra de la suite. Pour corriger ce fichier, contactez {company}.",
			added_on: "Déposé le",
			send: "Déposer",
			file_hint: "PDF, JPEG ou PNG, {max} Mo au plus.",
			final: "Une fois déposé, le document ne se modifie plus. {company} est prévenu.",
			sending: "Envoi en cours…",
			sent: "Document déposé. {company} est prévenu."
		},
		open_portal: "Donner l’accès et prévenir",
		open_portal_title: "Donner l’accès au portail",
		open_portal_text: "{name} pourra se connecter au portail avec {email} et choisira son mot de passe. Il y verra ses devis, ses factures et les documents qui lui sont transmis.",
		portal_opened: "Accès ouvert, e-mail envoyé.",
		edit_customer: "Compléter la fiche du client",
		in_portal: "dans son portail",
		answered_in_portal: "Réponse donnée dans le portail.",
		portal: {
			awaited_count: "Votre réponse est attendue ({count})",
			nothing_awaited: "Aucune réponse attendue",
			nothing_help: "Un e-mail vous préviendra quand un document attendra votre réponse.",
			handed_over: "transmis le {date}",
			answer_by: "réponse avant le {date}",
			read_and_answer: "Lire et répondre",
			your_answers: "Vos réponses",
			your_answer: "Votre réponse",
			accepted: "Accepté",
			refused: "Refusé",
			done: "Fait",
			your_answer_awaited: "Votre réponse est attendue",
			how_to_answer: "Lisez le document, puis acceptez ou refusez. {company} en sera prévenu.",
			how_to_confirm: "Lisez le document, puis confirmez quand c’est fait. {company} en sera prévenu.",
			you_accepted: "Vous avez accepté la version {version} le {date}.",
			you_refused: "Vous avez refusé la version {version} le {date}.",
			you_done: "Vous avez confirmé cette étape le {date}, version {version}.",
			recorded_by_office: "Réponse enregistrée pour vous par {company}.",
			after_refusal: "{company} revient vers vous. Si une nouvelle version est préparée, elle apparaîtra ici.",
			about: "À propos",
			handed_over_on: "Transmis le",
			answer_before: "Réponse avant le",
			accept_title: "Accepter ce document",
			refuse_title: "Refuser ce document",
			confirm_title: "Confirmer",
			i_accept: "J’ai lu cette version et je l’accepte.",
			tick_first: "Cochez la case pour confirmer votre accord.",
			what_to_change: "Que faut-il changer ?",
			what_is_kept: "Votre nom, la date et la version sont enregistrés. Pour changer d’avis ensuite, contactez {company}.",
			thanks: "Merci, votre réponse est enregistrée. {company} est prévenu."
		},
		errors: {
			bad_sign_in: "Adresse ou mot de passe incorrect.",
			too_many: "Trop d’essais. Attendez quelques minutes.",
			too_many_files: "Trop de fichiers déposés aujourd’hui. Réessayez demain.",
			dead_link: "Ce lien n’est plus valable. Demandez-en un nouveau avec « Mot de passe oublié ? ».",
			password_short: "12 caractères au moins.",
			password_long: "Trop long : 72 caractères au plus.",
			password_simple: "Trop simple : variez les caractères.",
			password_different: "Les deux mots de passe sont différents.",
			contractor_archived: "Entreprise archivée : désarchivez-la d’abord.",
			contact_no_email: "Ce contact n’a pas d’adresse e-mail valable.",
			already_active: "Ce contact a déjà un accès. Rechargez la page.",
			email_used: "Cette adresse a déjà un accès, pour un autre contact.",
			invitation_not_sent: "L’invitation n’est pas partie. Réessayez dans un moment.",
			contractor_answers: "L’entreprise répond elle-même, dans son portail.",
			contractor_not_reachable: "Cette entreprise ne peut pas être prévenue par le portail.",
			office_only: "Seule votre équipe transmet un accord à l’entreprise.",
			signed_out: "Votre session a expiré : reconnectez-vous.",
			customer_answers: "Le client répond lui-même, dans son portail.",
			customer_closed: "Ce client n’a pas accès au portail.",
			customer_no_email: "Ce client n’a pas d’adresse e-mail valable.",
			customer_deleted: "Ce client a été supprimé.",
			cannot_open_portal: "Vous n’avez pas le droit de modifier les clients.",
			just_notified: "Un e-mail vient de partir. Attendez une minute avant d’en renvoyer un.",
			fields: "Corrigez les champs signalés.",
			required: "À remplir.",
			invalid: "Valeur non valable.",
			too_long: "Trop long.",
			duplicate: "Existe déjà.",
			email: "Adresse e-mail non valable.",
			date: "Date non valable.",
			siret: "SIRET non valable : 14 chiffres, à recopier exactement. Laissez vide si vous ne l’avez pas.",
			option_in_use: "Cette entrée est utilisée : renommez-la plutôt.",
			number: "Nombre non valable.",
			file_type: "Format refusé, ou fichier qui n’est pas ce que dit son nom.",
			file_empty: "Fichier vide.",
			file_too_big: "Fichier trop lourd.",
			no_contractor: "Ce document n’a pas d’entreprise.",
			type_in_use: "Des documents utilisent ce type : renommez-le plutôt.",
			not_current: "Cette étape vient d’être traitée. Rechargez la page.",
			changed: "Une autre version vient d’être déposée. Rechargez la page.",
			step_locked: "Cette étape est déjà faite : elle ne se modifie plus.",
			not_running: "Ce circuit est arrêté ou terminé. Rechargez la page.",
			not_refused: "Ce document n’est plus refusé. Rechargez la page.",
			not_a_decision: "Cette étape ne se refuse pas.",
			version_expected: "Cette étape attend un fichier.",
			project_archived: "Projet archivé : désarchivez-le pour modifier ses documents.",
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
		main_contact: "Main contact",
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
		documents: "Documents",
		document: "Document",
		documents_help: "Every document of your projects, and who must act.",
		add_document: "Add a document",
		document_added: "Document added.",
		views: {
			mine: "For you to do",
			others: "Waiting for others",
			closed: "Finished and filed"
		},
		no_document: {
			mine: "Nothing is waiting for you.",
			others: "No document is waiting.",
			closed: "No finished or filed document.",
			project: "No document yet."
		},
		older: "Older",
		amount: "Amount incl. tax",
		amount_hint: "Correct it if it changed.",
		progress: "Progress",
		version: "Version",
		versions: "Versions",
		version_number: "Version {number}",
		shown: "shown",
		new_version: "New version",
		add_new_version: "Add the new version",
		document_type: "Document type",
		document_name: "Document name",
		document_name_hint: "For example: Structural work quote D-101",
		file: "File",
		file_hint: "PDF, image, Word, Excel or DWG/DXF drawing.",
		optional: "Optional",
		decimal_mark: ".",
		will_follow: "Steps: {steps}",
		will_be_filed: "No steps: the document will only be filed.",
		no_project: "Create a project first.",
		no_contractor_on_project: "This document comes from a contractor: add them to the project first.",
		document_states: {
			refused: "Refused, for you to decide",
			done: "Finished",
			dropped: "Dropped",
			filed: "Filed"
		},
		your_turn: "Your turn: {step}",
		waiting_for: "Waiting for {name}",
		late: "Late since {date}",
		actors: {
			office: "You",
			customer: "Customer",
			contractor: "Contractor"
		},
		actor_choices: {
			office: "You (your team)",
			customer: "The customer of the project",
			contractor: "The contractor of the document"
		},
		actions: {
			deposit: "Provides the document",
			decision: "Accepts or refuses",
			task: "Acts, then confirms",
			handover: "Hands the approval to the contractor"
		},
		channels: {
			email: "Email",
			letter: "Letter",
			phone: "Phone",
			in_person: "In person"
		},
		circuit: "Steps of this document",
		round: "Round {number}",
		filed_help: "Filed document, without steps: it is kept in the project with its versions, nobody has to approve it.",
		done_on: "done on {date}, version {version}",
		refused_on: "refused on {date}, version {version}",
		recorded_by: "answer received by {channel}, recorded by {name}",
		replaced: "replaced by a new version",
		skipped: "not carried out",
		due_on: "due by {date}",
		within: "within {days} days",
		accept: "Accept",
		refuse: "Refuse",
		record_approval: "Record their approval",
		record_refusal: "Record their refusal",
		done: "Done",
		save_approval: "Save their approval",
		save_refusal: "Save the refusal",
		approval_of: "Approval of {name}",
		refusal_of: "Refusal of {name}",
		accepting: "You accept version {version} of “{name}”.",
		answer_for_other: "Record the answer you received. The history will say that you recorded it.",
		received_by: "Answer received by",
		comment: "Comment",
		refusal_reason: "Reason for the refusal",
		proof_optional: "Evidence (optional)",
		see_proof: "See the evidence",
		refused_question: "This document was refused. What do you want to do?",
		ask_new_version: "Ask for a new version",
		drop: "Drop",
		confirm_drop: "Drop “{name}”? Its steps stop. The document and its history stay in the project.",
		version_resets: "The approvals given so far were for version {version}: they will be asked again.",
		add_step: "Add a step",
		edit_step: "Edit the step",
		remove_step: "Remove the step",
		confirm_remove_step: "Remove “{step}” from this document?",
		step_name: "Step name",
		who_acts: "Who acts",
		what_to_do: "What do they do?",
		days: "Days allowed",
		place: "Place",
		before: "Before “{step}”",
		at_the_end: "At the end",
		change_reason: "Reason for the change",
		change_reason_hint: "Kept in the history. Only this document changes.",
		history: "History ({count})",
		answer_received: "Answer of {name}, received by {channel}.",
		comment_was: "Comment: {text}",
		reason_was: "Reason: {text}",
		events: {
			handed_over: "“{step}”: handed over to the contractor.",
			contractor_told: "Email sent to the contractor, at {email}.",
			contractor_not_told: "Email to the contractor did not leave, at {email}.",
			notified: "Email sent to the customer, at {email}: “{step}”.",
			notice_failed: "Email to the customer did not leave, at {email}: “{step}”.",
			version: "Version {version} added: {file}.",
			accepted: "“{step}”: accepted, version {version}.",
			completed: "“{step}”: done.",
			refused: "“{step}”: refused, version {version}.",
			restarted: "New version asked for.",
			dropped: "Document dropped.",
			step_added: "Step added: “{step}”.",
			step_changed: "Step changed: “{before}”, now “{step}”.",
			step_removed: "Step removed: “{step}”."
		},
		open: "Open",
		download: "Download",
		no_preview: "No preview for this format: download the file.",
		document_types: "Types and steps",
		document_types_help: "The usual steps of each type of document. Each document gets its own copy: a change here only concerns the next ones.",
		new_type: "New document type",
		edit_type: "Edit the type",
		delete_type: "Delete the type",
		confirm_delete_type: "Delete “{label}” and its steps?",
		delete_short: "Delete",
		type_hint: "For example: Site report",
		comes_from: "Origin",
		from_office: "Your team",
		from_contractor: "A contractor of the project",
		no_step: "No steps: these documents are only filed in the project, with their versions.",
		move_up: "Move up",
		customer_untold: "Customer not told: {name}",
		told_on: "Told by email on {date}, at {email}.",
		not_told: "The customer has not been told yet.",
		notice_failed: "The email to {email} did not leave. The document does wait for the customer.",
		send_email: "Send the email",
		send_again: "Send the email again",
		email_sent: "Email sent.",
		access: {
			closed: "This customer has no access to the portal: they were not told and cannot answer.",
			no_email: "This customer has no valid email address: they can neither be told nor sign in.",
			deleted: "This customer was deleted: choose another one in the project, or change this step."
		},
		handover_hint: "The contractor reads the name of this step in their portal. For example: Approved to proceed.",
		hand_over: "Hand over to the contractor",
		hand_over_text: "{contractor} will be told by email and will read your approval in their portal, for version {version} of “{name}”.",
		hand_over_alone: "{contractor} has no access to the portal: also send them your approval yourself, for version {version} of “{name}”.",
		hand_over_terms: "Terms",
		hand_over_terms_hint: "Optional: start date, deposit… The contractor will read this text.",
		ask_and_tell: "Ask and tell them",
		message_for: "Message for {name}",
		message_read: "The contractor will read this text in their portal.",
		message_from_refusal: "This text repeats the reason for the refusal. Adapt it: the contractor will read it.",
		tell_contractor: "Tell {name}",
		add_for_them: "Add it for them",
		answers_in_portal: "The contractor answers in their portal.",
		contractor_told_on: "Contractor told by email on {date}.",
		contractor_not_told: "The contractor has not been told yet.",
		contractor_notice_failed: "The email to the contractor did not leave.",
		contractor_access: {
			none: "This contractor has no access to the portal: tell them yourself.",
			none_handover: "This contractor has no access to the portal: send them your approval yourself.",
			off_project: "This contractor was removed from the project: they can no longer act on this document.",
			off_project_handover: ""
		},
		access_title: "Portal access",
		access_help: "With an access, a contact sends the contractor’s quotes and invoices and follows them. They see the projects the contractor works on (name, address, work package) and their own documents. Never the other contractors, the customer’s name, nor your comments.",
		access_states: {
			active: "Active",
			invited: "Invited",
			expired: "Invitation expired",
			cut: "Cut"
		},
		last_seen: "last sign-in on {date}",
		invited_until: "link valid until {date}",
		access_needs_email: "Add an email address to give access.",
		access_lost: "Changing this address cuts the portal access: the new one will need an invitation.",
		give_access: "Give access",
		invite_again: "Send the invitation again",
		send_invitation: "Send the invitation",
		give_access_text: "{name} will receive an invitation at {email} and will choose a password. They will see the projects and documents of {contractor}, and will be able to add some.",
		invitation_sent: "Invitation sent.",
		cut_access: "Cut the access",
		cut_access_text: "{name} will be signed out at once and will no longer be able to enter. The documents they added stay.",
		access_cut: "Access cut.",
		contractors_portal: {
			menu: "Portal menu",
			sign_out: "Sign out",
			title: "Contractors’ portal",
			password: "Password",
			sign_in: "Sign in",
			forgot: "Forgot your password?",
			no_access: "No access yet? Ask {company} for an invitation.",
			forgot_title: "Forgotten password",
			forgot_help: "Enter your address: you will receive a link to choose a new password.",
			send_link: "Send me the link",
			link_sent: "If {email} has an access, an email has just left. Remember to check your spam folder.",
			back_to_sign_in: "Back to sign in",
			go_to_sign_in: "Go to sign in",
			your_access: "Your access",
			choose: "{name}, choose the password for {email}.",
			password_hint: "At least 12 characters.",
			once_more: "The same, once more",
			save_and_enter: "Save and sign in",
			help: "Send your quotes and invoices, and follow them.",
			todo: "For you to do ({count})",
			nothing_todo: "Nothing to do for now",
			nothing_help: "An email will tell you if {company} needs something from you.",
			see_request: "See the request",
			your_documents: "Your documents",
			your_projects: "Your projects",
			your_lot: "Your work package",
			state: "Status",
			no_project: "No project yet. {company} will add you to one.",
			states: {
				to_correct: "New version requested",
				to_answer: "Your answer is awaited",
				to_deposit: "Your document is awaited",
				with_office: "With {company}",
				with_customer: "With the customer",
				you_accepted: "You accepted",
				you_did: "Done",
				finished: "Finished",
				you_refused: "You refused",
				dropped: "Closed"
			},
			correct_title: "A new version is requested",
			deposit_title: "Your document is awaited",
			handed_over: "{label}, version {version}, sent on {date}.",
			dropped: "This document goes no further.",
			nothing_here: "Nothing for you to do: an email will tell you what comes next. To correct this file, contact {company}.",
			added_on: "Added on",
			send: "Send",
			file_hint: "PDF, JPEG or PNG, up to {max} MB.",
			final: "Once sent, the document can no longer change. {company} will be told.",
			sending: "Sending…",
			sent: "Document sent. {company} has been told."
		},
		open_portal: "Give access and tell them",
		open_portal_title: "Give access to the portal",
		open_portal_text: "{name} will be able to sign in to the portal with {email} and will choose a password. They will see their estimates, their invoices and the documents handed over to them.",
		portal_opened: "Access given, email sent.",
		edit_customer: "Complete the customer’s record",
		in_portal: "in their portal",
		answered_in_portal: "Answered in the portal.",
		portal: {
			awaited_count: "Your answer is awaited ({count})",
			nothing_awaited: "No answer awaited",
			nothing_help: "An email will tell you when a document awaits your answer.",
			handed_over: "handed over on {date}",
			answer_by: "answer by {date}",
			read_and_answer: "Read and answer",
			your_answers: "Your answers",
			your_answer: "Your answer",
			accepted: "Accepted",
			refused: "Refused",
			done: "Done",
			your_answer_awaited: "Your answer is awaited",
			how_to_answer: "Read the document, then accept or refuse it. {company} will be told.",
			how_to_confirm: "Read the document, then confirm once it is done. {company} will be told.",
			you_accepted: "You accepted version {version} on {date}.",
			you_refused: "You refused version {version} on {date}.",
			you_done: "You confirmed this step on {date}, version {version}.",
			recorded_by_office: "Answer recorded for you by {company}.",
			after_refusal: "{company} will come back to you. If a new version is prepared, it will appear here.",
			about: "About",
			handed_over_on: "Handed over on",
			answer_before: "Answer by",
			accept_title: "Accept this document",
			refuse_title: "Refuse this document",
			confirm_title: "Confirm",
			i_accept: "I have read this version and I accept it.",
			tick_first: "Tick the box to confirm that you accept.",
			what_to_change: "What should change?",
			what_is_kept: "Your name, the date and the version are recorded. To change your mind later, contact {company}.",
			thanks: "Thank you, your answer is recorded. {company} has been told."
		},
		errors: {
			bad_sign_in: "Wrong address or password.",
			too_many: "Too many attempts. Wait a few minutes.",
			too_many_files: "Too many files sent today. Try again tomorrow.",
			dead_link: "This link is no longer valid. Ask for another with “Forgot your password?”.",
			password_short: "At least 12 characters.",
			password_long: "Too long: 72 characters at most.",
			password_simple: "Too simple: use more different characters.",
			password_different: "The two passwords are different.",
			contractor_archived: "Archived contractor: restore them first.",
			contact_no_email: "This contact has no valid email address.",
			already_active: "This contact already has an access. Reload the page.",
			email_used: "This address already has an access, for another contact.",
			invitation_not_sent: "The invitation did not leave. Try again in a moment.",
			contractor_answers: "The contractor answers in their portal.",
			contractor_not_reachable: "This contractor cannot be told through the portal.",
			office_only: "Only your team hands an approval to the contractor.",
			signed_out: "Your session has expired: sign in again.",
			customer_answers: "The customer answers in their portal.",
			customer_closed: "This customer has no access to the portal.",
			customer_no_email: "This customer has no valid email address.",
			customer_deleted: "This customer was deleted.",
			cannot_open_portal: "You may not edit customers.",
			just_notified: "An email has just left. Wait a minute before sending another.",
			fields: "Please correct the fields below.",
			required: "Required.",
			invalid: "Invalid value.",
			too_long: "Too long.",
			duplicate: "Already exists.",
			email: "Invalid email address.",
			date: "Invalid date.",
			siret: "Invalid SIRET: 14 digits, copied exactly. Leave it empty if you do not have it.",
			option_in_use: "This entry is in use: rename it instead.",
			number: "Invalid number.",
			file_type: "Format not accepted, or file that is not what its name says.",
			file_empty: "Empty file.",
			file_too_big: "File too large.",
			no_contractor: "This document has no contractor.",
			type_in_use: "Documents use this type: rename it instead.",
			not_current: "This step has just been handled. Reload the page.",
			changed: "Another version has just been added. Reload the page.",
			step_locked: "This step is already done: it can no longer change.",
			not_running: "These steps are stopped or finished. Reload the page.",
			not_refused: "This document is no longer refused. Reload the page.",
			not_a_decision: "This step cannot be refused.",
			version_expected: "This step waits for a file.",
			project_archived: "Archived project: restore it to change its documents.",
			contractor_on_open_project: "This contractor works on an open project: remove them from it first.",
			forbidden: "You cannot access this page.",
			not_found: "Not found.",
			network: "The action failed. Please try again."
		}
	} }
}, ni = /^\/[^/]+\/customer\/documents(\/\d+)?\/?$/;
function ri(e, t, n, r = window.location.pathname) {
	let i = e.getRoutes().find((e) => e.name === "customer-portal.dashboard");
	if (!i) return !1;
	let a = e.resolve({
		name: i.name,
		params: { company: "x" }
	}).matched[0];
	e.addRoute({
		path: "/:company/customer",
		component: a.components.default,
		meta: { isCustomerPortal: !0 },
		children: n.map(([e, n], r) => ({
			path: e,
			name: `${t}.portal.${r}`,
			component: n,
			props: !0
		}))
	});
	let o = ni.test(r) ? r : null;
	return e.afterEach((n, r) => {
		if (String(n.name).startsWith(`${t}.portal.`) && (o = null), o && n.name === "customer-portal.dashboard" && r.name === "customer-portal.login") {
			let t = o;
			o = null, e.replace(t);
		}
	}), !0;
}
// Modules/BuildingProjects/resources/js/PortalAnswerDialog.vue
var ii = { class: "bpr-fields" }, ai = {
	key: 0,
	class: "bpr-wide"
}, oi = { class: "bpr-check" }, si = ["aria-invalid", "aria-describedby"], ci = {
	key: 0,
	id: "bpr-unread",
	class: "bpr-error",
	role: "alert"
}, li = { class: "bpr-quiet" }, ui = {
	__name: "PortalAnswerDialog",
	props: {
		host: {
			type: Object,
			required: !0
		},
		document: {
			type: Object,
			required: !0
		},
		office: {
			type: String,
			required: !0
		},
		url: {
			type: String,
			required: !0
		},
		refusing: Boolean
	},
	emits: ["close", "saved"],
	setup(e, { emit: t }) {
		let o = e, l = t, u = o.document.pending.action === "task", d = y(!1), f = y(!1), p = y(""), { busy: m, error: h, errors: g, submit: v } = K();
		async function b() {
			if (f.value = !o.refusing && !u && !d.value, f.value) return;
			let { step: e, version: t } = o.document.pending, n;
			await v(async () => {
				({data: n} = await o.host.client.post(`${o.url}/${o.refusing ? "refuse" : "accept"}`, {
					step: e,
					version: t,
					comment: p.value
				}));
			}) && l("saved", n);
		}
		return (t, o) => (_(), n(R, {
			host: e.host,
			title: e.host.t(e.refusing ? "portal.refuse_title" : u ? "portal.confirm_title" : "portal.accept_title"),
			"submit-label": e.host.t(e.refusing ? "refuse" : u ? "done" : "accept"),
			busy: w(m),
			error: w(h),
			onClose: o[2] ||= (e) => t.$emit("close", !!w(h)),
			onSubmit: b
		}, {
			default: A(() => [
				a("p", null, [a("strong", null, C(e.document.name), 1), s(", " + C([e.host.t("version_number", { number: e.document.pending.version }).toLowerCase(), w(Q)(e.document.amount, e.document.currency, e.host.t("locale"))].filter(Boolean).join(", ")), 1)]),
				a("div", ii, [!e.refusing && !u ? (_(), i("div", ai, [a("label", oi, [j(a("input", {
					"onUpdate:modelValue": o[0] ||= (e) => d.value = e,
					type: "checkbox",
					"aria-invalid": f.value ? "true" : void 0,
					"aria-describedby": f.value ? "bpr-unread" : void 0
				}, null, 8, si), [[T, d.value]]), s(C(e.host.t("portal.i_accept")), 1)]), f.value ? (_(), i("p", ci, C(e.host.t("portal.tick_first")), 1)) : r("", !0)])) : r("", !0), c(B, {
					modelValue: p.value,
					"onUpdate:modelValue": o[1] ||= (e) => p.value = e,
					host: e.host,
					type: "textarea",
					label: e.host.t(e.refusing ? "portal.what_to_change" : "comment"),
					hint: e.refusing ? "" : e.host.t("optional"),
					error: w(g).comment,
					required: e.refusing,
					wide: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"hint",
					"error",
					"required"
				])]),
				a("p", li, C(e.host.t("portal.what_is_kept", { company: e.office })), 1)
			]),
			_: 1
		}, 8, [
			"host",
			"title",
			"submit-label",
			"busy",
			"error"
		]));
	}
}, di = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, fi = {
	key: 1,
	class: "bpr-quiet"
}, pi = { class: "bpr" }, mi = {
	key: 0,
	class: "bpr-notice bpr-blue"
}, hi = { class: "bpr-pills" }, gi = { key: 0 }, _i = {
	key: 1,
	class: "bpr-comment"
}, vi = { key: 2 }, yi = { class: "bpr-two" }, bi = { class: "bpr-card bpr-pad" }, xi = { class: "bpr-card bpr-pad" }, Si = { class: "bpr-pills" }, Ci = ["aria-pressed", "onClick"], wi = {
	__name: "PortalDocumentPage",
	props: {
		host: {
			type: Object,
			required: !0
		},
		company: {
			type: String,
			required: !0
		},
		id: {
			type: String,
			required: !0
		}
	},
	setup(o) {
		let l = o, u = `${ae(l.company)}/${l.id}`, d = l.host.t("locale"), f = y(null), m = y(""), h = y(""), v = y(""), x = y(null), T = t(() => f.value.pending?.action === "task"), E = t(() => f.value.versions.find((e) => e.number === x.value) ?? f.value.versions[0]), D = t(() => (f.value.pending ? f.value.answers.filter((e) => e.state === "refused") : f.value.answers).slice(0, 1));
		function O(e) {
			f.value = e.document, m.value = e.company, x.value = null;
		}
		async function k() {
			try {
				O((await l.host.client.get(u)).data);
			} catch (e) {
				h.value = G(e).general;
			}
		}
		function j(e) {
			v.value = "", e && k();
		}
		function M(e) {
			v.value = "", O(e), l.host.notify("success", l.host.t("portal.thanks", { company: m.value })), window.scrollTo(0, 0);
		}
		return g(k), (t, l) => {
			let g = S("router-link"), y = S("BasePageHeader"), O = S("BasePage");
			return _(), n(O, null, {
				default: A(() => [c(g, {
					class: "bpr-back",
					to: `/${o.company}/customer/documents`
				}, {
					default: A(() => [s("← " + C(o.host.t("documents")), 1)]),
					_: 1
				}, 8, ["to"]), h.value ? (_(), i("p", di, C(o.host.error(h.value)), 1)) : f.value ? (_(), i(e, { key: 2 }, [
					c(y, { title: f.value.name }, null, 8, ["title"]),
					a("div", pi, [
						f.value.pending ? (_(), i("section", mi, [
							a("h2", null, C(o.host.t("portal.your_answer_awaited")), 1),
							a("p", null, C(o.host.t(T.value ? "portal.how_to_confirm" : "portal.how_to_answer", { company: m.value })), 1),
							a("div", hi, [a("button", {
								type: "button",
								class: "bpr-btn bpr-primary",
								onClick: l[0] ||= (e) => v.value = "accept"
							}, C(o.host.t(T.value ? "done" : "accept")), 1), T.value ? r("", !0) : (_(), i("button", {
								key: 0,
								type: "button",
								class: "bpr-btn",
								onClick: l[1] ||= (e) => v.value = "refuse"
							}, C(o.host.t("refuse")), 1))])
						])) : r("", !0),
						(_(!0), i(e, null, b(D.value, (e) => (_(), i("div", {
							key: e.id,
							class: p(["bpr-notice", `bpr-${w(Z)(e).tone}`])
						}, [
							a("p", null, [a("strong", null, C(o.host.t(`portal.you_${w(Z)(e).key}`, {
								version: e.version,
								date: w(W)(e.at, w(d))
							})), 1)]),
							e.own ? r("", !0) : (_(), i("p", gi, C(o.host.t("portal.recorded_by_office", { company: m.value })), 1)),
							e.comment ? (_(), i("p", _i, C(e.comment), 1)) : r("", !0),
							e.state === "refused" && !f.value.pending ? (_(), i("p", vi, C(o.host.t("portal.after_refusal", { company: m.value })), 1)) : r("", !0)
						], 2))), 128)),
						a("div", yi, [a("section", bi, [a("h2", null, C(o.host.t("version_number", { number: E.value.number })), 1), c(Cn, {
							host: o.host,
							base: u,
							version: E.value
						}, null, 8, ["host", "version"])]), a("section", xi, [
							a("h2", null, C(o.host.t("portal.about")), 1),
							a("dl", null, [
								a("dt", null, C(o.host.t("project")), 1),
								a("dd", null, C(f.value.project), 1),
								a("dt", null, C(o.host.t("type")), 1),
								a("dd", null, C(f.value.type), 1),
								f.value.contractor ? (_(), i(e, { key: 0 }, [a("dt", null, C(o.host.t("contractor")), 1), a("dd", null, C(f.value.contractor), 1)], 64)) : r("", !0),
								E.value.amount === null ? r("", !0) : (_(), i(e, { key: 1 }, [a("dt", null, C(o.host.t("amount")), 1), a("dd", null, C(w(Q)(E.value.amount, f.value.currency, w(d))), 1)], 64)),
								f.value.pending ? (_(), i(e, { key: 2 }, [a("dt", null, C(o.host.t("portal.handed_over_on")), 1), a("dd", null, C(w(U)(f.value.pending.since, w(d))), 1)], 64)) : r("", !0),
								f.value.pending?.due_on ? (_(), i(e, { key: 3 }, [a("dt", null, C(o.host.t("portal.answer_before")), 1), a("dd", null, C(w(U)(f.value.pending.due_on, w(d))), 1)], 64)) : r("", !0)
							]),
							f.value.versions.length > 1 ? (_(), i(e, { key: 0 }, [a("h3", null, C(o.host.t("versions")), 1), a("div", Si, [(_(!0), i(e, null, b(f.value.versions, (e) => (_(), i("button", {
								key: e.number,
								type: "button",
								class: "bpr-link",
								"aria-pressed": e.number === E.value.number,
								onClick: (t) => x.value = e.number
							}, C(o.host.t("version_number", { number: e.number })), 9, Ci))), 128))])], 64)) : r("", !0)
						])])
					]),
					v.value ? (_(), n(ui, {
						key: 0,
						host: o.host,
						document: f.value,
						office: m.value,
						url: u,
						refusing: v.value === "refuse",
						onClose: j,
						onSaved: M
					}, null, 8, [
						"host",
						"document",
						"office",
						"refusing"
					])) : r("", !0)
				], 64)) : (_(), i("p", fi, C(o.host.t("loading")), 1))]),
				_: 1
			});
		};
	}
}, Ti = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, Ei = {
	key: 1,
	class: "bpr-quiet"
}, Di = {
	key: 2,
	class: "bpr"
}, Oi = {
	key: 0,
	class: "bpr-card bpr-pad bpr-quiet"
}, ki = { class: "bpr-card" }, Ai = ["data-label"], ji = ["data-label"], Mi = { key: 1 }, Ni = {
	__name: "PortalDocumentsPage",
	props: {
		host: {
			type: Object,
			required: !0
		},
		company: {
			type: String,
			required: !0
		}
	},
	setup(o) {
		let l = o, u = `/${l.company}/customer/documents`, d = l.host.t("locale"), f = y(null), m = y(""), h = t(() => f.value.filter((e) => e.pending)), v = t(() => f.value.filter((e) => !e.pending && e.answer));
		return g(async () => {
			try {
				f.value = (await l.host.client.get(ae(l.company))).data.documents;
			} catch (e) {
				m.value = G(e).general;
			}
		}), (t, l) => {
			let g = S("BasePageHeader"), y = S("router-link"), x = S("BasePage");
			return _(), n(x, null, {
				default: A(() => [c(g, { title: o.host.t("documents") }, null, 8, ["title"]), m.value ? (_(), i("p", Ti, C(o.host.error(m.value)), 1)) : f.value ? (_(), i("div", Di, [
					a("h2", null, C(h.value.length ? o.host.t("portal.awaited_count", { count: h.value.length }) : o.host.t("portal.nothing_awaited")), 1),
					h.value.length ? r("", !0) : (_(), i("p", Oi, C(o.host.t("portal.nothing_help")), 1)),
					(_(!0), i(e, null, b(h.value, (t) => (_(), i("article", {
						key: t.id,
						class: "bpr-card bpr-pad bpr-awaited"
					}, [a("div", null, [
						a("h3", null, C(t.name), 1),
						a("p", null, C([
							t.type,
							t.contractor,
							w(Q)(t.amount, t.currency, w(d))
						].filter(Boolean).join(" · ")), 1),
						a("p", null, [s(C(t.project) + " · " + C(o.host.t("portal.handed_over", { date: w(U)(t.pending.since, w(d)) })), 1), t.pending.due_on ? (_(), i(e, { key: 0 }, [s(" · " + C(o.host.t("portal.answer_by", { date: w(U)(t.pending.due_on, w(d)) })), 1)], 64)) : r("", !0)])
					]), c(y, {
						class: "bpr-btn bpr-primary",
						to: `${u}/${t.id}`,
						"aria-label": `${o.host.t("portal.read_and_answer")} : ${t.name}`
					}, {
						default: A(() => [s(C(o.host.t("portal.read_and_answer")), 1)]),
						_: 1
					}, 8, ["to", "aria-label"])]))), 128)),
					v.value.length ? (_(), i(e, { key: 1 }, [a("h2", null, C(o.host.t("portal.your_answers")), 1), a("section", ki, [a("table", null, [a("thead", null, [a("tr", null, [
						a("th", null, C(o.host.t("document")), 1),
						a("th", null, C(o.host.t("project")), 1),
						a("th", null, C(o.host.t("amount")), 1),
						a("th", null, C(o.host.t("portal.your_answer")), 1)
					])]), a("tbody", null, [(_(!0), i(e, null, b(v.value, (e) => (_(), i("tr", { key: e.id }, [
						a("td", null, [c(y, { to: `${u}/${e.id}` }, {
							default: A(() => [s(C(e.name), 1)]),
							_: 2
						}, 1032, ["to"]), a("small", null, C([e.type, e.contractor].filter(Boolean).join(" · ")), 1)]),
						a("td", { "data-label": o.host.t("project") }, C(e.project), 9, Ai),
						e.amount === null ? (_(), i("td", Mi)) : (_(), i("td", {
							key: 0,
							"data-label": o.host.t("amount")
						}, C(w(Q)(e.amount, e.currency, w(d))), 9, ji)),
						a("td", null, [a("span", { class: p(["bpr-pill", `bpr-${w(Z)(e.answer).tone}`]) }, C(o.host.t(w(Z)(e.answer).text)), 3), a("small", null, C(w(W)(e.answer.at, w(d))), 1)])
					]))), 128))])])])], 64)) : r("", !0)
				])) : (_(), i("p", Ei, C(o.host.t("loading")), 1))]),
				_: 1
			});
		};
	}
}, Pi = {
	key: 0,
	class: "bpr-notice bpr-amber"
}, Fi = { class: "bpr-fields" }, Ii = {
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
		let s = e, l = o, u = v({
			contractor_id: null,
			label: ""
		}), d = y(null), f = y(!1), p = y(""), m = y({}), h = t(() => (d.value ?? []).map((e) => ({
			id: e.id,
			label: `${e.name} (${e.trade.label}, ${s.host.t("insurance").toLowerCase()} : ${s.host.t(`insurance_states.${e.insurance_status}`).toLowerCase()})`
		})));
		g(async () => {
			try {
				d.value = (await s.host.client.get(`${V}/contractors`)).data.contractors;
			} catch (e) {
				p.value = G(e).general;
			}
		});
		async function b() {
			f.value = !0, p.value = "", m.value = {};
			try {
				let { data: e } = await s.host.client.post(`${V}/projects/${s.projectId}/lots`, u);
				s.host.notify("success", s.host.t("saved")), l("saved", e.project);
			} catch (e) {
				({fields: m.value, general: p.value} = G(e));
			} finally {
				f.value = !1;
			}
		}
		return (t, o) => (_(), n(R, {
			host: e.host,
			title: e.host.t("add_contractor"),
			"submit-label": e.host.t("add"),
			busy: f.value,
			ready: d.value !== null,
			error: p.value,
			onClose: o[2] ||= (e) => t.$emit("close"),
			onSubmit: b
		}, {
			default: A(() => [d.value?.length === 0 ? (_(), i("p", Pi, C(e.host.t("no_contractor")), 1)) : r("", !0), a("div", Fi, [c(J, {
				modelValue: u.contractor_id,
				"onUpdate:modelValue": o[0] ||= (e) => u.contractor_id = e,
				host: e.host,
				label: e.host.t("contractor"),
				options: h.value,
				error: m.value.contractor_id,
				required: "",
				wide: ""
			}, null, 8, [
				"modelValue",
				"host",
				"label",
				"options",
				"error"
			]), c(B, {
				modelValue: u.label,
				"onUpdate:modelValue": o[1] ||= (e) => u.label = e,
				host: e.host,
				label: e.host.t("lot"),
				hint: e.host.t("lot_hint"),
				error: m.value.label,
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
}, Li = { class: "bpr-card" }, Ri = { class: "bpr-card-head" }, zi = {
	key: 0,
	class: "bpr-empty",
	role: "alert"
}, Bi = {
	key: 1,
	class: "bpr-empty"
}, Vi = {
	key: 2,
	class: "bpr-empty"
}, Hi = {
	__name: "ProjectDocuments",
	props: {
		host: {
			type: Object,
			required: !0
		},
		project: {
			type: Object,
			required: !0
		}
	},
	setup(e) {
		let t = e, o = y(null), s = y(""), c = y(!1);
		return g(async () => {
			try {
				o.value = (await t.host.client.get(`${V}/documents`, { params: { project_id: t.project.id } })).data.documents;
			} catch (e) {
				s.value = G(e).general;
			}
		}), (t, l) => (_(), i("section", Li, [
			a("div", Ri, [a("h2", null, C(e.host.t("documents")), 1), e.project.archived ? r("", !0) : (_(), i("button", {
				key: 0,
				type: "button",
				class: "bpr-btn",
				onClick: l[0] ||= (e) => c.value = !0
			}, C(e.host.t("add_document")), 1))]),
			s.value ? (_(), i("p", zi, C(e.host.error(s.value)), 1)) : o.value === null ? (_(), i("p", Bi, C(e.host.t("loading")), 1)) : o.value.length === 0 ? (_(), i("p", Vi, C(e.host.t("no_document.project")), 1)) : (_(), n(Er, {
				key: 3,
				host: e.host,
				documents: o.value
			}, null, 8, ["host", "documents"])),
			c.value ? (_(), n(br, {
				key: 4,
				host: e.host,
				project: e.project,
				onClose: l[1] ||= (e) => c.value = !1,
				onSaved: l[2] ||= (t) => e.host.go(`documents/${t.id}`)
			}, null, 8, ["host", "project"])) : r("", !0)
		]));
	}
}, Ui = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, Wi = {
	key: 1,
	class: "bpr-quiet"
}, Gi = { class: "bpr-pills" }, Ki = {
	key: 0,
	class: "bpr-pill bpr-grey"
}, qi = { class: "bpr" }, Ji = {
	key: 0,
	class: "bpr-notice bpr-red"
}, Yi = { class: "bpr-two" }, Xi = { class: "bpr-card" }, Zi = { class: "bpr-card-head" }, Qi = {
	key: 0,
	class: "bpr-empty"
}, $i = { key: 1 }, ea = { key: 0 }, ta = { class: "bpr-hidden" }, na = ["data-label"], ra = { key: 0 }, ia = ["aria-label", "onClick"], aa = { class: "bpr-card bpr-pad" }, oa = {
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
	setup(o) {
		let l = o, u = y(null), d = y(""), f = y(!1), p = y(!1), m = y(null), h = y(!1), v = `${V}/projects/${l.id}`, x = t(() => [...new Set(u.value.lots.filter((e) => e.contractor.insurance_status === "expired").map((e) => e.contractor.name))].join(", "));
		g(async () => {
			try {
				u.value = (await l.host.client.get(v)).data.project;
			} catch (e) {
				d.value = G(e).general;
			}
		});
		async function T() {
			u.value = (await l.host.client.delete(`${v}/lots/${m.value.id}`)).data.project, l.host.notify("success", l.host.t("done_removed"));
		}
		async function E() {
			await l.host.client.post(`${v}/archive`), l.host.notify("success", l.host.t("done_archived")), l.host.go("projects");
		}
		async function D() {
			try {
				await l.host.client.post(`${v}/restore`), u.value.archived = !1, l.host.notify("success", l.host.t("done_restored"));
			} catch (e) {
				l.host.notify("error", l.host.error(G(e).general));
			}
		}
		return (t, l) => {
			let g = S("router-link"), v = S("BasePageHeader"), y = S("BasePage");
			return _(), n(y, null, {
				default: A(() => [c(g, {
					class: "bpr-back",
					to: `${w(H)}/projects`
				}, {
					default: A(() => [s("← " + C(o.host.t("back_projects")), 1)]),
					_: 1
				}, 8, ["to"]), d.value ? (_(), i("p", Ui, C(o.host.error(d.value)), 1)) : u.value ? (_(), i(e, { key: 2 }, [
					c(v, { title: u.value.name }, {
						actions: A(() => [u.value.archived ? (_(), i("button", {
							key: 0,
							type: "button",
							class: "bpr-btn",
							onClick: D
						}, C(o.host.t("restore")), 1)) : (_(), i(e, { key: 1 }, [a("button", {
							type: "button",
							class: "bpr-btn",
							onClick: l[0] ||= (e) => h.value = !0
						}, C(o.host.t("archive")), 1), a("button", {
							type: "button",
							class: "bpr-btn bpr-primary",
							onClick: l[1] ||= (e) => f.value = !0
						}, C(o.host.t("edit")), 1)], 64))]),
						default: A(() => [a("div", Gi, [c(Y, {
							host: o.host,
							kind: "phases",
							value: u.value.phase
						}, null, 8, ["host", "value"]), u.value.archived ? (_(), i("span", Ki, C(o.host.t("archived")), 1)) : r("", !0)])]),
						_: 1
					}, 8, ["title"]),
					a("div", qi, [
						x.value ? (_(), i("p", Ji, C(o.host.t("project_expired", { names: x.value })), 1)) : r("", !0),
						a("div", Yi, [a("section", Xi, [a("div", Zi, [a("h2", null, C(o.host.t("project_contractors")), 1), u.value.archived ? r("", !0) : (_(), i("button", {
							key: 0,
							type: "button",
							class: "bpr-btn",
							onClick: l[2] ||= (e) => p.value = !0
						}, C(o.host.t("add_contractor")), 1))]), u.value.lots.length === 0 ? (_(), i("p", Qi, C(o.host.t("no_lot")), 1)) : (_(), i("table", $i, [a("thead", null, [a("tr", null, [
							a("th", null, C(o.host.t("lot")), 1),
							a("th", null, C(o.host.t("contractor")), 1),
							a("th", null, C(o.host.t("insurance")), 1),
							u.value.archived ? r("", !0) : (_(), i("th", ea, [a("span", ta, C(o.host.t("remove")), 1)]))
						])]), a("tbody", null, [(_(!0), i(e, null, b(u.value.lots, (e) => (_(), i("tr", { key: e.id }, [
							a("td", null, [a("strong", null, C(e.label), 1)]),
							a("td", null, [c(g, { to: `${w(H)}/contractors/${e.contractor.id}` }, {
								default: A(() => [s(C(e.contractor.name), 1)]),
								_: 2
							}, 1032, ["to"]), a("small", null, C(e.contractor.contact?.phone), 1)]),
							a("td", { "data-label": o.host.t("insurance") }, [c(Y, {
								host: o.host,
								kind: "insurance_states",
								value: e.contractor.insurance_status
							}, null, 8, ["host", "value"])], 8, na),
							u.value.archived ? r("", !0) : (_(), i("td", ra, [a("button", {
								type: "button",
								class: "bpr-link",
								"aria-label": o.host.t("remove_named", { name: `${e.contractor.name}, ${e.label}` }),
								onClick: (t) => m.value = e
							}, C(o.host.t("remove")), 9, ia)]))
						]))), 128))])]))]), a("section", aa, [a("h2", null, C(o.host.t("project")), 1), a("dl", null, [
							a("dt", null, C(o.host.t("customer")), 1),
							a("dd", null, [u.value.customer.exists ? (_(), n(g, {
								key: 0,
								to: `/admin/customers/${u.value.customer.id}/view`
							}, {
								default: A(() => [s(C(u.value.customer.name), 1)]),
								_: 1
							}, 8, ["to"])) : (_(), i(e, { key: 1 }, [s(C(u.value.customer.name) + " (" + C(o.host.t("customer_deleted")) + ")", 1)], 64))]),
							a("dt", null, C(o.host.t("address")), 1),
							a("dd", null, C(u.value.address || o.host.t("to_fill")), 1),
							a("dt", null, C(o.host.t("starts_on")), 1),
							a("dd", null, C(w(U)(u.value.starts_on, o.host.t("locale")) || o.host.t("not_set")), 1)
						])])]),
						c(Hi, {
							host: o.host,
							project: u.value
						}, null, 8, ["host", "project"])
					]),
					f.value ? (_(), n(Ot, {
						key: 0,
						host: o.host,
						project: u.value,
						onClose: l[3] ||= (e) => f.value = !1,
						onSaved: l[4] ||= (e) => {
							u.value = e, f.value = !1;
						}
					}, null, 8, ["host", "project"])) : r("", !0),
					p.value ? (_(), n(Ii, {
						key: 1,
						host: o.host,
						"project-id": u.value.id,
						onClose: l[5] ||= (e) => p.value = !1,
						onSaved: l[6] ||= (e) => {
							u.value = e, p.value = !1;
						}
					}, null, 8, ["host", "project-id"])) : r("", !0),
					m.value ? (_(), n(q, {
						key: 2,
						host: o.host,
						title: o.host.t("confirm_remove_title"),
						text: o.host.t("confirm_remove", {
							name: m.value.contractor.name,
							lot: m.value.label
						}),
						"submit-label": o.host.t("remove"),
						action: T,
						onClose: l[7] ||= (e) => m.value = null
					}, null, 8, [
						"host",
						"title",
						"text",
						"submit-label"
					])) : r("", !0),
					h.value ? (_(), n(q, {
						key: 3,
						host: o.host,
						title: o.host.t("archive"),
						text: o.host.t("confirm_archive_project", { name: u.value.name }),
						"submit-label": o.host.t("archive"),
						action: E,
						onClose: l[8] ||= (e) => h.value = !1
					}, null, 8, [
						"host",
						"title",
						"text",
						"submit-label"
					])) : r("", !0)
				], 64)) : (_(), i("p", Wi, C(o.host.t("loading")), 1))]),
				_: 1
			});
		};
	}
}, sa = { class: "bpr" }, ca = { class: "bpr-tools" }, la = ["placeholder", "aria-label"], ua = ["aria-label"], da = { value: "" }, fa = ["value"], pa = { class: "bpr-check" }, ma = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, ha = {
	key: 1,
	class: "bpr-quiet"
}, ga = {
	key: 2,
	class: "bpr-card"
}, _a = {
	key: 0,
	class: "bpr-empty"
}, va = { key: 1 }, ya = ["data-label"], ba = ["data-label"], xa = ["data-label"], Sa = {
	key: 0,
	class: "bpr-error"
}, Ca = {
	__name: "ProjectsPage",
	props: { host: {
		type: Object,
		required: !0
	} },
	setup(o) {
		let l = o, u = y(null), d = y(""), f = y(""), p = y(""), m = y(!1), h = y(!1), g = t(() => u.value.filter((e) => (!p.value || e.phase === p.value) && le(f.value, [
			e.name,
			e.customer.name,
			e.address,
			...e.contractors
		])));
		return k(m, async (e) => {
			u.value = null, d.value = "";
			try {
				let { data: t } = await l.host.client.get(`${V}/projects`, { params: e ? { archived: 1 } : {} });
				e === m.value && (u.value = t.projects);
			} catch (e) {
				d.value = G(e).general;
			}
		}, { immediate: !0 }), (t, l) => {
			let v = S("BasePageHeader"), y = S("router-link"), x = S("BasePage");
			return _(), n(x, null, {
				default: A(() => [
					c(v, {
						title: o.host.t("projects"),
						help: o.host.t("projects_help")
					}, {
						actions: A(() => [a("button", {
							type: "button",
							class: "bpr-btn bpr-primary",
							onClick: l[0] ||= (e) => h.value = !0
						}, C(o.host.t("new_project")), 1)]),
						_: 1
					}, 8, ["title", "help"]),
					a("div", sa, [a("div", ca, [
						j(a("input", {
							"onUpdate:modelValue": l[1] ||= (e) => f.value = e,
							type: "search",
							placeholder: o.host.t("search_projects"),
							"aria-label": o.host.t("search_projects")
						}, null, 8, la), [[O, f.value]]),
						j(a("select", {
							"onUpdate:modelValue": l[2] ||= (e) => p.value = e,
							"aria-label": o.host.t("phase")
						}, [a("option", da, C(o.host.t("all_phases")), 1), (_(!0), i(e, null, b(w(oe), (e) => (_(), i("option", {
							key: e,
							value: e
						}, C(o.host.t(`phases.${e}`)), 9, fa))), 128))], 8, ua), [[D, p.value]]),
						a("label", pa, [j(a("input", {
							"onUpdate:modelValue": l[3] ||= (e) => m.value = e,
							type: "checkbox"
						}, null, 512), [[T, m.value]]), s(" " + C(o.host.t("show_archived")), 1)])
					]), d.value ? (_(), i("p", ma, C(o.host.error(d.value)), 1)) : u.value === null ? (_(), i("p", ha, C(o.host.t("loading")), 1)) : (_(), i("div", ga, [g.value.length === 0 ? (_(), i("p", _a, C(o.host.t(u.value.length ? "none_match" : m.value ? "none_archived" : "none_project")), 1)) : (_(), i("table", va, [a("thead", null, [a("tr", null, [
						a("th", null, C(o.host.t("project")), 1),
						a("th", null, C(o.host.t("customer")), 1),
						a("th", null, C(o.host.t("phase")), 1),
						a("th", null, C(o.host.t("contractors")), 1)
					])]), a("tbody", null, [(_(!0), i(e, null, b(g.value, (e) => (_(), i("tr", { key: e.id }, [
						a("td", null, [c(y, { to: `${w(H)}/projects/${e.id}` }, {
							default: A(() => [s(C(e.name), 1)]),
							_: 2
						}, 1032, ["to"]), a("small", null, C(e.address), 1)]),
						a("td", { "data-label": o.host.t("customer") }, C(e.customer.name), 9, ya),
						a("td", { "data-label": o.host.t("phase") }, [c(Y, {
							host: o.host,
							kind: "phases",
							value: e.phase
						}, null, 8, ["host", "value"])], 8, ba),
						a("td", { "data-label": o.host.t("contractors") }, [s(C(e.contractors.length), 1), e.expired_insurances ? (_(), i("small", Sa, C(o.host.t("expired_count", { count: e.expired_insurances })), 1)) : r("", !0)], 8, xa)
					]))), 128))])]))]))]),
					h.value ? (_(), n(Ot, {
						key: 0,
						host: o.host,
						onClose: l[4] ||= (e) => h.value = !1,
						onSaved: l[5] ||= (e) => o.host.go(`projects/${e.id}`)
					}, null, 8, ["host"])) : r("", !0)
				]),
				_: 1
			});
		};
	}
}, $ = "building-projects", wa = "building-projects:manage-projects", Ta = Object.keys(ti.en.building_projects.errors);
window.InvoiceShelf.booting((e, t, n) => {
	n.addMessages(ti);
	let r = (t, n) => e.config.globalProperties.$t(`building_projects.${t}`, n ?? {}), i = {
		client: n.client,
		t: r,
		error: (e) => r(`errors.${Ta.includes(e) ? e : "invalid"}`),
		notify: (e, t) => n.notify(e, t),
		go: (e) => t.push(`/admin/modules/${$}/${e}`)
	}, a = (e) => l({
		inheritAttrs: !1,
		setup: (t, { attrs: n }) => () => d(e, {
			...n,
			key: n.id,
			host: i
		})
	});
	for (let [e, t, r, i] of [
		[
			"projects",
			"projects",
			Ca,
			"projects"
		],
		[
			"project",
			"projects/:id(\\d+)",
			oa,
			"project"
		],
		[
			"documents",
			"documents",
			Fr,
			"documents"
		],
		[
			"document",
			"documents/:id(\\d+)",
			hr,
			"document"
		],
		[
			"document-types",
			"documents/types",
			ei,
			"document_types"
		],
		[
			"contractors",
			"contractors",
			Tt,
			"contractors"
		],
		[
			"contractor",
			"contractors/:id(\\d+)",
			Xe,
			"contractor"
		]
	]) n.registerPage({
		id: e,
		module: $,
		path: t,
		component: a(r),
		meta: {
			ability: wa,
			title: `building_projects.${i}`
		}
	});
	ri(t, $, [["documents", a(Ni)], ["documents/:id(\\d+)", a(wi)]]), n.registerEntityPanel("customer", {
		id: `${$}.customer-projects`,
		component: l({
			props: { context: {
				type: Object,
				required: !0
			} },
			setup: (e) => () => {
				let t = e.context.record();
				return t && e.context.can(wa) ? d(Lt, {
					key: t.id,
					customerId: t.id,
					host: i
				}) : null;
			}
		})
	});
});
