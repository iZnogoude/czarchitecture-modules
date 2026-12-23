const { Fragment: e, computed: t, createBlock: n, createCommentVNode: r, createElementBlock: i, createElementVNode: a, createSlots: o, createTextVNode: s, createVNode: c, defineComponent: l, guardReactiveProps: u, h: d, mergeProps: f, normalizeClass: p, normalizeProps: m, onBeforeUnmount: h, onMounted: g, openBlock: _, reactive: v, ref: y, renderList: b, renderSlot: x, resolveComponent: S, toDisplayString: C, unref: w, vModelCheckbox: T, vModelDynamic: E, vModelSelect: D, vModelText: O, watch: k, withCtx: A, withDirectives: j, withKeys: M, withModifiers: N } = window.__invoiceshelf_vue;
// Modules/BuildingProjects/resources/js/FormDialog.vue
var ee = {
	key: 0,
	class: "bpr-dialog-error bpr-red",
	role: "alert"
}, P = { class: "bpr-dialog-body" }, F = { class: "bpr-dialog-foot" }, te = ["disabled"], ne = ["disabled"], I = {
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
			e.error ? (_(), i("p", ee, C(e.host.error(e.error)), 1)) : r("", !0),
			a("div", P, [x(t.$slots, "default")]),
			a("div", F, [a("button", {
				type: "button",
				class: "bpr-btn",
				disabled: e.busy,
				onClick: l
			}, C(e.submitLabel ? e.host.t("cancel") : e.host.t("close")), 9, te), e.submitLabel ? (_(), i("button", {
				key: 0,
				type: "submit",
				class: "bpr-btn bpr-primary",
				disabled: e.busy || !e.ready
			}, C(e.submitLabel), 9, ne)) : r("", !0)])
		], 32)], 544));
	}
}, re = {
	key: 0,
	"aria-hidden": "true"
}, ie = ["id"], L = {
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
			a("label", { for: t }, [s(C(e.label), 1), e.required ? (_(), i("span", re, " *")) : r("", !0)]),
			x(n.$slots, "default", {
				id: t,
				describedby: e.error || e.hint ? `${t}-help` : void 0,
				invalid: e.error ? "true" : void 0
			}),
			e.error || e.hint ? (_(), i("p", {
				key: 0,
				id: `${t}-help`,
				class: p(e.error ? "bpr-error" : "bpr-quiet")
			}, C(e.error ? e.host.error(e.error) : e.hint), 11, ie)) : r("", !0)
		], 2));
	}
}, R = [
	"id",
	"aria-describedby",
	"aria-invalid"
], ae = [
	"id",
	"type",
	"inputmode",
	"required",
	"aria-describedby",
	"aria-invalid"
], z = {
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
		return (t, r) => (_(), n(L, m(u({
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
			}, null, 8, R)), [[O, s.value]]) : j((_(), i("input", {
				key: 1,
				id: t.id,
				"onUpdate:modelValue": r[1] ||= (e) => s.value = e,
				type: e.type,
				inputmode: e.inputmode,
				required: e.required,
				"aria-describedby": t.describedby,
				"aria-invalid": t.invalid,
				autocomplete: "off"
			}, null, 8, ae)), [[E, s.value]])]),
			_: 1
		}, 16));
	}
}, B = "/api/v1/building-projects", oe = (e) => `/api/v1/${e}/customer/building-projects/documents`, V = "/admin/modules/building-projects", se = [
	"design",
	"tender",
	"works",
	"handover",
	"closed"
], ce = [
	"expired",
	"expiring",
	"missing",
	"valid"
];
function le(e) {
	return String(e ?? "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}
function ue(e, t) {
	let n = le(t.filter(Boolean).join(" "));
	return le(e).split(/\s+/).every((e) => n.includes(e));
}
function H(e, t) {
	return e ? new Intl.DateTimeFormat(t, {
		timeZone: "UTC",
		dateStyle: "short"
	}).format(/* @__PURE__ */ new Date(`${e}T00:00:00Z`)) : "";
}
function U(e, t) {
	return e ? new Intl.DateTimeFormat(t, {
		dateStyle: "short",
		timeStyle: "short"
	}).format(new Date(e)) : "";
}
function W(e) {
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
			401: "signed_out",
			403: "forbidden",
			404: "not_found",
			413: "file_too_big"
		}[t] ?? "network"
	};
}
// Modules/BuildingProjects/resources/js/useSubmit.js
function G() {
	let e = y(!1), t = y(""), n = y({});
	async function r(r) {
		e.value = !0, t.value = "", n.value = {};
		try {
			return await r(), !0;
		} catch (e) {
			return {fields: n.value, general: t.value} = W(e), !1;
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
var de = {
	key: 0,
	class: "bpr-fields"
}, K = {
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
		let o = e, s = t, l = y(""), { busy: u, error: d, errors: f, submit: p } = G();
		async function m() {
			await p(() => o.action(l.value)) && s("close");
		}
		return (t, o) => (_(), n(I, {
			host: e.host,
			title: e.title,
			"submit-label": e.submitLabel,
			busy: w(u),
			error: w(d),
			onClose: o[1] ||= (e) => t.$emit("close"),
			onSubmit: m
		}, {
			default: A(() => [a("p", null, C(e.text), 1), e.withReason ? (_(), i("div", de, [c(z, {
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
}, fe = [
	"id",
	"value",
	"required",
	"aria-describedby",
	"aria-invalid"
], pe = {
	value: "",
	disabled: ""
}, me = ["value"], q = {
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
		return (r, o) => (_(), n(L, m(u({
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
			}, [a("option", pe, C(t.host.t("choose")), 1), (_(!0), i(e, null, b(t.options, (e) => (_(), i("option", {
				key: e.id,
				value: e.id
			}, C(e.label), 9, me))), 128))], 40, fe)]),
			_: 1
		}, 16));
	}
}, he = { class: "bpr-fields" }, ge = { class: "bpr-fields" }, _e = ["onClick"], ve = { class: "bpr-fields" }, ye = {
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
		}), f = s.contractor, p = v({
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
		s.withNewContact && p.contacts.push(d());
		let m = y(null), h = t(() => m.value?.registration === "siret"), x = y(!1), S = y(""), w = y({});
		g(async () => {
			try {
				m.value = (await s.host.client.get(`${B}/options`)).data;
			} catch (e) {
				S.value = W(e).general;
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
			x.value = !0, S.value = "", w.value = {};
			let t = {
				...p,
				contacts: e.map(({ key: e, ...t }) => t)
			};
			try {
				let { data: e } = f ? await s.host.client.put(`${B}/contractors/${f.id}`, t) : await s.host.client.post(`${B}/contractors`, t);
				s.host.notify("success", s.host.t("saved")), l("saved", e.contractor);
			} catch (t) {
				let { fields: n, general: r } = W(t);
				w.value = Object.fromEntries(Object.entries(n).map(([t, n]) => [t.replace(/^contacts\.(\d+)/, (t, n) => `contacts.${p.contacts.indexOf(e[n])}`), n])), S.value = r;
			} finally {
				x.value = !1;
			}
		}
		return (t, o) => (_(), n(I, {
			host: r.host,
			title: r.host.t(r.contractor ? "edit_contractor" : "new_contractor"),
			"submit-label": r.host.t("save"),
			busy: x.value,
			ready: m.value !== null,
			error: S.value,
			onClose: o[9] ||= (e) => t.$emit("close"),
			onSubmit: E
		}, {
			default: A(() => [
				a("div", he, [
					c(z, {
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
					c(q, {
						modelValue: p.type_id,
						"onUpdate:modelValue": o[1] ||= (e) => p.type_id = e,
						host: r.host,
						label: r.host.t("type"),
						options: m.value?.types ?? [],
						error: w.value.type_id,
						required: ""
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"options",
						"error"
					]),
					c(q, {
						modelValue: p.trade_id,
						"onUpdate:modelValue": o[2] ||= (e) => p.trade_id = e,
						host: r.host,
						label: r.host.t("trade"),
						options: m.value?.trades ?? [],
						error: w.value.trade_id,
						required: ""
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"options",
						"error"
					]),
					c(z, {
						modelValue: p.registration_number,
						"onUpdate:modelValue": o[3] ||= (e) => p.registration_number = e,
						host: r.host,
						label: r.host.t(h.value ? "siret" : "registration"),
						hint: h.value ? r.host.t("siret_hint") : "",
						error: w.value.registration_number
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"hint",
						"error"
					]),
					c(z, {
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
				a("h3", null, C(r.host.t("contacts")), 1),
				(_(!0), i(e, null, b(p.contacts, (e, t) => (_(), i("fieldset", {
					key: e.key,
					class: "bpr-contact"
				}, [
					a("legend", null, C(t === 0 ? r.host.t("main_contact") : `${r.host.t("contact")} ${t + 1}`), 1),
					a("div", ge, [
						c(z, {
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
						c(z, {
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
						c(z, {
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
						c(z, {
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
					}, C(r.host.t("remove_contact")), 9, _e)
				]))), 128)),
				a("button", {
					type: "button",
					class: "bpr-btn",
					onClick: T
				}, C(r.host.t("add_contact")), 1),
				a("h3", null, C(r.host.t("insurance")), 1),
				a("div", ve, [
					c(z, {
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
					c(z, {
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
					c(z, {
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
					c(z, {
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
		return (n, r) => (_(), i("span", { class: p(["bpr-pill", `bpr-${t[e.kind][e.value]}`]) }, C(e.host.t(`${e.kind}.${e.value}`)), 3));
	}
}, be = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, xe = {
	key: 1,
	class: "bpr-quiet"
}, Se = { class: "bpr-pills" }, Ce = { class: "bpr-quiet" }, we = {
	key: 0,
	class: "bpr-pill bpr-grey"
}, Te = { class: "bpr" }, Ee = { class: "bpr-two" }, De = { class: "bpr-card" }, Oe = { class: "bpr-card-head" }, ke = {
	key: 0,
	class: "bpr-empty"
}, Ae = { key: 1 }, je = ["href"], Me = ["href"], Ne = { class: "bpr-card" }, Pe = { class: "bpr-card-head" }, Fe = {
	key: 0,
	class: "bpr-empty"
}, Ie = { key: 1 }, Le = ["data-label"], Re = ["data-label"], ze = { class: "bpr-card bpr-pad" }, Be = { class: "bpr-card bpr-pad" }, Ve = { class: "bpr-note" }, He = {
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
		let l = o, u = y(null), d = y(!1), f = y(""), m = y(""), h = y(!1), v = `${B}/contractors/${l.id}`, x = t(() => H(u.value.insurance_until, l.host.t("locale"))), T = t(() => ({
			expired: "insurance_expired",
			expiring: "insurance_expiring"
		})[u.value.insurance_status]);
		g(async () => {
			try {
				let [e, t] = await Promise.all([l.host.client.get(v), l.host.client.get(`${B}/options`)]);
				d.value = t.data.registration === "siret", u.value = e.data.contractor;
			} catch (e) {
				f.value = W(e).general;
			}
		});
		async function E() {
			await l.host.client.post(`${v}/archive`), l.host.notify("success", l.host.t("done_archived")), l.host.go("contractors");
		}
		async function D() {
			try {
				await l.host.client.post(`${v}/restore`), u.value.archived = !1, l.host.notify("success", l.host.t("done_restored"));
			} catch (e) {
				l.host.notify("error", l.host.error(W(e).general));
			}
		}
		return (t, l) => {
			let g = S("router-link"), v = S("BasePageHeader"), y = S("BasePage");
			return _(), n(y, null, {
				default: A(() => [c(g, {
					class: "bpr-back",
					to: `${w(V)}/contractors`
				}, {
					default: A(() => [s("← " + C(o.host.t("back_contractors")), 1)]),
					_: 1
				}, 8, ["to"]), f.value ? (_(), i("p", be, C(o.host.error(f.value)), 1)) : u.value ? (_(), i(e, { key: 2 }, [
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
							onClick: l[1] ||= (e) => m.value = "all"
						}, C(o.host.t("edit")), 1)], 64))]),
						default: A(() => [a("div", Se, [a("span", Ce, C(u.value.type.label) + " · " + C(u.value.trade.label), 1), u.value.archived ? (_(), i("span", we, C(o.host.t("archived")), 1)) : r("", !0)])]),
						_: 1
					}, 8, ["title"]),
					a("div", Te, [T.value ? (_(), i("p", {
						key: 0,
						class: p(["bpr-notice", u.value.insurance_status === "expired" ? "bpr-red" : "bpr-amber"])
					}, C(o.host.t(T.value, { date: x.value })), 3)) : r("", !0), a("div", Ee, [a("div", null, [a("section", De, [a("div", Oe, [a("h2", null, C(o.host.t("contacts")), 1), u.value.archived ? r("", !0) : (_(), i("button", {
						key: 0,
						type: "button",
						class: "bpr-btn",
						onClick: l[2] ||= (e) => m.value = "contact"
					}, C(o.host.t("add_contact")), 1))]), u.value.contacts.length === 0 ? (_(), i("p", ke, C(o.host.t("to_fill")), 1)) : (_(), i("table", Ae, [a("thead", null, [a("tr", null, [
						a("th", null, C(o.host.t("name")), 1),
						a("th", null, C(o.host.t("email")), 1),
						a("th", null, C(o.host.t("phone")), 1)
					])]), a("tbody", null, [(_(!0), i(e, null, b(u.value.contacts, (e, t) => (_(), i("tr", { key: e.id }, [
						a("td", null, [a("strong", null, C(e.name), 1), a("small", null, C([e.role, t === 0 && o.host.t("main_contact")].filter(Boolean).join(" · ")), 1)]),
						a("td", null, [e.email ? (_(), i("a", {
							key: 0,
							href: `mailto:${e.email}`
						}, C(e.email), 9, je)) : r("", !0)]),
						a("td", null, [e.phone ? (_(), i("a", {
							key: 0,
							href: `tel:${e.phone.replace(/\s/g, "")}`
						}, C(e.phone), 9, Me)) : r("", !0)])
					]))), 128))])]))]), a("section", Ne, [a("div", Pe, [a("h2", null, C(o.host.t("projects")), 1)]), u.value.lots.length === 0 ? (_(), i("p", Fe, C(o.host.t("none_project")), 1)) : (_(), i("table", Ie, [a("thead", null, [a("tr", null, [
						a("th", null, C(o.host.t("project")), 1),
						a("th", null, C(o.host.t("lot")), 1),
						a("th", null, C(o.host.t("phase")), 1)
					])]), a("tbody", null, [(_(!0), i(e, null, b(u.value.lots, (e) => (_(), i("tr", { key: e.id }, [
						a("td", null, [c(g, { to: `${w(V)}/projects/${e.project.id}` }, {
							default: A(() => [s(C(e.project.name), 1)]),
							_: 2
						}, 1032, ["to"]), a("small", null, C(e.project.customer_name), 1)]),
						a("td", { "data-label": o.host.t("lot") }, C(e.label), 9, Le),
						a("td", { "data-label": o.host.t("phase") }, [c(J, {
							host: o.host,
							kind: "phases",
							value: e.project.phase
						}, null, 8, ["host", "value"])], 8, Re)
					]))), 128))])]))])]), a("div", null, [a("section", ze, [
						a("h2", null, C(o.host.t("insurance")), 1),
						a("p", null, [c(J, {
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
							a("dd", null, C(x.value || o.host.t("to_fill")), 1)
						])
					]), a("section", Be, [
						a("h2", null, C(o.host.t("details")), 1),
						a("dl", null, [
							a("dt", null, C(o.host.t(d.value ? "siret" : "registration")), 1),
							a("dd", null, C(u.value.registration_number || o.host.t("to_fill")), 1),
							a("dt", null, C(o.host.t("address")), 1),
							a("dd", null, C(u.value.address || o.host.t("to_fill")), 1)
						]),
						u.value.note ? (_(), i(e, { key: 0 }, [a("h3", null, C(o.host.t("note")), 1), a("p", Ve, C(u.value.note), 1)], 64)) : r("", !0)
					])])])]),
					m.value ? (_(), n(ye, {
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
					h.value ? (_(), n(K, {
						key: 1,
						host: o.host,
						title: o.host.t("archive"),
						text: o.host.t("confirm_archive_contractor", { name: u.value.name }),
						"submit-label": o.host.t("archive"),
						action: E,
						onClose: l[5] ||= (e) => h.value = !1
					}, null, 8, [
						"host",
						"title",
						"text",
						"submit-label"
					])) : r("", !0)
				], 64)) : (_(), i("p", xe, C(o.host.t("loading")), 1))]),
				_: 1
			});
		};
	}
}, Ue = { class: "bpr-quiet" }, We = { class: "bpr-entries" }, Ge = [
	"value",
	"aria-label",
	"disabled",
	"onChange"
], Ke = [
	"aria-label",
	"disabled",
	"onClick"
], qe = { class: "bpr-add" }, Je = [
	"onUpdate:modelValue",
	"placeholder",
	"aria-label",
	"onKeydown"
], Ye = ["disabled", "onClick"], Xe = {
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
				await e?.(), t = !0, s.value = (await o.host.client.get(`${B}/options`)).data;
			} catch (e) {
				let { fields: t, general: n } = W(e);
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
		return g(() => d()), (o, m) => (_(), n(I, {
			host: t.host,
			title: t.host.t("lists"),
			busy: l.value,
			error: u.value,
			onClose: m[1] ||= (e) => o.$emit("close"),
			onSubmit: () => {}
		}, {
			default: A(() => [a("p", Ue, C(t.host.t("lists_hint")), 1), (_(), i(e, null, b(r, (n) => a("section", { key: n.kind }, [
				a("h3", null, C(t.host.t(n.name)), 1),
				a("ul", We, [(_(!0), i(e, null, b(s.value[n.name], (e) => (_(), i("li", { key: e.id }, [a("input", {
					value: e.label,
					maxlength: "80",
					"aria-label": t.host.t("rename", { label: e.label }),
					disabled: l.value,
					onChange: (t) => p(e, t.target),
					onKeydown: m[0] ||= M(N((e) => e.target.blur(), ["prevent"]), ["enter"])
				}, null, 40, Ge), a("button", {
					type: "button",
					class: "bpr-link",
					"aria-label": t.host.t("delete", { label: e.label }),
					disabled: l.value,
					onClick: (n) => d(() => t.host.client.delete(`${w(B)}/options/${e.id}`))
				}, C(t.host.t("remove")), 9, Ke)]))), 128))]),
				a("div", qe, [j(a("input", {
					"onUpdate:modelValue": (e) => c[n.kind] = e,
					maxlength: "80",
					placeholder: t.host.t("new_entry"),
					"aria-label": `${t.host.t(n.name)} : ${t.host.t("new_entry")}`,
					onKeydown: M(N((e) => f(n.kind), ["prevent"]), ["enter"])
				}, null, 40, Je), [[O, c[n.kind]]]), a("button", {
					type: "button",
					class: "bpr-btn",
					disabled: l.value || !c[n.kind].trim(),
					onClick: (e) => f(n.kind)
				}, C(t.host.t("add")), 9, Ye)])
			])), 64))]),
			_: 1
		}, 8, [
			"host",
			"title",
			"busy",
			"error"
		]));
	}
}, Ze = { class: "bpr" }, Qe = { class: "bpr-tools" }, $e = ["placeholder", "aria-label"], et = ["aria-label"], tt = { value: "" }, nt = ["value"], rt = ["aria-label"], it = { value: "" }, at = ["value"], ot = { class: "bpr-check" }, st = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, ct = {
	key: 1,
	class: "bpr-quiet"
}, lt = {
	key: 2,
	class: "bpr-card"
}, ut = {
	key: 0,
	class: "bpr-empty"
}, dt = { key: 1 }, ft = ["data-label"], pt = ["data-label"], mt = ["data-label"], ht = { key: 0 }, gt = ["data-label"], _t = {
	__name: "ContractorsPage",
	props: { host: {
		type: Object,
		required: !0
	} },
	setup(o) {
		let l = o, u = y(null), d = y(""), f = y(""), p = y(""), m = y(""), h = y(!1), g = y(!1), v = y(!1), x = t(() => [...new Map((u.value ?? []).map((e) => [e.trade.id, e.trade.label]))].sort((e, t) => e[1].localeCompare(t[1]))), E = t(() => u.value.filter((e) => (!p.value || e.trade.id === p.value) && (!m.value || e.insurance_status === m.value) && ue(f.value, [
			e.name,
			e.type.label,
			e.trade.label,
			...e.contacts.flatMap((e) => [e.name, e.email])
		])));
		async function M() {
			let e = h.value;
			d.value = "";
			try {
				let { data: t } = await l.host.client.get(`${B}/contractors`, { params: e ? { archived: 1 } : {} });
				e === h.value && (u.value = t.contractors);
			} catch (e) {
				d.value = W(e).general;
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
					a("div", Ze, [a("div", Qe, [
						j(a("input", {
							"onUpdate:modelValue": l[2] ||= (e) => f.value = e,
							type: "search",
							placeholder: o.host.t("search"),
							"aria-label": o.host.t("search")
						}, null, 8, $e), [[O, f.value]]),
						j(a("select", {
							"onUpdate:modelValue": l[3] ||= (e) => p.value = e,
							"aria-label": o.host.t("trade")
						}, [a("option", tt, C(o.host.t("all_trades")), 1), (_(!0), i(e, null, b(x.value, ([e, t]) => (_(), i("option", {
							key: e,
							value: e
						}, C(t), 9, nt))), 128))], 8, et), [[D, p.value]]),
						j(a("select", {
							"onUpdate:modelValue": l[4] ||= (e) => m.value = e,
							"aria-label": o.host.t("insurance")
						}, [a("option", it, C(o.host.t("all_insurances")), 1), (_(!0), i(e, null, b(w(ce), (e) => (_(), i("option", {
							key: e,
							value: e
						}, C(o.host.t(`insurance_states.${e}`)), 9, at))), 128))], 8, rt), [[D, m.value]]),
						a("label", ot, [j(a("input", {
							"onUpdate:modelValue": l[5] ||= (e) => h.value = e,
							type: "checkbox"
						}, null, 512), [[T, h.value]]), s(" " + C(o.host.t("show_archived")), 1)])
					]), d.value ? (_(), i("p", st, C(o.host.error(d.value)), 1)) : u.value === null ? (_(), i("p", ct, C(o.host.t("loading")), 1)) : (_(), i("div", lt, [E.value.length === 0 ? (_(), i("p", ut, C(o.host.t(u.value.length ? "none_match" : h.value ? "none_archived" : "none_contractor")), 1)) : (_(), i("table", dt, [a("thead", null, [a("tr", null, [
						a("th", null, C(o.host.t("contractor")), 1),
						a("th", null, C(o.host.t("trade")), 1),
						a("th", null, C(o.host.t("contact")), 1),
						a("th", null, C(o.host.t("insurance")), 1),
						a("th", null, C(o.host.t("projects")), 1)
					])]), a("tbody", null, [(_(!0), i(e, null, b(E.value, (e) => (_(), i("tr", { key: e.id }, [
						a("td", null, [c(k, { to: `${w(V)}/contractors/${e.id}` }, {
							default: A(() => [s(C(e.name), 1)]),
							_: 2
						}, 1032, ["to"]), a("small", null, C(e.type.label), 1)]),
						a("td", { "data-label": o.host.t("trade") }, C(e.trade.label), 9, ft),
						a("td", { "data-label": o.host.t("contact") }, [s(C(e.contacts[0]?.name), 1), a("small", null, C(e.contacts[0]?.phone), 1)], 8, pt),
						a("td", { "data-label": o.host.t("insurance") }, [c(J, {
							host: o.host,
							kind: "insurance_states",
							value: e.insurance_status
						}, null, 8, ["host", "value"]), e.insurance_until ? (_(), i("small", ht, C(o.host.t("until_short", { date: w(H)(e.insurance_until, o.host.t("locale")) })), 1)) : r("", !0)], 8, mt),
						a("td", { "data-label": o.host.t("projects") }, C(e.projects_count), 9, gt)
					]))), 128))])]))]))]),
					g.value ? (_(), n(ye, {
						key: 0,
						host: o.host,
						onClose: l[6] ||= (e) => g.value = !1,
						onSaved: l[7] ||= (e) => o.host.go(`contractors/${e.id}`)
					}, null, 8, ["host"])) : r("", !0),
					v.value ? (_(), n(Xe, {
						key: 1,
						host: o.host,
						onClose: N
					}, null, 8, ["host"])) : r("", !0)
				]),
				_: 1
			});
		};
	}
}, vt = {
	key: 0,
	class: "bpr-notice bpr-amber"
}, yt = { class: "bpr-fields" }, bt = {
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
		}), d = y(null), f = y(!1), p = y(""), m = y({}), h = se.map((e) => ({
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
				d.value = (await s.host.client.get(`${B}/customers`)).data.customers;
			} catch (e) {
				p.value = W(e).general;
			}
		});
		async function x() {
			f.value = !0, p.value = "", m.value = {};
			try {
				let { data: e } = s.project ? await s.host.client.put(`${B}/projects/${s.project.id}`, u) : await s.host.client.post(`${B}/projects`, u);
				s.host.notify("success", s.host.t("saved")), l("saved", e.project);
			} catch (e) {
				({fields: m.value, general: p.value} = W(e));
			} finally {
				f.value = !1;
			}
		}
		return (t, o) => (_(), n(I, {
			host: e.host,
			title: e.host.t(e.project ? "edit_project" : "new_project"),
			"submit-label": e.host.t("save"),
			busy: f.value,
			ready: d.value !== null,
			error: p.value,
			onClose: o[5] ||= (e) => t.$emit("close"),
			onSubmit: x
		}, {
			default: A(() => [d.value !== null && b.value.length === 0 ? (_(), i("p", vt, C(e.host.t("no_customer")), 1)) : r("", !0), a("div", yt, [
				c(z, {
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
				c(q, {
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
				c(q, {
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
				c(z, {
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
				c(z, {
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
}, xt = { class: "bpr bpr-card" }, St = { class: "bpr-card-head" }, Ct = {
	key: 0,
	class: "bpr-empty bpr-error",
	role: "alert"
}, wt = {
	key: 1,
	class: "bpr-empty"
}, Tt = {
	key: 2,
	class: "bpr-empty"
}, Et = { key: 3 }, Dt = ["data-label"], Ot = ["data-label"], kt = {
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
				l.value = (await o.host.client.get(`${B}/projects`, { params: { customer_id: o.customerId } })).data.projects;
			} catch (e) {
				u.value = W(e).general;
			}
		}), (o, f) => {
			let p = S("router-link");
			return _(), i("section", xt, [
				a("div", St, [a("h2", null, C(t.host.t("projects")), 1), a("button", {
					type: "button",
					class: "bpr-btn",
					onClick: f[0] ||= (e) => d.value = !0
				}, C(t.host.t("new_project")), 1)]),
				u.value ? (_(), i("p", Ct, C(t.host.error(u.value)), 1)) : l.value === null ? (_(), i("p", wt, C(t.host.t("loading")), 1)) : l.value.length === 0 ? (_(), i("p", Tt, C(t.host.t("none_project")), 1)) : (_(), i("table", Et, [a("thead", null, [a("tr", null, [
					a("th", null, C(t.host.t("project")), 1),
					a("th", null, C(t.host.t("phase")), 1),
					a("th", null, C(t.host.t("contractors")), 1)
				])]), a("tbody", null, [(_(!0), i(e, null, b(l.value, (e) => (_(), i("tr", { key: e.id }, [
					a("td", null, [c(p, { to: `${w(V)}/projects/${e.id}` }, {
						default: A(() => [s(C(e.name), 1)]),
						_: 2
					}, 1032, ["to"])]),
					a("td", { "data-label": t.host.t("phase") }, [c(J, {
						host: t.host,
						kind: "phases",
						value: e.phase
					}, null, 8, ["host", "value"])], 8, Dt),
					a("td", { "data-label": t.host.t("contractors") }, C(e.contractors.join(", ") || "0"), 9, Ot)
				]))), 128))])])),
				d.value ? (_(), n(bt, {
					key: 4,
					host: t.host,
					"customer-id": t.customerId,
					onClose: f[1] ||= (e) => d.value = !1,
					onSaved: f[2] ||= (e) => t.host.go(`projects/${e.id}`)
				}, null, 8, ["host", "customer-id"])) : r("", !0)
			]);
		};
	}
}, At = [
	"office",
	"customer",
	"contractor"
], jt = [
	"deposit",
	"decision",
	"task"
], Mt = [
	"email",
	"letter",
	"phone",
	"in_person"
], Nt = {
	refused: "red",
	done: "green",
	dropped: "grey",
	filed: "grey"
};
function Y(e, t, n) {
	return e.actor === "type" ? e.actor_label ?? "" : e.actor === "customer" && n ? n.project.customer : e.actor === "contractor" && n?.contractor ? n.contractor.name : t(`actors.${e.actor}`);
}
function X(e) {
	let t = e.state === "refused" ? "refused" : e.action === "task" ? "done" : "accepted";
	return {
		key: t,
		tone: t === "refused" ? "red" : "green",
		text: `portal.${t}`
	};
}
function Pt(e, t) {
	return e.state !== "running" || !e.step ? {
		tone: Nt[e.state] ?? "grey",
		text: t(`document_states.${e.state}`)
	} : e.step.untold ? {
		tone: "amber",
		text: t("customer_untold", { name: Y(e.step, t, e) })
	} : e.step.actor === "office" ? {
		tone: "amber",
		text: t("your_turn", { step: e.step.label })
	} : {
		tone: "blue",
		text: t("waiting_for", { name: Y(e.step, t, e) })
	};
}
function Ft(e, t, n) {
	let r = e.data, i = [t(`events.${e.kind}`, {
		step: r.step,
		version: r.version,
		file: r.file,
		before: r.before?.label,
		email: r.email
	})];
	return r.channel === "portal" ? i.push(t("answered_in_portal")) : r.channel && i.push(t("answer_received", {
		name: Y(r, t, n),
		channel: t(`channels.${r.channel}`).toLowerCase()
	})), r.comment && i.push(t("comment_was", { text: r.comment })), r.reason && i.push(t("reason_was", { text: r.reason })), i.join(" ");
}
function It(e) {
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
function Lt(e) {
	return String(e ?? "").replace(/[\s\u00A0\u202F]/g, "").replace(",", ".");
}
function Z(e, t, n) {
	return e == null ? "" : new Intl.NumberFormat(n, t ? {
		style: "currency",
		currency: t
	} : { minimumFractionDigits: 2 }).format(e / 100);
}
function Q(e) {
	let t = new FormData();
	for (let [n, r] of Object.entries(e)) r != null && r !== "" && t.append(n, r);
	return t;
}
// Modules/BuildingProjects/resources/js/FileField.vue
var Rt = [
	"id",
	"required",
	"aria-describedby",
	"aria-invalid"
], zt = ".pdf,.jpg,.jpeg,.png,.webp,.heic,.doc,.docx,.xls,.xlsx,.odt,.ods,.dwg,.dxf", Bt = {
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
		required: Boolean
	},
	emits: ["update:modelValue"],
	setup(e) {
		return (t, r) => (_(), n(L, f({
			host: e.host,
			label: e.label,
			error: e.error,
			required: e.required
		}, {
			hint: e.host.t("file_hint"),
			wide: ""
		}), {
			default: A((n) => [a("input", {
				id: n.id,
				type: "file",
				accept: zt,
				required: e.required,
				"aria-describedby": n.describedby,
				"aria-invalid": n.invalid,
				onChange: r[0] ||= (e) => t.$emit("update:modelValue", e.target.files[0] ?? null)
			}, null, 40, Rt)]),
			_: 1
		}, 16, ["hint"]));
	}
}, Vt = { key: 0 }, Ht = { key: 1 }, Ut = { class: "bpr-fields" }, Wt = {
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
		}), { busy: f, error: p, errors: m, submit: h } = G(), g = t(() => u ? `${s.host.t(s.refusing ? "refuse" : "accept")} : ${s.step.label}` : s.host.t(s.refusing ? "refusal_of" : "approval_of", { name: Y(s.step, s.host.t, s.document) }));
		async function y() {
			let e;
			await h(async () => {
				e = (await s.host.client.post(`/api/v1/building-projects/documents/${s.document.id}/steps/${s.step.id}/${s.refusing ? "refuse" : "accept"}`, Q(d))).data.document;
			}) && l("saved", e);
		}
		return (t, o) => (_(), n(I, {
			host: e.host,
			title: g.value,
			"submit-label": e.host.t(e.refusing ? "save_refusal" : u ? "accept" : "save_approval"),
			busy: w(f),
			error: w(p),
			onClose: o[3] ||= (e) => t.$emit("close"),
			onSubmit: y
		}, {
			default: A(() => [u && !e.refusing ? (_(), i("p", Vt, C(e.host.t("accepting", {
				version: e.document.version,
				name: e.document.name
			})), 1)) : u ? r("", !0) : (_(), i("p", Ht, C(e.host.t("answer_for_other")), 1)), a("div", Ut, [
				u ? r("", !0) : (_(), n(q, {
					key: 0,
					modelValue: d.channel,
					"onUpdate:modelValue": o[0] ||= (e) => d.channel = e,
					host: e.host,
					label: e.host.t("received_by"),
					options: w(Mt).map((t) => ({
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
				c(z, {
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
				!u && !e.refusing ? (_(), n(Bt, {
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
}, Gt = { class: "bpr-turn" }, Kt = { key: 0 }, qt = {
	key: 1,
	class: "bpr-error"
}, Jt = ["disabled"], Yt = ["disabled"], Xt = {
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
			return _(), i("div", Gt, [t.turn.access === "open" ? (_(), i(e, { key: 0 }, [t.turn.notified_at ? (_(), i("p", Kt, C(t.host.t("told_on", {
				date: w(U)(t.turn.notified_at, t.host.t("locale")),
				email: t.turn.email
			})), 1)) : (_(), i("p", qt, [a("strong", null, C(t.host.t(t.turn.failed ? "notice_failed" : "not_told", { email: t.turn.email })), 1)])), a("button", {
				type: "button",
				class: p(["bpr-btn", { "bpr-primary": !t.turn.notified_at }]),
				disabled: t.busy,
				onClick: c[0] ||= (e) => o.$emit("notify")
			}, C(t.host.t(t.turn.notified_at || t.turn.failed ? "send_again" : "send_email")), 11, Jt)], 64)) : (_(), i(e, { key: 1 }, [a("p", null, [a("strong", null, C(t.host.t(`access.${t.turn.access}`)), 1)]), t.turn.access === "closed" ? (_(), i("button", {
				key: 0,
				type: "button",
				class: "bpr-btn bpr-primary",
				disabled: t.busy,
				onClick: c[1] ||= (e) => o.$emit("open-portal")
			}, C(t.host.t("open_portal")), 9, Yt)) : t.turn.access === "no_email" ? (_(), n(l, {
				key: 1,
				class: "bpr-btn",
				to: `/admin/customers/${t.customerId}/edit`
			}, {
				default: A(() => [s(C(t.host.t("edit_customer")), 1)]),
				_: 1
			}, 8, ["to"])) : r("", !0)], 64))]);
		};
	}
}, Zt = { class: "bpr-states" }, Qt = {
	key: 0,
	class: "bpr-pill bpr-red"
}, $t = {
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
		let n = e, o = t(() => Pt(n.document, n.host.t));
		return (t, n) => (_(), i("span", Zt, [a("span", { class: p(["bpr-pill bpr-wrap", `bpr-${o.value.tone}`]) }, C(o.value.text), 3), e.document.step?.late ? (_(), i("span", Qt, C(e.host.t("late", { date: w(H)(e.document.step.due_on, e.host.t("locale")) })), 1)) : r("", !0)]));
	}
}, en = { class: "bpr-preview" }, tn = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, nn = {
	key: 1,
	class: "bpr-quiet"
}, rn = ["src", "title"], an = ["src", "alt"], on = {
	key: 3,
	class: "bpr-quiet"
}, sn = { class: "bpr-pills" }, cn = ["href"], ln = ["disabled"], un = {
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
				s.value = W(e).general;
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
		}, { immediate: !0 }), h(d), (n, l) => (_(), i("div", en, [s.value ? (_(), i("p", tn, C(t.host.error(s.value)), 1)) : t.version.shown && !o.value ? (_(), i("p", nn, C(t.host.t("loading")), 1)) : t.version.shown ? (_(), i(e, { key: 2 }, [t.version.shown === "pdf" ? (_(), i("iframe", {
			key: 0,
			src: `${o.value}#toolbar=0&view=FitH`,
			title: t.version.file_name
		}, null, 8, rn)) : (_(), i("img", {
			key: 1,
			src: o.value,
			alt: t.version.file_name
		}, null, 8, an))], 64)) : (_(), i("p", on, C(t.host.t("no_preview")), 1)), a("div", sn, [o.value && t.version.shown ? (_(), i("a", {
			key: 0,
			class: "bpr-btn",
			href: o.value,
			target: "_blank",
			rel: "noopener"
		}, C(t.host.t("open")), 9, cn)) : r("", !0), a("button", {
			type: "button",
			class: "bpr-btn",
			disabled: c.value,
			onClick: u
		}, C(t.host.t("download")), 9, ln)])]));
	}
}, dn = { class: "bpr-fields" }, fn = "last", pn = {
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
			before: fn,
			reason: ""
		}), p = y(null), { busy: m, error: h, errors: b, submit: x } = G(), S = t(() => Object.fromEntries(Object.entries(b.value).map(([e, t]) => [e.replace(/^steps\.\d+\./, ""), t]))), C = t(() => [...At.map((e) => ({
			id: e,
			label: l.host.t(`actor_choices.${e}`)
		})), ...(p.value ?? []).map((e) => ({
			id: `type:${e.id}`,
			label: e.label
		}))]), T = t(() => [...l.openSteps.map((e) => ({
			id: e.id,
			label: l.host.t("before", { step: e.label })
		})), {
			id: fn,
			label: l.host.t("at_the_end")
		}]);
		g(async () => {
			try {
				p.value = (await l.host.client.get(`${B}/options`)).data.types;
			} catch (e) {
				h.value = W(e).general;
			}
		});
		async function E() {
			let [e, t] = f.actor.split(":"), n = {
				label: f.label,
				actor: e,
				actor_type_id: t ? Number(t) : null,
				action: f.action,
				days: f.days.trim() || null
			};
			await x(() => l.send(n, {
				before: f.before === fn ? null : f.before,
				reason: f.reason
			})) && u("close");
		}
		return (t, s) => (_(), n(I, {
			host: o.host,
			title: o.host.t(o.step ? "edit_step" : "add_step"),
			"submit-label": o.host.t(o.step ? "save" : "add"),
			busy: w(m),
			ready: p.value !== null,
			error: w(h),
			onClose: s[6] ||= (e) => t.$emit("close"),
			onSubmit: E
		}, {
			default: A(() => [a("div", dn, [
				c(z, {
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
				c(q, {
					modelValue: f.actor,
					"onUpdate:modelValue": s[1] ||= (e) => f.actor = e,
					host: o.host,
					label: o.host.t("who_acts"),
					options: C.value,
					error: S.value.actor ?? S.value.actor_type_id,
					required: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"options",
					"error"
				]),
				c(q, {
					modelValue: f.action,
					"onUpdate:modelValue": s[2] ||= (e) => f.action = e,
					host: o.host,
					label: o.host.t("what_to_do"),
					options: w(jt).map((e) => ({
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
				c(z, {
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
				o.openSteps ? (_(), i(e, { key: 0 }, [o.step ? r("", !0) : (_(), n(q, {
					key: 0,
					modelValue: f.before,
					"onUpdate:modelValue": s[4] ||= (e) => f.before = e,
					host: o.host,
					label: o.host.t("place"),
					options: T.value,
					required: ""
				}, null, 8, [
					"modelValue",
					"host",
					"label",
					"options"
				])), c(z, {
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
}, mn = { key: 0 }, hn = { class: "bpr-fields" }, gn = {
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
		}), { busy: f, error: p, errors: m, submit: h } = G(), g = t(() => {
			let e = s.document.steps.find((e) => e.state === "current")?.action === "deposit";
			return s.document.state === "running" && !e ? s.host.t("version_resets", { version: s.document.version }) : "";
		});
		async function y() {
			let e;
			await h(async () => {
				e = (await s.host.client.post(`/api/v1/building-projects/documents/${s.document.id}/versions`, Q({
					after: s.document.version,
					file: d.file,
					amount: Lt(d.amount)
				}))).data.document;
			}) && l("saved", e);
		}
		return (t, o) => (_(), n(I, {
			host: e.host,
			title: e.host.t("new_version"),
			"submit-label": e.host.t("add_document"),
			busy: w(f),
			error: w(p),
			onClose: o[2] ||= (e) => t.$emit("close"),
			onSubmit: y
		}, {
			default: A(() => [g.value ? (_(), i("p", mn, C(g.value), 1)) : r("", !0), a("div", hn, [c(Bt, {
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
			]), c(z, {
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
}, _n = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, vn = {
	key: 1,
	class: "bpr-quiet"
}, yn = { class: "bpr-pills" }, bn = { class: "bpr" }, xn = {
	key: 0,
	class: "bpr-notice bpr-grey"
}, Sn = {
	key: 1,
	class: "bpr-notice bpr-red"
}, Cn = { class: "bpr-pills" }, wn = ["disabled"], Tn = ["disabled"], En = { class: "bpr-two" }, Dn = {
	key: 0,
	class: "bpr-card"
}, On = { class: "bpr-card-head" }, kn = {
	key: 0,
	class: "bpr-round"
}, An = { class: "bpr-steps" }, jn = ["aria-current"], Mn = {
	class: "bpr-dot",
	"aria-hidden": "true"
}, Nn = {
	key: 0,
	class: "bpr-comment"
}, Pn = ["onClick"], Fn = {
	key: 3,
	class: "bpr-pills"
}, In = ["disabled", "onClick"], Ln = {
	key: 0,
	class: "bpr-tools-inline"
}, Rn = ["aria-label", "onClick"], zn = ["aria-label", "onClick"], Bn = {
	key: 1,
	class: "bpr-card bpr-pad bpr-quiet"
}, Vn = { class: "bpr-card" }, Hn = { class: "bpr-history" }, Un = { class: "bpr-card bpr-pad" }, Wn = { class: "bpr-card" }, Gn = { class: "bpr-card-head" }, Kn = { class: "bpr-history" }, qn = ["aria-pressed", "onClick"], Jn = { key: 0 }, Yn = {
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
		}, d = l, f = `${B}/documents/${d.id}`, m = y(null), h = y(""), v = y(!1), x = y(""), T = y(null), E = y(null), D = t(() => m.value.versions.find((e) => e.number === E.value) ?? m.value.versions[0]), O = t(() => m.value.steps.find((e) => e.state === "current")), k = t(() => It(m.value.steps)), j = t(() => m.value.project.archived || ["done", "dropped"].includes(m.value.state)), M = t(() => !j.value && m.value.state === "running"), N = (e) => ["waiting", "current"].includes(e.state);
		function ee(e) {
			let { t } = d.host, n = [e.channel === "portal" ? e.decided_by : Y(e, t, m.value)], r = U(e.at, t("locale"));
			return e.state === "done" && n.push(t("done_on", {
				date: r,
				version: e.version
			})), e.state === "refused" && n.push(t("refused_on", {
				date: r,
				version: e.version
			})), e.channel === "portal" ? n.push(t("in_portal")) : e.channel ? n.push(t("recorded_by", {
				name: e.decided_by,
				channel: t(`channels.${e.channel}`).toLowerCase()
			})) : e.decided_by && n.push(e.decided_by), e.state === "replaced" && n.push(t("replaced")), e.state === "skipped" && n.push(t("skipped")), e.due_on ? n.push(t("due_on", { date: H(e.due_on, t("locale")) })) : e.days && e.state === "waiting" && n.push(t("within", { days: e.days })), n.join(" · ");
		}
		function P(e, t = "saved") {
			m.value = e, E.value = null, x.value = "", e.customer_turn?.failed ? d.host.notify("error", d.host.t("notice_failed", { email: e.customer_turn.email })) : d.host.notify("success", d.host.t(t));
		}
		async function F(e, t) {
			v.value = !0;
			try {
				P((await d.host.client.post(`${f}/${e}`)).data.document, t);
			} catch (e) {
				d.host.notify("error", d.host.error(W(e).general)), e?.response?.status === 409 && await R();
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
			P(r.document);
		}
		let I = async (e) => P((await d.host.client.delete(`${f}/steps/${T.value.id}`, { data: { reason: e } })).data.document), re = async () => P((await d.host.client.post(`${f}/portal`)).data.document, "portal_opened"), ie = async () => P((await d.host.client.post(`${f}/drop`)).data.document);
		async function L(e) {
			try {
				let { data: t } = await d.host.client.get(`${f}/steps/${e.id}/proof`, { responseType: "blob" }), n = URL.createObjectURL(t);
				Object.assign(document.createElement("a"), {
					href: n,
					download: e.proof_name
				}).click(), setTimeout(() => URL.revokeObjectURL(n), 1e4);
			} catch (e) {
				d.host.notify("error", d.host.error(W(e).general));
			}
		}
		async function R() {
			try {
				m.value = (await d.host.client.get(f)).data.document;
			} catch (e) {
				h.value = W(e).general;
			}
		}
		return g(R), (t, d) => {
			let g = S("router-link"), y = S("BasePageHeader"), R = S("BasePage");
			return _(), n(R, null, {
				default: A(() => [c(g, {
					class: "bpr-back",
					to: m.value ? `${w(V)}/projects/${m.value.project.id}` : `${w(V)}/documents`
				}, {
					default: A(() => [s("← " + C(m.value ? m.value.project.name : l.host.t("documents")), 1)]),
					_: 1
				}, 8, ["to"]), h.value ? (_(), i("p", _n, C(l.host.error(h.value)), 1)) : m.value ? (_(), i(e, { key: 2 }, [
					c(y, { title: m.value.name }, o({
						default: A(() => [a("div", yn, [c($t, {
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
					a("div", bn, [m.value.project.archived ? (_(), i("p", xn, C(l.host.t("errors.project_archived")), 1)) : m.value.state === "refused" ? (_(), i("div", Sn, [a("p", null, [a("strong", null, C(l.host.t("refused_question")), 1)]), a("div", Cn, [a("button", {
						type: "button",
						class: "bpr-btn bpr-primary",
						disabled: v.value,
						onClick: d[2] ||= (e) => F("restart")
					}, C(l.host.t("ask_new_version")), 9, wn), a("button", {
						type: "button",
						class: "bpr-btn",
						disabled: v.value,
						onClick: d[3] ||= (e) => x.value = "drop"
					}, C(l.host.t("drop")), 9, Tn)])])) : r("", !0), a("div", En, [a("div", null, [m.value.steps.length ? (_(), i("section", Dn, [a("div", On, [a("h2", null, C(l.host.t("circuit")), 1), M.value ? (_(), i("button", {
						key: 0,
						type: "button",
						class: "bpr-btn",
						onClick: d[4] ||= (e) => te(null)
					}, C(l.host.t("add_step")), 1)) : r("", !0)]), (_(!0), i(e, null, b(k.value, (t) => (_(), i(e, { key: t.round }, [t.round > 1 ? (_(), i("h3", kn, C(l.host.t("round", { number: t.round })), 1)) : r("", !0), a("ol", An, [(_(!0), i(e, null, b(t.steps, (t) => (_(), i("li", {
						key: t.id,
						class: p(`bpr-is-${t.state}`),
						"aria-current": t.state === "current" ? "step" : void 0
					}, [
						a("span", Mn, C(u[t.state] ?? t.number), 1),
						a("div", null, [
							a("strong", null, C(t.label), 1),
							a("small", null, C(ee(t)), 1),
							t.comment ? (_(), i("p", Nn, C(t.comment), 1)) : r("", !0),
							t.proof_name ? (_(), i("button", {
								key: 1,
								type: "button",
								class: "bpr-link",
								onClick: (e) => L(t)
							}, C(l.host.t("see_proof")), 9, Pn)) : r("", !0),
							t.state === "current" && !j.value && m.value.customer_turn ? (_(), n(Xt, {
								key: 2,
								host: l.host,
								turn: m.value.customer_turn,
								"customer-id": m.value.project.customer_id,
								busy: v.value,
								onNotify: d[5] ||= (e) => F("notify", "email_sent"),
								onOpenPortal: d[6] ||= (e) => x.value = "portal"
							}, null, 8, [
								"host",
								"turn",
								"customer-id",
								"busy"
							])) : t.state === "current" && !j.value ? (_(), i("div", Fn, [t.action === "deposit" ? (_(), i("button", {
								key: 0,
								type: "button",
								class: "bpr-btn bpr-primary",
								onClick: d[7] ||= (e) => x.value = "version"
							}, C(l.host.t("add_new_version")), 1)) : t.action === "task" ? (_(), i("button", {
								key: 1,
								type: "button",
								class: "bpr-btn bpr-primary",
								disabled: v.value,
								onClick: (e) => F(`steps/${t.id}/accept`)
							}, C(l.host.t("done")), 9, In)) : (_(), i(e, { key: 2 }, [a("button", {
								type: "button",
								class: "bpr-btn bpr-primary",
								onClick: d[8] ||= (e) => x.value = "accept"
							}, C(l.host.t(t.actor === "office" ? "accept" : "record_approval")), 1), a("button", {
								type: "button",
								class: "bpr-btn",
								onClick: d[9] ||= (e) => x.value = "refuse"
							}, C(l.host.t(t.actor === "office" ? "refuse" : "record_refusal")), 1)], 64))])) : r("", !0)
						]),
						M.value && N(t) ? (_(), i("div", Ln, [a("button", {
							type: "button",
							class: "bpr-link",
							"aria-label": `${l.host.t("edit")} : ${t.label}`,
							onClick: (e) => te(t)
						}, C(l.host.t("edit")), 9, Rn), a("button", {
							type: "button",
							class: "bpr-link",
							"aria-label": l.host.t("remove_named", { name: t.label }),
							onClick: (e) => {
								T.value = t, x.value = "remove";
							}
						}, C(l.host.t("remove")), 9, zn)])) : r("", !0)
					], 10, jn))), 128))])], 64))), 128))])) : (_(), i("p", Bn, C(l.host.t("filed_help")), 1)), a("details", Vn, [a("summary", null, C(l.host.t("history", { count: m.value.events.length })), 1), a("ul", Hn, [(_(!0), i(e, null, b(m.value.events, (e) => (_(), i("li", { key: e.id }, [a("small", null, C(w(U)(e.at, l.host.t("locale"))) + ", " + C(e.user_name), 1), s(C(w(Ft)(e, l.host.t, m.value)), 1)]))), 128))])])]), a("div", null, [a("section", Un, [
						a("h2", null, C(D.value.file_name), 1),
						c(un, {
							host: l.host,
							base: f,
							version: D.value
						}, null, 8, ["host", "version"]),
						a("dl", null, [
							a("dt", null, C(l.host.t("type")), 1),
							a("dd", null, C(m.value.type), 1),
							m.value.contractor ? (_(), i(e, { key: 0 }, [a("dt", null, C(l.host.t("contractor")), 1), a("dd", null, [c(g, { to: `${w(V)}/contractors/${m.value.contractor.id}` }, {
								default: A(() => [s(C(m.value.contractor.name), 1)]),
								_: 1
							}, 8, ["to"])])], 64)) : r("", !0),
							D.value.amount === null ? r("", !0) : (_(), i(e, { key: 1 }, [a("dt", null, C(l.host.t("amount")), 1), a("dd", null, C(w(Z)(D.value.amount, m.value.currency, l.host.t("locale"))), 1)], 64)),
							a("dt", null, C(l.host.t("customer")), 1),
							a("dd", null, C(m.value.project.customer), 1)
						])
					]), a("section", Wn, [a("div", Gn, [a("h2", null, C(l.host.t("versions")), 1)]), a("ul", Kn, [(_(!0), i(e, null, b(m.value.versions, (e) => (_(), i("li", { key: e.number }, [
						a("button", {
							type: "button",
							class: "bpr-link",
							"aria-pressed": e.number === D.value.number,
							onClick: (t) => E.value = e.number
						}, C(l.host.t("version_number", { number: e.number })), 9, qn),
						e.number === D.value.number ? (_(), i("strong", Jn, " · " + C(l.host.t("shown")), 1)) : r("", !0),
						a("small", null, C(e.file_name) + ", " + C(w(U)(e.at, l.host.t("locale"))) + ", " + C(e.user_name), 1)
					]))), 128))])])])])]),
					x.value === "version" ? (_(), n(gn, {
						key: 0,
						host: l.host,
						document: m.value,
						onClose: d[10] ||= (e) => x.value = "",
						onSaved: d[11] ||= (e) => P(e)
					}, null, 8, ["host", "document"])) : r("", !0),
					x.value === "accept" || x.value === "refuse" ? (_(), n(Wt, {
						key: 1,
						host: l.host,
						document: m.value,
						step: O.value,
						refusing: x.value === "refuse",
						onClose: d[12] ||= (e) => x.value = "",
						onSaved: d[13] ||= (e) => P(e)
					}, null, 8, [
						"host",
						"document",
						"step",
						"refusing"
					])) : r("", !0),
					x.value === "step" ? (_(), n(pn, {
						key: 2,
						host: l.host,
						step: T.value,
						"open-steps": m.value.steps.filter(N),
						send: ne,
						onClose: d[14] ||= (e) => x.value = ""
					}, null, 8, [
						"host",
						"step",
						"open-steps"
					])) : r("", !0),
					x.value === "remove" ? (_(), n(K, {
						key: 3,
						host: l.host,
						title: l.host.t("remove_step"),
						text: l.host.t("confirm_remove_step", { step: T.value.label }),
						"submit-label": l.host.t("remove"),
						"with-reason": "",
						action: I,
						onClose: d[15] ||= (e) => x.value = ""
					}, null, 8, [
						"host",
						"title",
						"text",
						"submit-label"
					])) : r("", !0),
					x.value === "portal" ? (_(), n(K, {
						key: 4,
						host: l.host,
						title: l.host.t("open_portal_title"),
						text: l.host.t("open_portal_text", {
							name: m.value.project.customer,
							email: m.value.customer_turn.email
						}),
						"submit-label": l.host.t("open_portal"),
						action: re,
						onClose: d[16] ||= (e) => x.value = ""
					}, null, 8, [
						"host",
						"title",
						"text",
						"submit-label"
					])) : r("", !0),
					x.value === "drop" ? (_(), n(K, {
						key: 5,
						host: l.host,
						title: l.host.t("drop"),
						text: l.host.t("confirm_drop", { name: m.value.name }),
						"submit-label": l.host.t("drop"),
						action: ie,
						onClose: d[17] ||= (e) => x.value = ""
					}, null, 8, [
						"host",
						"title",
						"text",
						"submit-label"
					])) : r("", !0)
				], 64)) : (_(), i("p", vn, C(l.host.t("loading")), 1))]),
				_: 1
			});
		};
	}
}, Xn = {
	key: 0,
	class: "bpr-notice bpr-amber"
}, Zn = { class: "bpr-fields" }, Qn = {
	key: 0,
	class: "bpr-notice bpr-amber bpr-wide"
}, $n = {
	key: 2,
	class: "bpr-quiet bpr-wide"
}, er = {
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
		}), d = y(s.project ? [s.project] : null), f = y(null), p = y(null), { busy: m, error: h, errors: b, submit: x } = G(), S = t(() => f.value?.find((e) => e.id === u.type_id)), T = t(() => !!(S.value?.needs_contractor && p.value?.length === 0));
		g(async () => {
			try {
				let [e, t] = await Promise.all([s.host.client.get(`${B}/document-types`), s.project ? null : s.host.client.get(`${B}/projects`)]);
				f.value = e.data.types, t && (d.value = t.data.projects);
			} catch (e) {
				h.value = W(e).general;
			}
		}), k(() => u.project_id, async (e) => {
			if (u.contractor_id = null, p.value = null, e) try {
				let { lots: t } = (await s.host.client.get(`${B}/projects/${e}`)).data.project;
				if (e !== u.project_id) return;
				p.value = [...new Map(t.map((e) => [e.contractor.id, {
					id: e.contractor.id,
					label: e.contractor.name
				}])).values()], p.value.length === 1 && (u.contractor_id = p.value[0].id);
			} catch (e) {
				h.value = W(e).general;
			}
		}, { immediate: !0 });
		async function E() {
			let e;
			await x(async () => {
				let t = {
					...u,
					amount: Lt(u.amount),
					contractor_id: S.value?.needs_contractor ? u.contractor_id : null
				};
				e = (await s.host.client.post("/api/v1/building-projects/documents", Q(t))).data.document;
			}) && (s.host.notify("success", s.host.t("document_added")), l("saved", e));
		}
		return (t, o) => (_(), n(I, {
			host: e.host,
			title: e.host.t("add_document"),
			"submit-label": e.host.t("add_document"),
			busy: w(m),
			ready: d.value !== null && f.value !== null && !T.value,
			error: w(h),
			onClose: o[6] ||= (e) => t.$emit("close"),
			onSubmit: E
		}, {
			default: A(() => [d.value?.length === 0 ? (_(), i("p", Xn, C(e.host.t("no_project")), 1)) : r("", !0), a("div", Zn, [
				c(q, {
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
				c(q, {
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
				T.value ? (_(), i("p", Qn, C(e.host.t("no_contractor_on_project")), 1)) : S.value?.needs_contractor && u.project_id ? (_(), n(q, {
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
				c(z, {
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
				c(z, {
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
				c(Bt, {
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
				S.value ? (_(), i("p", $n, C(S.value.steps.length ? e.host.t("will_follow", { steps: S.value.steps.map((e) => e.label).join(" → ") }) : e.host.t("will_be_filed")), 1)) : r("", !0)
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
}, tr = { key: 0 }, nr = ["data-label"], rr = ["data-label"], ir = { key: 2 }, ar = ["data-label"], or = {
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
				t.withProject ? (_(), i("th", tr, C(t.host.t("project")), 1)) : r("", !0),
				a("th", null, C(t.host.t("amount")), 1),
				a("th", null, C(t.host.t("progress")), 1),
				a("th", null, C(t.host.t("version")), 1)
			])]), a("tbody", null, [(_(!0), i(e, null, b(t.documents, (e) => (_(), i("tr", { key: e.id }, [
				a("td", null, [c(l, { to: `${w(V)}/documents/${e.id}` }, {
					default: A(() => [s(C(e.name), 1)]),
					_: 2
				}, 1032, ["to"]), a("small", null, C([e.type, e.contractor?.name].filter(Boolean).join(" · ")), 1)]),
				t.withProject ? (_(), i("td", {
					key: 0,
					"data-label": t.host.t("project")
				}, [c(l, { to: `${w(V)}/projects/${e.project.id}` }, {
					default: A(() => [s(C(e.project.name), 1)]),
					_: 2
				}, 1032, ["to"])], 8, nr)) : r("", !0),
				e.amount === null ? (_(), i("td", ir)) : (_(), i("td", {
					key: 1,
					"data-label": t.host.t("amount")
				}, C(w(Z)(e.amount, e.currency, t.host.t("locale"))), 9, rr)),
				a("td", null, [c($t, {
					host: t.host,
					document: e
				}, null, 8, ["host", "document"])]),
				a("td", { "data-label": t.host.t("version") }, C(e.version), 9, ar)
			]))), 128))])]);
		};
	}
}, sr = { class: "bpr" }, cr = { class: "bpr-tabs" }, lr = ["aria-pressed", "onClick"], ur = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, dr = {
	key: 1,
	class: "bpr-quiet"
}, fr = {
	key: 2,
	class: "bpr-card"
}, pr = {
	key: 0,
	class: "bpr-empty"
}, mr = ["disabled"], hr = {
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
				let { data: n } = await l.host.client.get(`${B}/documents`, { params: {
					view: t,
					page: e
				} });
				if (t !== u.value) return;
				d.value = e === 1 ? n.documents : [...d.value, ...n.documents], f.value = n.counts, m.value = n.more, p.value = e;
			} catch (e) {
				g.value = W(e).general;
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
					a("div", sr, [
						a("div", cr, [(_(), i(e, null, b(o, (e) => a("button", {
							key: e,
							type: "button",
							"aria-pressed": e === u.value,
							onClick: (t) => u.value = e
						}, [a("strong", null, C(f.value?.[e] ?? "…"), 1), s(C(t.host.t(`views.${e}`)), 1)], 8, lr)), 64))]),
						g.value ? (_(), i("p", ur, C(t.host.error(g.value)), 1)) : d.value === null ? (_(), i("p", dr, C(t.host.t("loading")), 1)) : (_(), i("div", fr, [d.value.length === 0 ? (_(), i("p", pr, C(t.host.t(`no_document.${u.value}`)), 1)) : (_(), n(or, {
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
						}, C(t.host.t("older")), 9, mr)) : r("", !0)
					]),
					v.value ? (_(), n(er, {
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
}, gr = { class: "bpr-fields" }, _r = {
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
		}), { busy: s, error: l, errors: u, submit: d } = G();
		async function f() {
			await d(() => r.send({
				label: o.label,
				from_contractor: o.from === "contractor"
			})) && i("close");
		}
		return (t, r) => (_(), n(I, {
			host: e.host,
			title: e.host.t(e.type ? "edit_type" : "new_type"),
			"submit-label": e.host.t("save"),
			busy: w(s),
			error: w(l),
			onClose: r[2] ||= (e) => t.$emit("close"),
			onSubmit: f
		}, {
			default: A(() => [a("div", gr, [c(z, {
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
			]), c(q, {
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
}, vr = { class: "bpr" }, yr = { class: "bpr-quiet" }, br = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, xr = {
	key: 1,
	class: "bpr-quiet"
}, Sr = { class: "bpr-card-head" }, Cr = { class: "bpr-tools-inline" }, wr = ["aria-label", "onClick"], Tr = ["aria-label", "onClick"], Er = ["onClick"], Dr = {
	key: 0,
	class: "bpr-empty"
}, Or = {
	key: 1,
	class: "bpr-steps"
}, kr = {
	class: "bpr-dot",
	"aria-hidden": "true"
}, Ar = { class: "bpr-tools-inline" }, jr = [
	"aria-label",
	"disabled",
	"onClick"
], Mr = ["aria-label", "onClick"], Nr = [
	"aria-label",
	"disabled",
	"onClick"
], Pr = {
	__name: "DocumentTypesPage",
	props: { host: {
		type: Object,
		required: !0
	} },
	setup(t) {
		let o = t, l = `${B}/document-types`, u = y(null), d = y(""), f = y(!1), p = y(""), m = y(null), h = y(-1);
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
				o.host.notify("error", o.host.error(W(e).general));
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
				d.value = W(e).general;
			}
		}), (o, l) => {
			let g = S("router-link"), y = S("BasePageHeader"), k = S("BasePage");
			return _(), n(k, null, {
				default: A(() => [
					c(g, {
						class: "bpr-back",
						to: `${w(V)}/documents`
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
					a("div", vr, [
						a("p", yr, C(t.host.t("document_types_help")), 1),
						d.value ? (_(), i("p", br, C(t.host.error(d.value)), 1)) : u.value === null ? (_(), i("p", xr, C(t.host.t("loading")), 1)) : r("", !0),
						(_(!0), i(e, null, b(u.value ?? [], (n) => (_(), i("section", {
							key: n.id,
							class: "bpr-card"
						}, [a("div", Sr, [a("h2", null, [s(C(n.label), 1), a("small", null, C(t.host.t("comes_from")) + " : " + C(t.host.t(n.from_contractor ? "from_contractor" : "from_office")), 1)]), a("div", Cr, [
							a("button", {
								type: "button",
								class: "bpr-link",
								"aria-label": `${t.host.t("edit")} : ${n.label}`,
								onClick: (e) => v("type", n)
							}, C(t.host.t("edit")), 9, wr),
							a("button", {
								type: "button",
								class: "bpr-link",
								"aria-label": t.host.t("delete", { label: n.label }),
								onClick: (e) => v("delete", n)
							}, C(t.host.t("delete_short")), 9, Tr),
							a("button", {
								type: "button",
								class: "bpr-btn",
								onClick: (e) => v("step", n)
							}, C(t.host.t("add_step")), 9, Er)
						])]), n.steps.length === 0 ? (_(), i("p", Dr, C(t.host.t("no_step")), 1)) : (_(), i("ol", Or, [(_(!0), i(e, null, b(n.steps, (e, o) => (_(), i("li", { key: o }, [
							a("span", kr, C(o + 1), 1),
							a("div", null, [a("strong", null, C(e.label), 1), a("small", null, C([
								w(Y)(e, t.host.t),
								t.host.t(`actions.${e.action}`),
								e.days && t.host.t("within", { days: e.days })
							].filter(Boolean).join(" · ")), 1)]),
							a("div", Ar, [
								o ? (_(), i("button", {
									key: 0,
									type: "button",
									class: "bpr-link",
									"aria-label": `${t.host.t("move_up")} : ${e.label}`,
									disabled: f.value,
									onClick: (e) => D(n, E(n.steps, o))
								}, C(t.host.t("move_up")), 9, jr)) : r("", !0),
								a("button", {
									type: "button",
									class: "bpr-link",
									"aria-label": `${t.host.t("edit")} : ${e.label}`,
									onClick: (e) => v("step", n, o)
								}, C(t.host.t("edit")), 9, Mr),
								a("button", {
									type: "button",
									class: "bpr-link",
									"aria-label": t.host.t("remove_named", { name: e.label }),
									disabled: f.value,
									onClick: (e) => D(n, n.steps.filter((e, t) => t !== o))
								}, C(t.host.t("remove")), 9, Nr)
							])
						]))), 128))]))]))), 128))
					]),
					p.value === "type" ? (_(), n(_r, {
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
					p.value === "step" ? (_(), n(pn, {
						key: 1,
						host: t.host,
						step: m.value.steps[h.value],
						send: T,
						onClose: l[2] ||= (e) => p.value = ""
					}, null, 8, ["host", "step"])) : r("", !0),
					p.value === "delete" ? (_(), n(K, {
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
}, Fr = {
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
			task: "Agit, puis confirme"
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
			task: "Acts, then confirms"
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
}, Ir = /^\/[^/]+\/customer\/documents(\/\d+)?\/?$/;
function Lr(e, t, n, r = window.location.pathname) {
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
	let o = Ir.test(r) ? r : null;
	return e.afterEach((n, r) => {
		if (String(n.name).startsWith(`${t}.portal.`) && (o = null), o && n.name === "customer-portal.dashboard" && r.name === "customer-portal.login") {
			let t = o;
			o = null, e.replace(t);
		}
	}), !0;
}
// Modules/BuildingProjects/resources/js/PortalAnswerDialog.vue
var Rr = { class: "bpr-fields" }, zr = {
	key: 0,
	class: "bpr-wide"
}, Br = { class: "bpr-check" }, Vr = ["aria-invalid", "aria-describedby"], Hr = {
	key: 0,
	id: "bpr-unread",
	class: "bpr-error",
	role: "alert"
}, Ur = { class: "bpr-quiet" }, Wr = {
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
		let o = e, l = t, u = o.document.pending.action === "task", d = y(!1), f = y(!1), p = y(""), { busy: m, error: h, errors: g, submit: v } = G();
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
		return (t, o) => (_(), n(I, {
			host: e.host,
			title: e.host.t(e.refusing ? "portal.refuse_title" : u ? "portal.confirm_title" : "portal.accept_title"),
			"submit-label": e.host.t(e.refusing ? "refuse" : u ? "done" : "accept"),
			busy: w(m),
			error: w(h),
			onClose: o[2] ||= (e) => t.$emit("close", !!w(h)),
			onSubmit: b
		}, {
			default: A(() => [
				a("p", null, [a("strong", null, C(e.document.name), 1), s(", " + C([e.host.t("version_number", { number: e.document.pending.version }).toLowerCase(), w(Z)(e.document.amount, e.document.currency, e.host.t("locale"))].filter(Boolean).join(", ")), 1)]),
				a("div", Rr, [!e.refusing && !u ? (_(), i("div", zr, [a("label", Br, [j(a("input", {
					"onUpdate:modelValue": o[0] ||= (e) => d.value = e,
					type: "checkbox",
					"aria-invalid": f.value ? "true" : void 0,
					"aria-describedby": f.value ? "bpr-unread" : void 0
				}, null, 8, Vr), [[T, d.value]]), s(C(e.host.t("portal.i_accept")), 1)]), f.value ? (_(), i("p", Hr, C(e.host.t("portal.tick_first")), 1)) : r("", !0)])) : r("", !0), c(z, {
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
				a("p", Ur, C(e.host.t("portal.what_is_kept", { company: e.office })), 1)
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
}, Gr = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, Kr = {
	key: 1,
	class: "bpr-quiet"
}, qr = { class: "bpr" }, Jr = {
	key: 0,
	class: "bpr-notice bpr-blue"
}, Yr = { class: "bpr-pills" }, Xr = { key: 0 }, Zr = {
	key: 1,
	class: "bpr-comment"
}, Qr = { key: 2 }, $r = { class: "bpr-two" }, ei = { class: "bpr-card bpr-pad" }, ti = { class: "bpr-card bpr-pad" }, ni = { class: "bpr-pills" }, ri = ["aria-pressed", "onClick"], ii = {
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
		let l = o, u = `${oe(l.company)}/${l.id}`, d = l.host.t("locale"), f = y(null), m = y(""), h = y(""), v = y(""), x = y(null), T = t(() => f.value.pending?.action === "task"), E = t(() => f.value.versions.find((e) => e.number === x.value) ?? f.value.versions[0]), D = t(() => (f.value.pending ? f.value.answers.filter((e) => e.state === "refused") : f.value.answers).slice(0, 1));
		function O(e) {
			f.value = e.document, m.value = e.company, x.value = null;
		}
		async function k() {
			try {
				O((await l.host.client.get(u)).data);
			} catch (e) {
				h.value = W(e).general;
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
				}, 8, ["to"]), h.value ? (_(), i("p", Gr, C(o.host.error(h.value)), 1)) : f.value ? (_(), i(e, { key: 2 }, [
					c(y, { title: f.value.name }, null, 8, ["title"]),
					a("div", qr, [
						f.value.pending ? (_(), i("section", Jr, [
							a("h2", null, C(o.host.t("portal.your_answer_awaited")), 1),
							a("p", null, C(o.host.t(T.value ? "portal.how_to_confirm" : "portal.how_to_answer", { company: m.value })), 1),
							a("div", Yr, [a("button", {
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
							class: p(["bpr-notice", `bpr-${w(X)(e).tone}`])
						}, [
							a("p", null, [a("strong", null, C(o.host.t(`portal.you_${w(X)(e).key}`, {
								version: e.version,
								date: w(U)(e.at, w(d))
							})), 1)]),
							e.own ? r("", !0) : (_(), i("p", Xr, C(o.host.t("portal.recorded_by_office", { company: m.value })), 1)),
							e.comment ? (_(), i("p", Zr, C(e.comment), 1)) : r("", !0),
							e.state === "refused" && !f.value.pending ? (_(), i("p", Qr, C(o.host.t("portal.after_refusal", { company: m.value })), 1)) : r("", !0)
						], 2))), 128)),
						a("div", $r, [a("section", ei, [a("h2", null, C(o.host.t("version_number", { number: E.value.number })), 1), c(un, {
							host: o.host,
							base: u,
							version: E.value
						}, null, 8, ["host", "version"])]), a("section", ti, [
							a("h2", null, C(o.host.t("portal.about")), 1),
							a("dl", null, [
								a("dt", null, C(o.host.t("project")), 1),
								a("dd", null, C(f.value.project), 1),
								a("dt", null, C(o.host.t("type")), 1),
								a("dd", null, C(f.value.type), 1),
								f.value.contractor ? (_(), i(e, { key: 0 }, [a("dt", null, C(o.host.t("contractor")), 1), a("dd", null, C(f.value.contractor), 1)], 64)) : r("", !0),
								E.value.amount === null ? r("", !0) : (_(), i(e, { key: 1 }, [a("dt", null, C(o.host.t("amount")), 1), a("dd", null, C(w(Z)(E.value.amount, f.value.currency, w(d))), 1)], 64)),
								f.value.pending ? (_(), i(e, { key: 2 }, [a("dt", null, C(o.host.t("portal.handed_over_on")), 1), a("dd", null, C(w(H)(f.value.pending.since, w(d))), 1)], 64)) : r("", !0),
								f.value.pending?.due_on ? (_(), i(e, { key: 3 }, [a("dt", null, C(o.host.t("portal.answer_before")), 1), a("dd", null, C(w(H)(f.value.pending.due_on, w(d))), 1)], 64)) : r("", !0)
							]),
							f.value.versions.length > 1 ? (_(), i(e, { key: 0 }, [a("h3", null, C(o.host.t("versions")), 1), a("div", ni, [(_(!0), i(e, null, b(f.value.versions, (e) => (_(), i("button", {
								key: e.number,
								type: "button",
								class: "bpr-link",
								"aria-pressed": e.number === E.value.number,
								onClick: (t) => x.value = e.number
							}, C(o.host.t("version_number", { number: e.number })), 9, ri))), 128))])], 64)) : r("", !0)
						])])
					]),
					v.value ? (_(), n(Wr, {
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
				], 64)) : (_(), i("p", Kr, C(o.host.t("loading")), 1))]),
				_: 1
			});
		};
	}
}, ai = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, oi = {
	key: 1,
	class: "bpr-quiet"
}, si = {
	key: 2,
	class: "bpr"
}, ci = {
	key: 0,
	class: "bpr-card bpr-pad bpr-quiet"
}, li = { class: "bpr-card" }, ui = ["data-label"], di = ["data-label"], fi = { key: 1 }, pi = {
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
				f.value = (await l.host.client.get(oe(l.company))).data.documents;
			} catch (e) {
				m.value = W(e).general;
			}
		}), (t, l) => {
			let g = S("BasePageHeader"), y = S("router-link"), x = S("BasePage");
			return _(), n(x, null, {
				default: A(() => [c(g, { title: o.host.t("documents") }, null, 8, ["title"]), m.value ? (_(), i("p", ai, C(o.host.error(m.value)), 1)) : f.value ? (_(), i("div", si, [
					a("h2", null, C(h.value.length ? o.host.t("portal.awaited_count", { count: h.value.length }) : o.host.t("portal.nothing_awaited")), 1),
					h.value.length ? r("", !0) : (_(), i("p", ci, C(o.host.t("portal.nothing_help")), 1)),
					(_(!0), i(e, null, b(h.value, (t) => (_(), i("article", {
						key: t.id,
						class: "bpr-card bpr-pad bpr-awaited"
					}, [a("div", null, [
						a("h3", null, C(t.name), 1),
						a("p", null, C([
							t.type,
							t.contractor,
							w(Z)(t.amount, t.currency, w(d))
						].filter(Boolean).join(" · ")), 1),
						a("p", null, [s(C(t.project) + " · " + C(o.host.t("portal.handed_over", { date: w(H)(t.pending.since, w(d)) })), 1), t.pending.due_on ? (_(), i(e, { key: 0 }, [s(" · " + C(o.host.t("portal.answer_by", { date: w(H)(t.pending.due_on, w(d)) })), 1)], 64)) : r("", !0)])
					]), c(y, {
						class: "bpr-btn bpr-primary",
						to: `${u}/${t.id}`,
						"aria-label": `${o.host.t("portal.read_and_answer")} : ${t.name}`
					}, {
						default: A(() => [s(C(o.host.t("portal.read_and_answer")), 1)]),
						_: 1
					}, 8, ["to", "aria-label"])]))), 128)),
					v.value.length ? (_(), i(e, { key: 1 }, [a("h2", null, C(o.host.t("portal.your_answers")), 1), a("section", li, [a("table", null, [a("thead", null, [a("tr", null, [
						a("th", null, C(o.host.t("document")), 1),
						a("th", null, C(o.host.t("project")), 1),
						a("th", null, C(o.host.t("amount")), 1),
						a("th", null, C(o.host.t("portal.your_answer")), 1)
					])]), a("tbody", null, [(_(!0), i(e, null, b(v.value, (e) => (_(), i("tr", { key: e.id }, [
						a("td", null, [c(y, { to: `${u}/${e.id}` }, {
							default: A(() => [s(C(e.name), 1)]),
							_: 2
						}, 1032, ["to"]), a("small", null, C([e.type, e.contractor].filter(Boolean).join(" · ")), 1)]),
						a("td", { "data-label": o.host.t("project") }, C(e.project), 9, ui),
						e.amount === null ? (_(), i("td", fi)) : (_(), i("td", {
							key: 0,
							"data-label": o.host.t("amount")
						}, C(w(Z)(e.amount, e.currency, w(d))), 9, di)),
						a("td", null, [a("span", { class: p(["bpr-pill", `bpr-${w(X)(e.answer).tone}`]) }, C(o.host.t(w(X)(e.answer).text)), 3), a("small", null, C(w(U)(e.answer.at, w(d))), 1)])
					]))), 128))])])])], 64)) : r("", !0)
				])) : (_(), i("p", oi, C(o.host.t("loading")), 1))]),
				_: 1
			});
		};
	}
}, mi = {
	key: 0,
	class: "bpr-notice bpr-amber"
}, hi = { class: "bpr-fields" }, gi = {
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
				d.value = (await s.host.client.get(`${B}/contractors`)).data.contractors;
			} catch (e) {
				p.value = W(e).general;
			}
		});
		async function b() {
			f.value = !0, p.value = "", m.value = {};
			try {
				let { data: e } = await s.host.client.post(`${B}/projects/${s.projectId}/lots`, u);
				s.host.notify("success", s.host.t("saved")), l("saved", e.project);
			} catch (e) {
				({fields: m.value, general: p.value} = W(e));
			} finally {
				f.value = !1;
			}
		}
		return (t, o) => (_(), n(I, {
			host: e.host,
			title: e.host.t("add_contractor"),
			"submit-label": e.host.t("add"),
			busy: f.value,
			ready: d.value !== null,
			error: p.value,
			onClose: o[2] ||= (e) => t.$emit("close"),
			onSubmit: b
		}, {
			default: A(() => [d.value?.length === 0 ? (_(), i("p", mi, C(e.host.t("no_contractor")), 1)) : r("", !0), a("div", hi, [c(q, {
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
			]), c(z, {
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
}, _i = { class: "bpr-card" }, vi = { class: "bpr-card-head" }, yi = {
	key: 0,
	class: "bpr-empty",
	role: "alert"
}, bi = {
	key: 1,
	class: "bpr-empty"
}, xi = {
	key: 2,
	class: "bpr-empty"
}, Si = {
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
				o.value = (await t.host.client.get(`${B}/documents`, { params: { project_id: t.project.id } })).data.documents;
			} catch (e) {
				s.value = W(e).general;
			}
		}), (t, l) => (_(), i("section", _i, [
			a("div", vi, [a("h2", null, C(e.host.t("documents")), 1), e.project.archived ? r("", !0) : (_(), i("button", {
				key: 0,
				type: "button",
				class: "bpr-btn",
				onClick: l[0] ||= (e) => c.value = !0
			}, C(e.host.t("add_document")), 1))]),
			s.value ? (_(), i("p", yi, C(e.host.error(s.value)), 1)) : o.value === null ? (_(), i("p", bi, C(e.host.t("loading")), 1)) : o.value.length === 0 ? (_(), i("p", xi, C(e.host.t("no_document.project")), 1)) : (_(), n(or, {
				key: 3,
				host: e.host,
				documents: o.value
			}, null, 8, ["host", "documents"])),
			c.value ? (_(), n(er, {
				key: 4,
				host: e.host,
				project: e.project,
				onClose: l[1] ||= (e) => c.value = !1,
				onSaved: l[2] ||= (t) => e.host.go(`documents/${t.id}`)
			}, null, 8, ["host", "project"])) : r("", !0)
		]));
	}
}, Ci = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, wi = {
	key: 1,
	class: "bpr-quiet"
}, Ti = { class: "bpr-pills" }, Ei = {
	key: 0,
	class: "bpr-pill bpr-grey"
}, Di = { class: "bpr" }, Oi = {
	key: 0,
	class: "bpr-notice bpr-red"
}, ki = { class: "bpr-two" }, Ai = { class: "bpr-card" }, ji = { class: "bpr-card-head" }, Mi = {
	key: 0,
	class: "bpr-empty"
}, Ni = { key: 1 }, Pi = { key: 0 }, Fi = { class: "bpr-hidden" }, Ii = ["data-label"], Li = { key: 0 }, Ri = ["aria-label", "onClick"], zi = { class: "bpr-card bpr-pad" }, Bi = {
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
		let l = o, u = y(null), d = y(""), f = y(!1), p = y(!1), m = y(null), h = y(!1), v = `${B}/projects/${l.id}`, x = t(() => [...new Set(u.value.lots.filter((e) => e.contractor.insurance_status === "expired").map((e) => e.contractor.name))].join(", "));
		g(async () => {
			try {
				u.value = (await l.host.client.get(v)).data.project;
			} catch (e) {
				d.value = W(e).general;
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
				l.host.notify("error", l.host.error(W(e).general));
			}
		}
		return (t, l) => {
			let g = S("router-link"), v = S("BasePageHeader"), y = S("BasePage");
			return _(), n(y, null, {
				default: A(() => [c(g, {
					class: "bpr-back",
					to: `${w(V)}/projects`
				}, {
					default: A(() => [s("← " + C(o.host.t("back_projects")), 1)]),
					_: 1
				}, 8, ["to"]), d.value ? (_(), i("p", Ci, C(o.host.error(d.value)), 1)) : u.value ? (_(), i(e, { key: 2 }, [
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
						default: A(() => [a("div", Ti, [c(J, {
							host: o.host,
							kind: "phases",
							value: u.value.phase
						}, null, 8, ["host", "value"]), u.value.archived ? (_(), i("span", Ei, C(o.host.t("archived")), 1)) : r("", !0)])]),
						_: 1
					}, 8, ["title"]),
					a("div", Di, [
						x.value ? (_(), i("p", Oi, C(o.host.t("project_expired", { names: x.value })), 1)) : r("", !0),
						a("div", ki, [a("section", Ai, [a("div", ji, [a("h2", null, C(o.host.t("project_contractors")), 1), u.value.archived ? r("", !0) : (_(), i("button", {
							key: 0,
							type: "button",
							class: "bpr-btn",
							onClick: l[2] ||= (e) => p.value = !0
						}, C(o.host.t("add_contractor")), 1))]), u.value.lots.length === 0 ? (_(), i("p", Mi, C(o.host.t("no_lot")), 1)) : (_(), i("table", Ni, [a("thead", null, [a("tr", null, [
							a("th", null, C(o.host.t("lot")), 1),
							a("th", null, C(o.host.t("contractor")), 1),
							a("th", null, C(o.host.t("insurance")), 1),
							u.value.archived ? r("", !0) : (_(), i("th", Pi, [a("span", Fi, C(o.host.t("remove")), 1)]))
						])]), a("tbody", null, [(_(!0), i(e, null, b(u.value.lots, (e) => (_(), i("tr", { key: e.id }, [
							a("td", null, [a("strong", null, C(e.label), 1)]),
							a("td", null, [c(g, { to: `${w(V)}/contractors/${e.contractor.id}` }, {
								default: A(() => [s(C(e.contractor.name), 1)]),
								_: 2
							}, 1032, ["to"]), a("small", null, C(e.contractor.contact?.phone), 1)]),
							a("td", { "data-label": o.host.t("insurance") }, [c(J, {
								host: o.host,
								kind: "insurance_states",
								value: e.contractor.insurance_status
							}, null, 8, ["host", "value"])], 8, Ii),
							u.value.archived ? r("", !0) : (_(), i("td", Li, [a("button", {
								type: "button",
								class: "bpr-link",
								"aria-label": o.host.t("remove_named", { name: `${e.contractor.name}, ${e.label}` }),
								onClick: (t) => m.value = e
							}, C(o.host.t("remove")), 9, Ri)]))
						]))), 128))])]))]), a("section", zi, [a("h2", null, C(o.host.t("project")), 1), a("dl", null, [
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
							a("dd", null, C(w(H)(u.value.starts_on, o.host.t("locale")) || o.host.t("not_set")), 1)
						])])]),
						c(Si, {
							host: o.host,
							project: u.value
						}, null, 8, ["host", "project"])
					]),
					f.value ? (_(), n(bt, {
						key: 0,
						host: o.host,
						project: u.value,
						onClose: l[3] ||= (e) => f.value = !1,
						onSaved: l[4] ||= (e) => {
							u.value = e, f.value = !1;
						}
					}, null, 8, ["host", "project"])) : r("", !0),
					p.value ? (_(), n(gi, {
						key: 1,
						host: o.host,
						"project-id": u.value.id,
						onClose: l[5] ||= (e) => p.value = !1,
						onSaved: l[6] ||= (e) => {
							u.value = e, p.value = !1;
						}
					}, null, 8, ["host", "project-id"])) : r("", !0),
					m.value ? (_(), n(K, {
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
					h.value ? (_(), n(K, {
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
				], 64)) : (_(), i("p", wi, C(o.host.t("loading")), 1))]),
				_: 1
			});
		};
	}
}, Vi = { class: "bpr" }, Hi = { class: "bpr-tools" }, Ui = ["placeholder", "aria-label"], Wi = ["aria-label"], Gi = { value: "" }, Ki = ["value"], qi = { class: "bpr-check" }, Ji = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, Yi = {
	key: 1,
	class: "bpr-quiet"
}, Xi = {
	key: 2,
	class: "bpr-card"
}, Zi = {
	key: 0,
	class: "bpr-empty"
}, Qi = { key: 1 }, $i = ["data-label"], ea = ["data-label"], ta = ["data-label"], na = {
	key: 0,
	class: "bpr-error"
}, ra = {
	__name: "ProjectsPage",
	props: { host: {
		type: Object,
		required: !0
	} },
	setup(o) {
		let l = o, u = y(null), d = y(""), f = y(""), p = y(""), m = y(!1), h = y(!1), g = t(() => u.value.filter((e) => (!p.value || e.phase === p.value) && ue(f.value, [
			e.name,
			e.customer.name,
			e.address,
			...e.contractors
		])));
		return k(m, async (e) => {
			u.value = null, d.value = "";
			try {
				let { data: t } = await l.host.client.get(`${B}/projects`, { params: e ? { archived: 1 } : {} });
				e === m.value && (u.value = t.projects);
			} catch (e) {
				d.value = W(e).general;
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
					a("div", Vi, [a("div", Hi, [
						j(a("input", {
							"onUpdate:modelValue": l[1] ||= (e) => f.value = e,
							type: "search",
							placeholder: o.host.t("search_projects"),
							"aria-label": o.host.t("search_projects")
						}, null, 8, Ui), [[O, f.value]]),
						j(a("select", {
							"onUpdate:modelValue": l[2] ||= (e) => p.value = e,
							"aria-label": o.host.t("phase")
						}, [a("option", Gi, C(o.host.t("all_phases")), 1), (_(!0), i(e, null, b(w(se), (e) => (_(), i("option", {
							key: e,
							value: e
						}, C(o.host.t(`phases.${e}`)), 9, Ki))), 128))], 8, Wi), [[D, p.value]]),
						a("label", qi, [j(a("input", {
							"onUpdate:modelValue": l[3] ||= (e) => m.value = e,
							type: "checkbox"
						}, null, 512), [[T, m.value]]), s(" " + C(o.host.t("show_archived")), 1)])
					]), d.value ? (_(), i("p", Ji, C(o.host.error(d.value)), 1)) : u.value === null ? (_(), i("p", Yi, C(o.host.t("loading")), 1)) : (_(), i("div", Xi, [g.value.length === 0 ? (_(), i("p", Zi, C(o.host.t(u.value.length ? "none_match" : m.value ? "none_archived" : "none_project")), 1)) : (_(), i("table", Qi, [a("thead", null, [a("tr", null, [
						a("th", null, C(o.host.t("project")), 1),
						a("th", null, C(o.host.t("customer")), 1),
						a("th", null, C(o.host.t("phase")), 1),
						a("th", null, C(o.host.t("contractors")), 1)
					])]), a("tbody", null, [(_(!0), i(e, null, b(g.value, (e) => (_(), i("tr", { key: e.id }, [
						a("td", null, [c(y, { to: `${w(V)}/projects/${e.id}` }, {
							default: A(() => [s(C(e.name), 1)]),
							_: 2
						}, 1032, ["to"]), a("small", null, C(e.address), 1)]),
						a("td", { "data-label": o.host.t("customer") }, C(e.customer.name), 9, $i),
						a("td", { "data-label": o.host.t("phase") }, [c(J, {
							host: o.host,
							kind: "phases",
							value: e.phase
						}, null, 8, ["host", "value"])], 8, ea),
						a("td", { "data-label": o.host.t("contractors") }, [s(C(e.contractors.length), 1), e.expired_insurances ? (_(), i("small", na, C(o.host.t("expired_count", { count: e.expired_insurances })), 1)) : r("", !0)], 8, ta)
					]))), 128))])]))]))]),
					h.value ? (_(), n(bt, {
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
}, $ = "building-projects", ia = "building-projects:manage-projects", aa = Object.keys(Fr.en.building_projects.errors);
window.InvoiceShelf.booting((e, t, n) => {
	n.addMessages(Fr);
	let r = (t, n) => e.config.globalProperties.$t(`building_projects.${t}`, n ?? {}), i = {
		client: n.client,
		t: r,
		error: (e) => r(`errors.${aa.includes(e) ? e : "invalid"}`),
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
			ra,
			"projects"
		],
		[
			"project",
			"projects/:id(\\d+)",
			Bi,
			"project"
		],
		[
			"documents",
			"documents",
			hr,
			"documents"
		],
		[
			"document",
			"documents/:id(\\d+)",
			Yn,
			"document"
		],
		[
			"document-types",
			"documents/types",
			Pr,
			"document_types"
		],
		[
			"contractors",
			"contractors",
			_t,
			"contractors"
		],
		[
			"contractor",
			"contractors/:id(\\d+)",
			He,
			"contractor"
		]
	]) n.registerPage({
		id: e,
		module: $,
		path: t,
		component: a(r),
		meta: {
			ability: ia,
			title: `building_projects.${i}`
		}
	});
	Lr(t, $, [["documents", a(pi)], ["documents/:id(\\d+)", a(ii)]]), n.registerEntityPanel("customer", {
		id: `${$}.customer-projects`,
		component: l({
			props: { context: {
				type: Object,
				required: !0
			} },
			setup: (e) => () => {
				let t = e.context.record();
				return t && e.context.can(ia) ? d(kt, {
					key: t.id,
					customerId: t.id,
					host: i
				}) : null;
			}
		})
	});
});
