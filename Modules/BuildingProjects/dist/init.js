const { Fragment: e, computed: t, createBlock: n, createCommentVNode: r, createElementBlock: i, createElementVNode: a, createSlots: o, createTextVNode: s, createVNode: c, defineComponent: l, guardReactiveProps: u, h: d, mergeProps: f, normalizeClass: p, normalizeProps: m, onBeforeUnmount: h, onMounted: g, openBlock: _, reactive: v, ref: y, renderList: b, renderSlot: x, resolveComponent: S, toDisplayString: C, unref: w, vModelCheckbox: T, vModelDynamic: E, vModelSelect: D, vModelText: O, watch: k, withCtx: A, withDirectives: j, withKeys: M, withModifiers: N } = window.__invoiceshelf_vue;
// Modules/BuildingProjects/resources/js/FormDialog.vue
var ee = {
	key: 0,
	class: "bpr-dialog-error bpr-red",
	role: "alert"
}, P = { class: "bpr-dialog-body" }, F = { class: "bpr-dialog-foot" }, I = ["disabled"], te = ["disabled"], L = {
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
			}, C(e.submitLabel ? e.host.t("cancel") : e.host.t("close")), 9, I), e.submitLabel ? (_(), i("button", {
				key: 0,
				type: "submit",
				class: "bpr-btn bpr-primary",
				disabled: e.busy || !e.ready
			}, C(e.submitLabel), 9, te)) : r("", !0)])
		], 32)], 544));
	}
}, ne = {
	key: 0,
	"aria-hidden": "true"
}, re = ["id"], R = {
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
			a("label", { for: t }, [s(C(e.label), 1), e.required ? (_(), i("span", ne, " *")) : r("", !0)]),
			x(n.$slots, "default", {
				id: t,
				describedby: e.error || e.hint ? `${t}-help` : void 0,
				invalid: e.error ? "true" : void 0
			}),
			e.error || e.hint ? (_(), i("p", {
				key: 0,
				id: `${t}-help`,
				class: p(e.error ? "bpr-error" : "bpr-quiet")
			}, C(e.error ? e.host.error(e.error) : e.hint), 11, re)) : r("", !0)
		], 2));
	}
}, ie = [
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
		return (t, r) => (_(), n(R, m(u({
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
			}, null, 8, ie)), [[O, s.value]]) : j((_(), i("input", {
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
}, B = "/api/v1/building-projects", V = "/admin/modules/building-projects", oe = [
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
var ue = {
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
		return (t, o) => (_(), n(L, {
			host: e.host,
			title: e.title,
			"submit-label": e.submitLabel,
			busy: w(u),
			error: w(d),
			onClose: o[1] ||= (e) => t.$emit("close"),
			onSubmit: m
		}, {
			default: A(() => [a("p", null, C(e.text), 1), e.withReason ? (_(), i("div", ue, [c(z, {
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
}, de = [
	"id",
	"value",
	"required",
	"aria-describedby",
	"aria-invalid"
], fe = {
	value: "",
	disabled: ""
}, pe = ["value"], q = {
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
		return (r, o) => (_(), n(R, m(u({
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
			}, [a("option", fe, C(t.host.t("choose")), 1), (_(!0), i(e, null, b(t.options, (e) => (_(), i("option", {
				key: e.id,
				value: e.id
			}, C(e.label), 9, pe))), 128))], 40, de)]),
			_: 1
		}, 16));
	}
}, me = { class: "bpr-fields" }, he = { class: "bpr-fields" }, ge = ["onClick"], _e = { class: "bpr-fields" }, ve = {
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
		return (t, o) => (_(), n(L, {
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
				a("div", me, [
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
					a("div", he, [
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
					}, C(r.host.t("remove_contact")), 9, ge)
				]))), 128)),
				a("button", {
					type: "button",
					class: "bpr-btn",
					onClick: T
				}, C(r.host.t("add_contact")), 1),
				a("h3", null, C(r.host.t("insurance")), 1),
				a("div", _e, [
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
}, ye = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, be = {
	key: 1,
	class: "bpr-quiet"
}, xe = { class: "bpr-pills" }, Se = { class: "bpr-quiet" }, Ce = {
	key: 0,
	class: "bpr-pill bpr-grey"
}, we = { class: "bpr" }, Te = { class: "bpr-two" }, Ee = { class: "bpr-card" }, De = { class: "bpr-card-head" }, Oe = {
	key: 0,
	class: "bpr-empty"
}, ke = { key: 1 }, Ae = ["href"], je = ["href"], Me = { class: "bpr-card" }, Ne = { class: "bpr-card-head" }, Pe = {
	key: 0,
	class: "bpr-empty"
}, Fe = { key: 1 }, Ie = ["data-label"], Le = ["data-label"], Re = { class: "bpr-card bpr-pad" }, ze = { class: "bpr-card bpr-pad" }, Be = { class: "bpr-note" }, Ve = {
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
				}, 8, ["to"]), f.value ? (_(), i("p", ye, C(o.host.error(f.value)), 1)) : u.value ? (_(), i(e, { key: 2 }, [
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
						default: A(() => [a("div", xe, [a("span", Se, C(u.value.type.label) + " · " + C(u.value.trade.label), 1), u.value.archived ? (_(), i("span", Ce, C(o.host.t("archived")), 1)) : r("", !0)])]),
						_: 1
					}, 8, ["title"]),
					a("div", we, [T.value ? (_(), i("p", {
						key: 0,
						class: p(["bpr-notice", u.value.insurance_status === "expired" ? "bpr-red" : "bpr-amber"])
					}, C(o.host.t(T.value, { date: x.value })), 3)) : r("", !0), a("div", Te, [a("div", null, [a("section", Ee, [a("div", De, [a("h2", null, C(o.host.t("contacts")), 1), u.value.archived ? r("", !0) : (_(), i("button", {
						key: 0,
						type: "button",
						class: "bpr-btn",
						onClick: l[2] ||= (e) => m.value = "contact"
					}, C(o.host.t("add_contact")), 1))]), u.value.contacts.length === 0 ? (_(), i("p", Oe, C(o.host.t("to_fill")), 1)) : (_(), i("table", ke, [a("thead", null, [a("tr", null, [
						a("th", null, C(o.host.t("name")), 1),
						a("th", null, C(o.host.t("email")), 1),
						a("th", null, C(o.host.t("phone")), 1)
					])]), a("tbody", null, [(_(!0), i(e, null, b(u.value.contacts, (e, t) => (_(), i("tr", { key: e.id }, [
						a("td", null, [a("strong", null, C(e.name), 1), a("small", null, C([e.role, t === 0 && o.host.t("main_contact")].filter(Boolean).join(" · ")), 1)]),
						a("td", null, [e.email ? (_(), i("a", {
							key: 0,
							href: `mailto:${e.email}`
						}, C(e.email), 9, Ae)) : r("", !0)]),
						a("td", null, [e.phone ? (_(), i("a", {
							key: 0,
							href: `tel:${e.phone.replace(/\s/g, "")}`
						}, C(e.phone), 9, je)) : r("", !0)])
					]))), 128))])]))]), a("section", Me, [a("div", Ne, [a("h2", null, C(o.host.t("projects")), 1)]), u.value.lots.length === 0 ? (_(), i("p", Pe, C(o.host.t("none_project")), 1)) : (_(), i("table", Fe, [a("thead", null, [a("tr", null, [
						a("th", null, C(o.host.t("project")), 1),
						a("th", null, C(o.host.t("lot")), 1),
						a("th", null, C(o.host.t("phase")), 1)
					])]), a("tbody", null, [(_(!0), i(e, null, b(u.value.lots, (e) => (_(), i("tr", { key: e.id }, [
						a("td", null, [c(g, { to: `${w(V)}/projects/${e.project.id}` }, {
							default: A(() => [s(C(e.project.name), 1)]),
							_: 2
						}, 1032, ["to"]), a("small", null, C(e.project.customer_name), 1)]),
						a("td", { "data-label": o.host.t("lot") }, C(e.label), 9, Ie),
						a("td", { "data-label": o.host.t("phase") }, [c(J, {
							host: o.host,
							kind: "phases",
							value: e.project.phase
						}, null, 8, ["host", "value"])], 8, Le)
					]))), 128))])]))])]), a("div", null, [a("section", Re, [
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
					]), a("section", ze, [
						a("h2", null, C(o.host.t("details")), 1),
						a("dl", null, [
							a("dt", null, C(o.host.t(d.value ? "siret" : "registration")), 1),
							a("dd", null, C(u.value.registration_number || o.host.t("to_fill")), 1),
							a("dt", null, C(o.host.t("address")), 1),
							a("dd", null, C(u.value.address || o.host.t("to_fill")), 1)
						]),
						u.value.note ? (_(), i(e, { key: 0 }, [a("h3", null, C(o.host.t("note")), 1), a("p", Be, C(u.value.note), 1)], 64)) : r("", !0)
					])])])]),
					m.value ? (_(), n(ve, {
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
				], 64)) : (_(), i("p", be, C(o.host.t("loading")), 1))]),
				_: 1
			});
		};
	}
}, He = { class: "bpr-quiet" }, Ue = { class: "bpr-entries" }, We = [
	"value",
	"aria-label",
	"disabled",
	"onChange"
], Ge = [
	"aria-label",
	"disabled",
	"onClick"
], Ke = { class: "bpr-add" }, qe = [
	"onUpdate:modelValue",
	"placeholder",
	"aria-label",
	"onKeydown"
], Je = ["disabled", "onClick"], Ye = {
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
		return g(() => d()), (o, m) => (_(), n(L, {
			host: t.host,
			title: t.host.t("lists"),
			busy: l.value,
			error: u.value,
			onClose: m[1] ||= (e) => o.$emit("close"),
			onSubmit: () => {}
		}, {
			default: A(() => [a("p", He, C(t.host.t("lists_hint")), 1), (_(), i(e, null, b(r, (n) => a("section", { key: n.kind }, [
				a("h3", null, C(t.host.t(n.name)), 1),
				a("ul", Ue, [(_(!0), i(e, null, b(s.value[n.name], (e) => (_(), i("li", { key: e.id }, [a("input", {
					value: e.label,
					maxlength: "80",
					"aria-label": t.host.t("rename", { label: e.label }),
					disabled: l.value,
					onChange: (t) => p(e, t.target),
					onKeydown: m[0] ||= M(N((e) => e.target.blur(), ["prevent"]), ["enter"])
				}, null, 40, We), a("button", {
					type: "button",
					class: "bpr-link",
					"aria-label": t.host.t("delete", { label: e.label }),
					disabled: l.value,
					onClick: (n) => d(() => t.host.client.delete(`${w(B)}/options/${e.id}`))
				}, C(t.host.t("remove")), 9, Ge)]))), 128))]),
				a("div", Ke, [j(a("input", {
					"onUpdate:modelValue": (e) => c[n.kind] = e,
					maxlength: "80",
					placeholder: t.host.t("new_entry"),
					"aria-label": `${t.host.t(n.name)} : ${t.host.t("new_entry")}`,
					onKeydown: M(N((e) => f(n.kind), ["prevent"]), ["enter"])
				}, null, 40, qe), [[O, c[n.kind]]]), a("button", {
					type: "button",
					class: "bpr-btn",
					disabled: l.value || !c[n.kind].trim(),
					onClick: (e) => f(n.kind)
				}, C(t.host.t("add")), 9, Je)])
			])), 64))]),
			_: 1
		}, 8, [
			"host",
			"title",
			"busy",
			"error"
		]));
	}
}, Xe = { class: "bpr" }, Ze = { class: "bpr-tools" }, Qe = ["placeholder", "aria-label"], $e = ["aria-label"], et = { value: "" }, tt = ["value"], nt = ["aria-label"], rt = { value: "" }, it = ["value"], at = { class: "bpr-check" }, ot = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, st = {
	key: 1,
	class: "bpr-quiet"
}, ct = {
	key: 2,
	class: "bpr-card"
}, lt = {
	key: 0,
	class: "bpr-empty"
}, ut = { key: 1 }, dt = ["data-label"], ft = ["data-label"], pt = ["data-label"], mt = { key: 0 }, ht = ["data-label"], gt = {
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
					a("div", Xe, [a("div", Ze, [
						j(a("input", {
							"onUpdate:modelValue": l[2] ||= (e) => f.value = e,
							type: "search",
							placeholder: o.host.t("search"),
							"aria-label": o.host.t("search")
						}, null, 8, Qe), [[O, f.value]]),
						j(a("select", {
							"onUpdate:modelValue": l[3] ||= (e) => p.value = e,
							"aria-label": o.host.t("trade")
						}, [a("option", et, C(o.host.t("all_trades")), 1), (_(!0), i(e, null, b(x.value, ([e, t]) => (_(), i("option", {
							key: e,
							value: e
						}, C(t), 9, tt))), 128))], 8, $e), [[D, p.value]]),
						j(a("select", {
							"onUpdate:modelValue": l[4] ||= (e) => m.value = e,
							"aria-label": o.host.t("insurance")
						}, [a("option", rt, C(o.host.t("all_insurances")), 1), (_(!0), i(e, null, b(w(se), (e) => (_(), i("option", {
							key: e,
							value: e
						}, C(o.host.t(`insurance_states.${e}`)), 9, it))), 128))], 8, nt), [[D, m.value]]),
						a("label", at, [j(a("input", {
							"onUpdate:modelValue": l[5] ||= (e) => h.value = e,
							type: "checkbox"
						}, null, 512), [[T, h.value]]), s(" " + C(o.host.t("show_archived")), 1)])
					]), d.value ? (_(), i("p", ot, C(o.host.error(d.value)), 1)) : u.value === null ? (_(), i("p", st, C(o.host.t("loading")), 1)) : (_(), i("div", ct, [E.value.length === 0 ? (_(), i("p", lt, C(o.host.t(u.value.length ? "none_match" : h.value ? "none_archived" : "none_contractor")), 1)) : (_(), i("table", ut, [a("thead", null, [a("tr", null, [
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
						a("td", { "data-label": o.host.t("trade") }, C(e.trade.label), 9, dt),
						a("td", { "data-label": o.host.t("contact") }, [s(C(e.contacts[0]?.name), 1), a("small", null, C(e.contacts[0]?.phone), 1)], 8, ft),
						a("td", { "data-label": o.host.t("insurance") }, [c(J, {
							host: o.host,
							kind: "insurance_states",
							value: e.insurance_status
						}, null, 8, ["host", "value"]), e.insurance_until ? (_(), i("small", mt, C(o.host.t("until_short", { date: w(H)(e.insurance_until, o.host.t("locale")) })), 1)) : r("", !0)], 8, pt),
						a("td", { "data-label": o.host.t("projects") }, C(e.projects_count), 9, ht)
					]))), 128))])]))]))]),
					g.value ? (_(), n(ve, {
						key: 0,
						host: o.host,
						onClose: l[6] ||= (e) => g.value = !1,
						onSaved: l[7] ||= (e) => o.host.go(`contractors/${e.id}`)
					}, null, 8, ["host"])) : r("", !0),
					v.value ? (_(), n(Ye, {
						key: 1,
						host: o.host,
						onClose: N
					}, null, 8, ["host"])) : r("", !0)
				]),
				_: 1
			});
		};
	}
}, _t = {
	key: 0,
	class: "bpr-notice bpr-amber"
}, vt = { class: "bpr-fields" }, Y = {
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
		return (t, o) => (_(), n(L, {
			host: e.host,
			title: e.host.t(e.project ? "edit_project" : "new_project"),
			"submit-label": e.host.t("save"),
			busy: f.value,
			ready: d.value !== null,
			error: p.value,
			onClose: o[5] ||= (e) => t.$emit("close"),
			onSubmit: x
		}, {
			default: A(() => [d.value !== null && b.value.length === 0 ? (_(), i("p", _t, C(e.host.t("no_customer")), 1)) : r("", !0), a("div", vt, [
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
}, yt = { class: "bpr bpr-card" }, bt = { class: "bpr-card-head" }, xt = {
	key: 0,
	class: "bpr-empty bpr-error",
	role: "alert"
}, St = {
	key: 1,
	class: "bpr-empty"
}, Ct = {
	key: 2,
	class: "bpr-empty"
}, wt = { key: 3 }, Tt = ["data-label"], Et = ["data-label"], Dt = {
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
			return _(), i("section", yt, [
				a("div", bt, [a("h2", null, C(t.host.t("projects")), 1), a("button", {
					type: "button",
					class: "bpr-btn",
					onClick: f[0] ||= (e) => d.value = !0
				}, C(t.host.t("new_project")), 1)]),
				u.value ? (_(), i("p", xt, C(t.host.error(u.value)), 1)) : l.value === null ? (_(), i("p", St, C(t.host.t("loading")), 1)) : l.value.length === 0 ? (_(), i("p", Ct, C(t.host.t("none_project")), 1)) : (_(), i("table", wt, [a("thead", null, [a("tr", null, [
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
					}, null, 8, ["host", "value"])], 8, Tt),
					a("td", { "data-label": t.host.t("contractors") }, C(e.contractors.join(", ") || "0"), 9, Et)
				]))), 128))])])),
				d.value ? (_(), n(Y, {
					key: 4,
					host: t.host,
					"customer-id": t.customerId,
					onClose: f[1] ||= (e) => d.value = !1,
					onSaved: f[2] ||= (e) => t.host.go(`projects/${e.id}`)
				}, null, 8, ["host", "customer-id"])) : r("", !0)
			]);
		};
	}
}, Ot = [
	"office",
	"customer",
	"contractor"
], kt = [
	"deposit",
	"decision",
	"task"
], At = [
	"email",
	"letter",
	"phone",
	"in_person"
], jt = {
	refused: "red",
	done: "green",
	dropped: "grey",
	filed: "grey"
};
function X(e, t, n) {
	return e.actor === "type" ? e.actor_label ?? "" : e.actor === "customer" && n ? n.project.customer : e.actor === "contractor" && n?.contractor ? n.contractor.name : t(`actors.${e.actor}`);
}
function Mt(e, t) {
	return e.state !== "running" || !e.step ? {
		tone: jt[e.state] ?? "grey",
		text: t(`document_states.${e.state}`)
	} : e.step.actor === "office" ? {
		tone: "amber",
		text: t("your_turn", { step: e.step.label })
	} : {
		tone: "blue",
		text: t("waiting_for", { name: X(e.step, t, e) })
	};
}
function Nt(e, t, n) {
	let r = e.data, i = [t(`events.${e.kind}`, {
		step: r.step,
		version: r.version,
		file: r.file,
		before: r.before?.label
	})];
	return r.channel && i.push(t("answer_received", {
		name: X(r, t, n),
		channel: t(`channels.${r.channel}`).toLowerCase()
	})), r.comment && i.push(t("comment_was", { text: r.comment })), r.reason && i.push(t("reason_was", { text: r.reason })), i.join(" ");
}
function Pt(e) {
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
function Ft(e) {
	return String(e ?? "").replace(/[\s\u00A0\u202F]/g, "").replace(",", ".");
}
function It(e, t, n) {
	return e == null ? "" : new Intl.NumberFormat(n, t ? {
		style: "currency",
		currency: t
	} : { minimumFractionDigits: 2 }).format(e / 100);
}
function Z(e) {
	let t = new FormData();
	for (let [n, r] of Object.entries(e)) r != null && r !== "" && t.append(n, r);
	return t;
}
// Modules/BuildingProjects/resources/js/FileField.vue
var Lt = [
	"id",
	"required",
	"aria-describedby",
	"aria-invalid"
], Rt = ".pdf,.jpg,.jpeg,.png,.webp,.heic,.doc,.docx,.xls,.xlsx,.odt,.ods,.dwg,.dxf", Q = {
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
		return (t, r) => (_(), n(R, f({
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
				accept: Rt,
				required: e.required,
				"aria-describedby": n.describedby,
				"aria-invalid": n.invalid,
				onChange: r[0] ||= (e) => t.$emit("update:modelValue", e.target.files[0] ?? null)
			}, null, 40, Lt)]),
			_: 1
		}, 16, ["hint"]));
	}
}, zt = { key: 0 }, Bt = { key: 1 }, Vt = { class: "bpr-fields" }, Ht = {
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
		}), { busy: f, error: p, errors: m, submit: h } = G(), g = t(() => u ? `${s.host.t(s.refusing ? "refuse" : "accept")} : ${s.step.label}` : s.host.t(s.refusing ? "refusal_of" : "approval_of", { name: X(s.step, s.host.t, s.document) }));
		async function y() {
			let e;
			await h(async () => {
				e = (await s.host.client.post(`/api/v1/building-projects/documents/${s.document.id}/steps/${s.step.id}/${s.refusing ? "refuse" : "accept"}`, Z(d))).data.document;
			}) && l("saved", e);
		}
		return (t, o) => (_(), n(L, {
			host: e.host,
			title: g.value,
			"submit-label": e.host.t(e.refusing ? "save_refusal" : u ? "accept" : "save_approval"),
			busy: w(f),
			error: w(p),
			onClose: o[3] ||= (e) => t.$emit("close"),
			onSubmit: y
		}, {
			default: A(() => [u && !e.refusing ? (_(), i("p", zt, C(e.host.t("accepting", {
				version: e.document.version,
				name: e.document.name
			})), 1)) : u ? r("", !0) : (_(), i("p", Bt, C(e.host.t("answer_for_other")), 1)), a("div", Vt, [
				u ? r("", !0) : (_(), n(q, {
					key: 0,
					modelValue: d.channel,
					"onUpdate:modelValue": o[0] ||= (e) => d.channel = e,
					host: e.host,
					label: e.host.t("received_by"),
					options: w(At).map((t) => ({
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
				!u && !e.refusing ? (_(), n(Q, {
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
}, Ut = { class: "bpr-states" }, Wt = {
	key: 0,
	class: "bpr-pill bpr-red"
}, Gt = {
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
		let n = e, o = t(() => Mt(n.document, n.host.t));
		return (t, n) => (_(), i("span", Ut, [a("span", { class: p(["bpr-pill bpr-wrap", `bpr-${o.value.tone}`]) }, C(o.value.text), 3), e.document.step?.late ? (_(), i("span", Wt, C(e.host.t("late", { date: w(H)(e.document.step.due_on, e.host.t("locale")) })), 1)) : r("", !0)]));
	}
}, Kt = { class: "bpr-preview" }, qt = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, Jt = {
	key: 1,
	class: "bpr-quiet"
}, Yt = ["src", "title"], Xt = ["src", "alt"], Zt = {
	key: 3,
	class: "bpr-quiet"
}, Qt = { class: "bpr-pills" }, $t = ["href"], en = ["disabled"], tn = {
	__name: "FilePreview",
	props: {
		host: {
			type: Object,
			required: !0
		},
		documentId: {
			type: Number,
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
				let { data: t } = await n.host.client.get(`${B}/documents/${n.documentId}/versions/${e}/file`, { responseType: "blob" });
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
		}, { immediate: !0 }), h(d), (n, l) => (_(), i("div", Kt, [s.value ? (_(), i("p", qt, C(t.host.error(s.value)), 1)) : t.version.shown && !o.value ? (_(), i("p", Jt, C(t.host.t("loading")), 1)) : t.version.shown ? (_(), i(e, { key: 2 }, [t.version.shown === "pdf" ? (_(), i("iframe", {
			key: 0,
			src: `${o.value}#toolbar=0&view=FitH`,
			title: t.version.file_name
		}, null, 8, Yt)) : (_(), i("img", {
			key: 1,
			src: o.value,
			alt: t.version.file_name
		}, null, 8, Xt))], 64)) : (_(), i("p", Zt, C(t.host.t("no_preview")), 1)), a("div", Qt, [o.value && t.version.shown ? (_(), i("a", {
			key: 0,
			class: "bpr-btn",
			href: o.value,
			target: "_blank",
			rel: "noopener"
		}, C(t.host.t("open")), 9, $t)) : r("", !0), a("button", {
			type: "button",
			class: "bpr-btn",
			disabled: c.value,
			onClick: u
		}, C(t.host.t("download")), 9, en)])]));
	}
}, nn = { class: "bpr-fields" }, $ = "last", rn = {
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
			before: $,
			reason: ""
		}), p = y(null), { busy: m, error: h, errors: b, submit: x } = G(), S = t(() => Object.fromEntries(Object.entries(b.value).map(([e, t]) => [e.replace(/^steps\.\d+\./, ""), t]))), C = t(() => [...Ot.map((e) => ({
			id: e,
			label: l.host.t(`actor_choices.${e}`)
		})), ...(p.value ?? []).map((e) => ({
			id: `type:${e.id}`,
			label: e.label
		}))]), T = t(() => [...l.openSteps.map((e) => ({
			id: e.id,
			label: l.host.t("before", { step: e.label })
		})), {
			id: $,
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
				before: f.before === $ ? null : f.before,
				reason: f.reason
			})) && u("close");
		}
		return (t, s) => (_(), n(L, {
			host: o.host,
			title: o.host.t(o.step ? "edit_step" : "add_step"),
			"submit-label": o.host.t(o.step ? "save" : "add"),
			busy: w(m),
			ready: p.value !== null,
			error: w(h),
			onClose: s[6] ||= (e) => t.$emit("close"),
			onSubmit: E
		}, {
			default: A(() => [a("div", nn, [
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
					options: w(kt).map((e) => ({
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
}, an = { key: 0 }, on = { class: "bpr-fields" }, sn = {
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
				e = (await s.host.client.post(`/api/v1/building-projects/documents/${s.document.id}/versions`, Z({
					after: s.document.version,
					file: d.file,
					amount: Ft(d.amount)
				}))).data.document;
			}) && l("saved", e);
		}
		return (t, o) => (_(), n(L, {
			host: e.host,
			title: e.host.t("new_version"),
			"submit-label": e.host.t("add_document"),
			busy: w(f),
			error: w(p),
			onClose: o[2] ||= (e) => t.$emit("close"),
			onSubmit: y
		}, {
			default: A(() => [g.value ? (_(), i("p", an, C(g.value), 1)) : r("", !0), a("div", on, [c(Q, {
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
}, cn = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, ln = {
	key: 1,
	class: "bpr-quiet"
}, un = { class: "bpr-pills" }, dn = { class: "bpr" }, fn = {
	key: 0,
	class: "bpr-notice bpr-grey"
}, pn = {
	key: 1,
	class: "bpr-notice bpr-red"
}, mn = { class: "bpr-pills" }, hn = ["disabled"], gn = ["disabled"], _n = { class: "bpr-two" }, vn = {
	key: 0,
	class: "bpr-card"
}, yn = { class: "bpr-card-head" }, bn = {
	key: 0,
	class: "bpr-round"
}, xn = { class: "bpr-steps" }, Sn = ["aria-current"], Cn = {
	class: "bpr-dot",
	"aria-hidden": "true"
}, wn = {
	key: 0,
	class: "bpr-comment"
}, Tn = ["onClick"], En = {
	key: 2,
	class: "bpr-pills"
}, Dn = ["disabled", "onClick"], On = {
	key: 0,
	class: "bpr-tools-inline"
}, kn = ["aria-label", "onClick"], An = ["aria-label", "onClick"], jn = {
	key: 1,
	class: "bpr-card bpr-pad bpr-quiet"
}, Mn = { class: "bpr-card" }, Nn = { class: "bpr-history" }, Pn = { class: "bpr-card bpr-pad" }, Fn = { class: "bpr-card" }, In = { class: "bpr-card-head" }, Ln = { class: "bpr-history" }, Rn = ["aria-pressed", "onClick"], zn = { key: 0 }, Bn = {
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
		}, d = l, f = `${B}/documents/${d.id}`, m = y(null), h = y(""), v = y(!1), x = y(""), T = y(null), E = y(null), D = t(() => m.value.versions.find((e) => e.number === E.value) ?? m.value.versions[0]), O = t(() => m.value.steps.find((e) => e.state === "current")), k = t(() => Pt(m.value.steps)), j = t(() => m.value.project.archived || ["done", "dropped"].includes(m.value.state)), M = t(() => !j.value && m.value.state === "running"), N = (e) => ["waiting", "current"].includes(e.state);
		function ee(e) {
			let { t } = d.host, n = [X(e, t, m.value)], r = U(e.at, t("locale"));
			return e.state === "done" && n.push(t("done_on", {
				date: r,
				version: e.version
			})), e.state === "refused" && n.push(t("refused_on", {
				date: r,
				version: e.version
			})), e.channel ? n.push(t("recorded_by", {
				name: e.decided_by,
				channel: t(`channels.${e.channel}`).toLowerCase()
			})) : e.decided_by && n.push(e.decided_by), e.state === "replaced" && n.push(t("replaced")), e.state === "skipped" && n.push(t("skipped")), e.due_on ? n.push(t("due_on", { date: H(e.due_on, t("locale")) })) : e.days && e.state === "waiting" && n.push(t("within", { days: e.days })), n.join(" · ");
		}
		function P(e) {
			m.value = e, E.value = null, x.value = "", d.host.notify("success", d.host.t("saved"));
		}
		async function F(e) {
			v.value = !0;
			try {
				P((await d.host.client.post(`${f}/${e}`)).data.document);
			} catch (e) {
				d.host.notify("error", d.host.error(W(e).general)), e?.response?.status === 409 && await R();
			} finally {
				v.value = !1;
			}
		}
		function I(e) {
			T.value = e, x.value = "step";
		}
		async function te(e, { before: t, reason: n }) {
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
		let L = async (e) => P((await d.host.client.delete(`${f}/steps/${T.value.id}`, { data: { reason: e } })).data.document), ne = async () => P((await d.host.client.post(`${f}/drop`)).data.document);
		async function re(e) {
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
			let f = S("router-link"), g = S("BasePageHeader"), y = S("BasePage");
			return _(), n(y, null, {
				default: A(() => [c(f, {
					class: "bpr-back",
					to: m.value ? `${w(V)}/projects/${m.value.project.id}` : `${w(V)}/documents`
				}, {
					default: A(() => [s("← " + C(m.value ? m.value.project.name : l.host.t("documents")), 1)]),
					_: 1
				}, 8, ["to"]), h.value ? (_(), i("p", cn, C(l.host.error(h.value)), 1)) : m.value ? (_(), i(e, { key: 2 }, [
					c(g, { title: m.value.name }, o({
						default: A(() => [a("div", un, [c(Gt, {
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
					a("div", dn, [m.value.project.archived ? (_(), i("p", fn, C(l.host.t("errors.project_archived")), 1)) : m.value.state === "refused" ? (_(), i("div", pn, [a("p", null, [a("strong", null, C(l.host.t("refused_question")), 1)]), a("div", mn, [a("button", {
						type: "button",
						class: "bpr-btn bpr-primary",
						disabled: v.value,
						onClick: d[2] ||= (e) => F("restart")
					}, C(l.host.t("ask_new_version")), 9, hn), a("button", {
						type: "button",
						class: "bpr-btn",
						disabled: v.value,
						onClick: d[3] ||= (e) => x.value = "drop"
					}, C(l.host.t("drop")), 9, gn)])])) : r("", !0), a("div", _n, [a("div", null, [m.value.steps.length ? (_(), i("section", vn, [a("div", yn, [a("h2", null, C(l.host.t("circuit")), 1), M.value ? (_(), i("button", {
						key: 0,
						type: "button",
						class: "bpr-btn",
						onClick: d[4] ||= (e) => I(null)
					}, C(l.host.t("add_step")), 1)) : r("", !0)]), (_(!0), i(e, null, b(k.value, (t) => (_(), i(e, { key: t.round }, [t.round > 1 ? (_(), i("h3", bn, C(l.host.t("round", { number: t.round })), 1)) : r("", !0), a("ol", xn, [(_(!0), i(e, null, b(t.steps, (t) => (_(), i("li", {
						key: t.id,
						class: p(`bpr-is-${t.state}`),
						"aria-current": t.state === "current" ? "step" : void 0
					}, [
						a("span", Cn, C(u[t.state] ?? t.number), 1),
						a("div", null, [
							a("strong", null, C(t.label), 1),
							a("small", null, C(ee(t)), 1),
							t.comment ? (_(), i("p", wn, C(t.comment), 1)) : r("", !0),
							t.proof_name ? (_(), i("button", {
								key: 1,
								type: "button",
								class: "bpr-link",
								onClick: (e) => re(t)
							}, C(l.host.t("see_proof")), 9, Tn)) : r("", !0),
							t.state === "current" && !j.value ? (_(), i("div", En, [t.action === "deposit" ? (_(), i("button", {
								key: 0,
								type: "button",
								class: "bpr-btn bpr-primary",
								onClick: d[5] ||= (e) => x.value = "version"
							}, C(l.host.t("add_new_version")), 1)) : t.action === "task" ? (_(), i("button", {
								key: 1,
								type: "button",
								class: "bpr-btn bpr-primary",
								disabled: v.value,
								onClick: (e) => F(`steps/${t.id}/accept`)
							}, C(l.host.t("done")), 9, Dn)) : (_(), i(e, { key: 2 }, [a("button", {
								type: "button",
								class: "bpr-btn bpr-primary",
								onClick: d[6] ||= (e) => x.value = "accept"
							}, C(l.host.t(t.actor === "office" ? "accept" : "record_approval")), 1), a("button", {
								type: "button",
								class: "bpr-btn",
								onClick: d[7] ||= (e) => x.value = "refuse"
							}, C(l.host.t(t.actor === "office" ? "refuse" : "record_refusal")), 1)], 64))])) : r("", !0)
						]),
						M.value && N(t) ? (_(), i("div", On, [a("button", {
							type: "button",
							class: "bpr-link",
							"aria-label": `${l.host.t("edit")} : ${t.label}`,
							onClick: (e) => I(t)
						}, C(l.host.t("edit")), 9, kn), a("button", {
							type: "button",
							class: "bpr-link",
							"aria-label": l.host.t("remove_named", { name: t.label }),
							onClick: (e) => {
								T.value = t, x.value = "remove";
							}
						}, C(l.host.t("remove")), 9, An)])) : r("", !0)
					], 10, Sn))), 128))])], 64))), 128))])) : (_(), i("p", jn, C(l.host.t("filed_help")), 1)), a("details", Mn, [a("summary", null, C(l.host.t("history", { count: m.value.events.length })), 1), a("ul", Nn, [(_(!0), i(e, null, b(m.value.events, (e) => (_(), i("li", { key: e.id }, [a("small", null, C(w(U)(e.at, l.host.t("locale"))) + ", " + C(e.user_name), 1), s(C(w(Nt)(e, l.host.t, m.value)), 1)]))), 128))])])]), a("div", null, [a("section", Pn, [
						a("h2", null, C(D.value.file_name), 1),
						c(tn, {
							host: l.host,
							"document-id": m.value.id,
							version: D.value
						}, null, 8, [
							"host",
							"document-id",
							"version"
						]),
						a("dl", null, [
							a("dt", null, C(l.host.t("type")), 1),
							a("dd", null, C(m.value.type), 1),
							m.value.contractor ? (_(), i(e, { key: 0 }, [a("dt", null, C(l.host.t("contractor")), 1), a("dd", null, [c(f, { to: `${w(V)}/contractors/${m.value.contractor.id}` }, {
								default: A(() => [s(C(m.value.contractor.name), 1)]),
								_: 1
							}, 8, ["to"])])], 64)) : r("", !0),
							D.value.amount === null ? r("", !0) : (_(), i(e, { key: 1 }, [a("dt", null, C(l.host.t("amount")), 1), a("dd", null, C(w(It)(D.value.amount, m.value.currency, l.host.t("locale"))), 1)], 64)),
							a("dt", null, C(l.host.t("customer")), 1),
							a("dd", null, C(m.value.project.customer), 1)
						])
					]), a("section", Fn, [a("div", In, [a("h2", null, C(l.host.t("versions")), 1)]), a("ul", Ln, [(_(!0), i(e, null, b(m.value.versions, (e) => (_(), i("li", { key: e.number }, [
						a("button", {
							type: "button",
							class: "bpr-link",
							"aria-pressed": e.number === D.value.number,
							onClick: (t) => E.value = e.number
						}, C(l.host.t("version_number", { number: e.number })), 9, Rn),
						e.number === D.value.number ? (_(), i("strong", zn, " · " + C(l.host.t("shown")), 1)) : r("", !0),
						a("small", null, C(e.file_name) + ", " + C(w(U)(e.at, l.host.t("locale"))) + ", " + C(e.user_name), 1)
					]))), 128))])])])])]),
					x.value === "version" ? (_(), n(sn, {
						key: 0,
						host: l.host,
						document: m.value,
						onClose: d[8] ||= (e) => x.value = "",
						onSaved: P
					}, null, 8, ["host", "document"])) : r("", !0),
					x.value === "accept" || x.value === "refuse" ? (_(), n(Ht, {
						key: 1,
						host: l.host,
						document: m.value,
						step: O.value,
						refusing: x.value === "refuse",
						onClose: d[9] ||= (e) => x.value = "",
						onSaved: P
					}, null, 8, [
						"host",
						"document",
						"step",
						"refusing"
					])) : r("", !0),
					x.value === "step" ? (_(), n(rn, {
						key: 2,
						host: l.host,
						step: T.value,
						"open-steps": m.value.steps.filter(N),
						send: te,
						onClose: d[10] ||= (e) => x.value = ""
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
						action: L,
						onClose: d[11] ||= (e) => x.value = ""
					}, null, 8, [
						"host",
						"title",
						"text",
						"submit-label"
					])) : r("", !0),
					x.value === "drop" ? (_(), n(K, {
						key: 4,
						host: l.host,
						title: l.host.t("drop"),
						text: l.host.t("confirm_drop", { name: m.value.name }),
						"submit-label": l.host.t("drop"),
						action: ne,
						onClose: d[12] ||= (e) => x.value = ""
					}, null, 8, [
						"host",
						"title",
						"text",
						"submit-label"
					])) : r("", !0)
				], 64)) : (_(), i("p", ln, C(l.host.t("loading")), 1))]),
				_: 1
			});
		};
	}
}, Vn = {
	key: 0,
	class: "bpr-notice bpr-amber"
}, Hn = { class: "bpr-fields" }, Un = {
	key: 0,
	class: "bpr-notice bpr-amber bpr-wide"
}, Wn = {
	key: 2,
	class: "bpr-quiet bpr-wide"
}, Gn = {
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
					amount: Ft(u.amount),
					contractor_id: S.value?.needs_contractor ? u.contractor_id : null
				};
				e = (await s.host.client.post("/api/v1/building-projects/documents", Z(t))).data.document;
			}) && (s.host.notify("success", s.host.t("document_added")), l("saved", e));
		}
		return (t, o) => (_(), n(L, {
			host: e.host,
			title: e.host.t("add_document"),
			"submit-label": e.host.t("add_document"),
			busy: w(m),
			ready: d.value !== null && f.value !== null && !T.value,
			error: w(h),
			onClose: o[6] ||= (e) => t.$emit("close"),
			onSubmit: E
		}, {
			default: A(() => [d.value?.length === 0 ? (_(), i("p", Vn, C(e.host.t("no_project")), 1)) : r("", !0), a("div", Hn, [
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
				T.value ? (_(), i("p", Un, C(e.host.t("no_contractor_on_project")), 1)) : S.value?.needs_contractor && u.project_id ? (_(), n(q, {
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
				c(Q, {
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
				S.value ? (_(), i("p", Wn, C(S.value.steps.length ? e.host.t("will_follow", { steps: S.value.steps.map((e) => e.label).join(" → ") }) : e.host.t("will_be_filed")), 1)) : r("", !0)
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
}, Kn = { key: 0 }, qn = ["data-label"], Jn = ["data-label"], Yn = { key: 2 }, Xn = ["data-label"], Zn = {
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
				t.withProject ? (_(), i("th", Kn, C(t.host.t("project")), 1)) : r("", !0),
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
				}, 1032, ["to"])], 8, qn)) : r("", !0),
				e.amount === null ? (_(), i("td", Yn)) : (_(), i("td", {
					key: 1,
					"data-label": t.host.t("amount")
				}, C(w(It)(e.amount, e.currency, t.host.t("locale"))), 9, Jn)),
				a("td", null, [c(Gt, {
					host: t.host,
					document: e
				}, null, 8, ["host", "document"])]),
				a("td", { "data-label": t.host.t("version") }, C(e.version), 9, Xn)
			]))), 128))])]);
		};
	}
}, Qn = { class: "bpr" }, $n = { class: "bpr-tabs" }, er = ["aria-pressed", "onClick"], tr = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, nr = {
	key: 1,
	class: "bpr-quiet"
}, rr = {
	key: 2,
	class: "bpr-card"
}, ir = {
	key: 0,
	class: "bpr-empty"
}, ar = ["disabled"], or = {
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
					a("div", Qn, [
						a("div", $n, [(_(), i(e, null, b(o, (e) => a("button", {
							key: e,
							type: "button",
							"aria-pressed": e === u.value,
							onClick: (t) => u.value = e
						}, [a("strong", null, C(f.value?.[e] ?? "…"), 1), s(C(t.host.t(`views.${e}`)), 1)], 8, er)), 64))]),
						g.value ? (_(), i("p", tr, C(t.host.error(g.value)), 1)) : d.value === null ? (_(), i("p", nr, C(t.host.t("loading")), 1)) : (_(), i("div", rr, [d.value.length === 0 ? (_(), i("p", ir, C(t.host.t(`no_document.${u.value}`)), 1)) : (_(), n(Zn, {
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
						}, C(t.host.t("older")), 9, ar)) : r("", !0)
					]),
					v.value ? (_(), n(Gn, {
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
}, sr = { class: "bpr-fields" }, cr = {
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
		return (t, r) => (_(), n(L, {
			host: e.host,
			title: e.host.t(e.type ? "edit_type" : "new_type"),
			"submit-label": e.host.t("save"),
			busy: w(s),
			error: w(l),
			onClose: r[2] ||= (e) => t.$emit("close"),
			onSubmit: f
		}, {
			default: A(() => [a("div", sr, [c(z, {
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
}, lr = { class: "bpr" }, ur = { class: "bpr-quiet" }, dr = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, fr = {
	key: 1,
	class: "bpr-quiet"
}, pr = { class: "bpr-card-head" }, mr = { class: "bpr-tools-inline" }, hr = ["aria-label", "onClick"], gr = ["aria-label", "onClick"], _r = ["onClick"], vr = {
	key: 0,
	class: "bpr-empty"
}, yr = {
	key: 1,
	class: "bpr-steps"
}, br = {
	class: "bpr-dot",
	"aria-hidden": "true"
}, xr = { class: "bpr-tools-inline" }, Sr = [
	"aria-label",
	"disabled",
	"onClick"
], Cr = ["aria-label", "onClick"], wr = [
	"aria-label",
	"disabled",
	"onClick"
], Tr = {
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
					a("div", lr, [
						a("p", ur, C(t.host.t("document_types_help")), 1),
						d.value ? (_(), i("p", dr, C(t.host.error(d.value)), 1)) : u.value === null ? (_(), i("p", fr, C(t.host.t("loading")), 1)) : r("", !0),
						(_(!0), i(e, null, b(u.value ?? [], (n) => (_(), i("section", {
							key: n.id,
							class: "bpr-card"
						}, [a("div", pr, [a("h2", null, [s(C(n.label), 1), a("small", null, C(t.host.t("comes_from")) + " : " + C(t.host.t(n.from_contractor ? "from_contractor" : "from_office")), 1)]), a("div", mr, [
							a("button", {
								type: "button",
								class: "bpr-link",
								"aria-label": `${t.host.t("edit")} : ${n.label}`,
								onClick: (e) => v("type", n)
							}, C(t.host.t("edit")), 9, hr),
							a("button", {
								type: "button",
								class: "bpr-link",
								"aria-label": t.host.t("delete", { label: n.label }),
								onClick: (e) => v("delete", n)
							}, C(t.host.t("delete_short")), 9, gr),
							a("button", {
								type: "button",
								class: "bpr-btn",
								onClick: (e) => v("step", n)
							}, C(t.host.t("add_step")), 9, _r)
						])]), n.steps.length === 0 ? (_(), i("p", vr, C(t.host.t("no_step")), 1)) : (_(), i("ol", yr, [(_(!0), i(e, null, b(n.steps, (e, o) => (_(), i("li", { key: o }, [
							a("span", br, C(o + 1), 1),
							a("div", null, [a("strong", null, C(e.label), 1), a("small", null, C([
								w(X)(e, t.host.t),
								t.host.t(`actions.${e.action}`),
								e.days && t.host.t("within", { days: e.days })
							].filter(Boolean).join(" · ")), 1)]),
							a("div", xr, [
								o ? (_(), i("button", {
									key: 0,
									type: "button",
									class: "bpr-link",
									"aria-label": `${t.host.t("move_up")} : ${e.label}`,
									disabled: f.value,
									onClick: (e) => D(n, E(n.steps, o))
								}, C(t.host.t("move_up")), 9, Sr)) : r("", !0),
								a("button", {
									type: "button",
									class: "bpr-link",
									"aria-label": `${t.host.t("edit")} : ${e.label}`,
									onClick: (e) => v("step", n, o)
								}, C(t.host.t("edit")), 9, Cr),
								a("button", {
									type: "button",
									class: "bpr-link",
									"aria-label": t.host.t("remove_named", { name: e.label }),
									disabled: f.value,
									onClick: (e) => D(n, n.steps.filter((e, t) => t !== o))
								}, C(t.host.t("remove")), 9, wr)
							])
						]))), 128))]))]))), 128))
					]),
					p.value === "type" ? (_(), n(cr, {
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
					p.value === "step" ? (_(), n(rn, {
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
}, Er = {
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
}, Dr = {
	key: 0,
	class: "bpr-notice bpr-amber"
}, Or = { class: "bpr-fields" }, kr = {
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
		return (t, o) => (_(), n(L, {
			host: e.host,
			title: e.host.t("add_contractor"),
			"submit-label": e.host.t("add"),
			busy: f.value,
			ready: d.value !== null,
			error: p.value,
			onClose: o[2] ||= (e) => t.$emit("close"),
			onSubmit: b
		}, {
			default: A(() => [d.value?.length === 0 ? (_(), i("p", Dr, C(e.host.t("no_contractor")), 1)) : r("", !0), a("div", Or, [c(q, {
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
}, Ar = { class: "bpr-card" }, jr = { class: "bpr-card-head" }, Mr = {
	key: 0,
	class: "bpr-empty",
	role: "alert"
}, Nr = {
	key: 1,
	class: "bpr-empty"
}, Pr = {
	key: 2,
	class: "bpr-empty"
}, Fr = {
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
		}), (t, l) => (_(), i("section", Ar, [
			a("div", jr, [a("h2", null, C(e.host.t("documents")), 1), e.project.archived ? r("", !0) : (_(), i("button", {
				key: 0,
				type: "button",
				class: "bpr-btn",
				onClick: l[0] ||= (e) => c.value = !0
			}, C(e.host.t("add_document")), 1))]),
			s.value ? (_(), i("p", Mr, C(e.host.error(s.value)), 1)) : o.value === null ? (_(), i("p", Nr, C(e.host.t("loading")), 1)) : o.value.length === 0 ? (_(), i("p", Pr, C(e.host.t("no_document.project")), 1)) : (_(), n(Zn, {
				key: 3,
				host: e.host,
				documents: o.value
			}, null, 8, ["host", "documents"])),
			c.value ? (_(), n(Gn, {
				key: 4,
				host: e.host,
				project: e.project,
				onClose: l[1] ||= (e) => c.value = !1,
				onSaved: l[2] ||= (t) => e.host.go(`documents/${t.id}`)
			}, null, 8, ["host", "project"])) : r("", !0)
		]));
	}
}, Ir = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, Lr = {
	key: 1,
	class: "bpr-quiet"
}, Rr = { class: "bpr-pills" }, zr = {
	key: 0,
	class: "bpr-pill bpr-grey"
}, Br = { class: "bpr" }, Vr = {
	key: 0,
	class: "bpr-notice bpr-red"
}, Hr = { class: "bpr-two" }, Ur = { class: "bpr-card" }, Wr = { class: "bpr-card-head" }, Gr = {
	key: 0,
	class: "bpr-empty"
}, Kr = { key: 1 }, qr = { key: 0 }, Jr = { class: "bpr-hidden" }, Yr = ["data-label"], Xr = { key: 0 }, Zr = ["aria-label", "onClick"], Qr = { class: "bpr-card bpr-pad" }, $r = {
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
				}, 8, ["to"]), d.value ? (_(), i("p", Ir, C(o.host.error(d.value)), 1)) : u.value ? (_(), i(e, { key: 2 }, [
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
						default: A(() => [a("div", Rr, [c(J, {
							host: o.host,
							kind: "phases",
							value: u.value.phase
						}, null, 8, ["host", "value"]), u.value.archived ? (_(), i("span", zr, C(o.host.t("archived")), 1)) : r("", !0)])]),
						_: 1
					}, 8, ["title"]),
					a("div", Br, [
						x.value ? (_(), i("p", Vr, C(o.host.t("project_expired", { names: x.value })), 1)) : r("", !0),
						a("div", Hr, [a("section", Ur, [a("div", Wr, [a("h2", null, C(o.host.t("project_contractors")), 1), u.value.archived ? r("", !0) : (_(), i("button", {
							key: 0,
							type: "button",
							class: "bpr-btn",
							onClick: l[2] ||= (e) => p.value = !0
						}, C(o.host.t("add_contractor")), 1))]), u.value.lots.length === 0 ? (_(), i("p", Gr, C(o.host.t("no_lot")), 1)) : (_(), i("table", Kr, [a("thead", null, [a("tr", null, [
							a("th", null, C(o.host.t("lot")), 1),
							a("th", null, C(o.host.t("contractor")), 1),
							a("th", null, C(o.host.t("insurance")), 1),
							u.value.archived ? r("", !0) : (_(), i("th", qr, [a("span", Jr, C(o.host.t("remove")), 1)]))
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
							}, null, 8, ["host", "value"])], 8, Yr),
							u.value.archived ? r("", !0) : (_(), i("td", Xr, [a("button", {
								type: "button",
								class: "bpr-link",
								"aria-label": o.host.t("remove_named", { name: `${e.contractor.name}, ${e.label}` }),
								onClick: (t) => m.value = e
							}, C(o.host.t("remove")), 9, Zr)]))
						]))), 128))])]))]), a("section", Qr, [a("h2", null, C(o.host.t("project")), 1), a("dl", null, [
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
						c(Fr, {
							host: o.host,
							project: u.value
						}, null, 8, ["host", "project"])
					]),
					f.value ? (_(), n(Y, {
						key: 0,
						host: o.host,
						project: u.value,
						onClose: l[3] ||= (e) => f.value = !1,
						onSaved: l[4] ||= (e) => {
							u.value = e, f.value = !1;
						}
					}, null, 8, ["host", "project"])) : r("", !0),
					p.value ? (_(), n(kr, {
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
				], 64)) : (_(), i("p", Lr, C(o.host.t("loading")), 1))]),
				_: 1
			});
		};
	}
}, ei = { class: "bpr" }, ti = { class: "bpr-tools" }, ni = ["placeholder", "aria-label"], ri = ["aria-label"], ii = { value: "" }, ai = ["value"], oi = { class: "bpr-check" }, si = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, ci = {
	key: 1,
	class: "bpr-quiet"
}, li = {
	key: 2,
	class: "bpr-card"
}, ui = {
	key: 0,
	class: "bpr-empty"
}, di = { key: 1 }, fi = ["data-label"], pi = ["data-label"], mi = ["data-label"], hi = {
	key: 0,
	class: "bpr-error"
}, gi = {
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
					a("div", ei, [a("div", ti, [
						j(a("input", {
							"onUpdate:modelValue": l[1] ||= (e) => f.value = e,
							type: "search",
							placeholder: o.host.t("search_projects"),
							"aria-label": o.host.t("search_projects")
						}, null, 8, ni), [[O, f.value]]),
						j(a("select", {
							"onUpdate:modelValue": l[2] ||= (e) => p.value = e,
							"aria-label": o.host.t("phase")
						}, [a("option", ii, C(o.host.t("all_phases")), 1), (_(!0), i(e, null, b(w(oe), (e) => (_(), i("option", {
							key: e,
							value: e
						}, C(o.host.t(`phases.${e}`)), 9, ai))), 128))], 8, ri), [[D, p.value]]),
						a("label", oi, [j(a("input", {
							"onUpdate:modelValue": l[3] ||= (e) => m.value = e,
							type: "checkbox"
						}, null, 512), [[T, m.value]]), s(" " + C(o.host.t("show_archived")), 1)])
					]), d.value ? (_(), i("p", si, C(o.host.error(d.value)), 1)) : u.value === null ? (_(), i("p", ci, C(o.host.t("loading")), 1)) : (_(), i("div", li, [g.value.length === 0 ? (_(), i("p", ui, C(o.host.t(u.value.length ? "none_match" : m.value ? "none_archived" : "none_project")), 1)) : (_(), i("table", di, [a("thead", null, [a("tr", null, [
						a("th", null, C(o.host.t("project")), 1),
						a("th", null, C(o.host.t("customer")), 1),
						a("th", null, C(o.host.t("phase")), 1),
						a("th", null, C(o.host.t("contractors")), 1)
					])]), a("tbody", null, [(_(!0), i(e, null, b(g.value, (e) => (_(), i("tr", { key: e.id }, [
						a("td", null, [c(y, { to: `${w(V)}/projects/${e.id}` }, {
							default: A(() => [s(C(e.name), 1)]),
							_: 2
						}, 1032, ["to"]), a("small", null, C(e.address), 1)]),
						a("td", { "data-label": o.host.t("customer") }, C(e.customer.name), 9, fi),
						a("td", { "data-label": o.host.t("phase") }, [c(J, {
							host: o.host,
							kind: "phases",
							value: e.phase
						}, null, 8, ["host", "value"])], 8, pi),
						a("td", { "data-label": o.host.t("contractors") }, [s(C(e.contractors.length), 1), e.expired_insurances ? (_(), i("small", hi, C(o.host.t("expired_count", { count: e.expired_insurances })), 1)) : r("", !0)], 8, mi)
					]))), 128))])]))]))]),
					h.value ? (_(), n(Y, {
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
}, _i = "building-projects", vi = "building-projects:manage-projects", yi = Object.keys(Er.en.building_projects.errors);
window.InvoiceShelf.booting((e, t, n) => {
	n.addMessages(Er);
	let r = (t, n) => e.config.globalProperties.$t(`building_projects.${t}`, n ?? {}), i = {
		client: n.client,
		t: r,
		error: (e) => r(`errors.${yi.includes(e) ? e : "invalid"}`),
		notify: (e, t) => n.notify(e, t),
		go: (e) => t.push(`/admin/modules/${_i}/${e}`)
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
			gi,
			"projects"
		],
		[
			"project",
			"projects/:id(\\d+)",
			$r,
			"project"
		],
		[
			"documents",
			"documents",
			or,
			"documents"
		],
		[
			"document",
			"documents/:id(\\d+)",
			Bn,
			"document"
		],
		[
			"document-types",
			"documents/types",
			Tr,
			"document_types"
		],
		[
			"contractors",
			"contractors",
			gt,
			"contractors"
		],
		[
			"contractor",
			"contractors/:id(\\d+)",
			Ve,
			"contractor"
		]
	]) n.registerPage({
		id: e,
		module: _i,
		path: t,
		component: a(r),
		meta: {
			ability: vi,
			title: `building_projects.${i}`
		}
	});
	n.registerEntityPanel("customer", {
		id: `${_i}.customer-projects`,
		component: l({
			props: { context: {
				type: Object,
				required: !0
			} },
			setup: (e) => () => {
				let t = e.context.record();
				return t && e.context.can(vi) ? d(Dt, {
					key: t.id,
					customerId: t.id,
					host: i
				}) : null;
			}
		})
	});
});
