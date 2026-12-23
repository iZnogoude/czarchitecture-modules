// node_modules/.pnpm/@vue+shared@3.5.46/node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function e(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var t = {}, n = [], r = () => {}, i = () => !1, a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), o = (e) => e.startsWith("onUpdate:"), s = Object.assign, c = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => x(e) === "[object Map]", p = (e) => x(e) === "[object Set]", m = (e) => x(e) === "[object Date]", h = (e) => typeof e == "function", g = (e) => typeof e == "string", _ = (e) => typeof e == "symbol", v = (e) => typeof e == "object" && !!e, y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch), b = Object.prototype.toString, x = (e) => b.call(e), ee = (e) => x(e).slice(8, -1), S = (e) => x(e) === "[object Object]", C = (e) => g(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, te = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ne = 1e4, re = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > ne && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, ie = /-\w/g, w = /* @__PURE__ */ re((e) => e.replace(ie, (e) => e.slice(1).toUpperCase())), ae = /\B([A-Z])/g, oe = /* @__PURE__ */ re((e) => e.replace(ae, "-$1").toLowerCase()), se = /* @__PURE__ */ re((e) => e.charAt(0).toUpperCase() + e.slice(1)), ce = /* @__PURE__ */ re((e) => e ? `on${se(e)}` : ""), T = (e, t) => !Object.is(e, t), E = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, le = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, ue = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, de, fe = () => de ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function pe(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? _e(r) : pe(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (g(e) || v(e)) return e;
}
var me = /;(?![^(]*\))/g, he = /:([^]+)/, ge = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function _e(e) {
	let t = {};
	return e.replace(ge, (e) => e.startsWith("/*") ? "" : e).split(me).forEach((e) => {
		if (e) {
			let n = e.split(he);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function D(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = D(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
function ve(e) {
	if (!e) return null;
	let { class: t, style: n } = e;
	return t && !g(t) && (e.class = D(t)), n && (e.style = pe(n)), e;
}
var ye = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", be = /* @__PURE__ */ e(ye);
ye + "";
function xe(e) {
	return !!e || e === "";
}
function Se(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = Ee(e[i], t[i], n);
	return r;
}
function Ce(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && Ee(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function we(e, t, n) {
	let r = f(e), i = f(t);
	if (r || i || (r = p(e), i = p(t), r || i)) return r && i ? Ce(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = u(e, r), a = u(t, r);
		if (i && !a || !i && a || !Ee(e[r], t[r], n)) return !1;
	}
	return Oe(e) === Oe(t);
}
function Te(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function Ee(e, t, n) {
	if (e === t) return !0;
	let r = m(e), i = m(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _(e), i = _(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? Te(e, t, n, Se) : !1 : (r = v(e), i = v(t), r || i ? !r || !i ? !1 : Te(e, t, n, we) : String(e) === String(t))));
}
function De(e, t) {
	return e.findIndex((e) => Ee(e, t));
}
function Oe(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? x(e) : String(e);
}
var ke = (e) => !!(e && e.__v_isRef === !0), O = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? ke(e) ? O(e.value) : JSON.stringify(e, Ae, 2) : String(e), Ae = (e, t) => ke(t) ? Ae(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[je(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => je(e)) } : _(t) ? je(t) : v(t) && !d(t) && !S(t) ? String(t) : t, je = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, k, Me = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && k && (k.active ? (this.parent = k, this.index = (k.scopes || (k.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = k;
			try {
				return k = this, e();
			} finally {
				k = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = k, k = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (k === this) k = this.prevScope;
			else {
				let e = k;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function Ne() {
	return k;
}
var A, Pe = /* @__PURE__ */ new WeakSet(), Fe = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, k && (k.active ? k.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Pe.has(this) && (Pe.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ze(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, Qe(this), He(this);
		let e = A, t = Je;
		A = this, Je = !0;
		try {
			return this.fn();
		} finally {
			Ue(this), A = e, Je = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Ke(e);
			this.deps = this.depsTail = void 0, Qe(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Pe.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		We(this) && this.run();
	}
	get dirty() {
		return We(this);
	}
}, Ie = 0, Le, Re;
function ze(e, t = !1) {
	e.flags |= 8, t ? (e.next = Re, Re = e) : (e.next = Le, Le = e);
}
function Be() {
	Ie++;
}
function Ve() {
	if (--Ie > 0) return;
	if (Re) {
		let e = Re;
		for (Re = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Le;) {
		let t = Le;
		for (Le = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function He(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ue(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Ke(r), qe(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function We(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Ge(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Ge(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === $e) || (e.globalVersion = $e, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !We(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = A, r = Je;
	A = e, Je = !0;
	try {
		He(e);
		let n = e.fn(e._value);
		(t.version === 0 || T(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		A = n, Je = r, Ue(e), e.flags &= -3;
	}
}
function Ke(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Ke(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function qe(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Je = !0, Ye = [];
function Xe() {
	Ye.push(Je), Je = !1;
}
function Ze() {
	let e = Ye.pop();
	Je = e === void 0 || e;
}
function Qe(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = A;
		A = void 0;
		try {
			t();
		} finally {
			A = e;
		}
	}
}
var $e = 0, et = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, tt = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!A || !Je || A === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== A) t = this.activeLink = new et(A, this), A.deps ? (t.prevDep = A.depsTail, A.depsTail.nextDep = t, A.depsTail = t) : A.deps = A.depsTail = t, nt(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = A.depsTail, t.nextDep = void 0, A.depsTail.nextDep = t, A.depsTail = t, A.deps === t && (A.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, $e++, this.notify(e);
	}
	notify(e) {
		Be();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Ve();
		}
	}
};
function nt(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) nt(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var rt = /* @__PURE__ */ new WeakMap(), it = /* @__PURE__ */ Symbol(""), at = /* @__PURE__ */ Symbol(""), ot = /* @__PURE__ */ Symbol("");
function j(e, t, n) {
	if (Je && A) {
		let t = rt.get(e);
		t || rt.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new tt()), r.map = t, r.key = n), r.track();
	}
}
function st(e, t, n, r, i, a) {
	let o = rt.get(e);
	if (!o) {
		$e++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Be(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && C(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === ot || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(ot)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(it)), f(e) && s(o.get(at)));
				break;
			case "delete":
				i || (s(o.get(it)), f(e) && s(o.get(at)));
				break;
			case "set": f(e) && s(o.get(it));
		}
	}
	Ve();
}
function ct(e) {
	let t = /* @__PURE__ */ N(e);
	return t === e || (j(t, "iterate", ot), /* @__PURE__ */ M(e)) ? t : /* @__PURE__ */ qt(e) ? /* @__PURE__ */ Kt(e) ? t.map((e) => Xt(P(e))) : t.map(Xt) : t.map(P);
}
function lt(e) {
	return j(e = /* @__PURE__ */ N(e), "iterate", ot), e;
}
function ut(e, t) {
	return /* @__PURE__ */ qt(e) ? Xt(/* @__PURE__ */ Kt(e) ? P(t) : t) : P(t);
}
var dt = {
	__proto__: null,
	[Symbol.iterator]() {
		return ft(this, Symbol.iterator, (e) => ut(this, e));
	},
	concat(...e) {
		return ct(this).concat(...e.map((e) => d(e) ? ct(e) : e));
	},
	entries() {
		return ft(this, "entries", (e) => (e[1] = ut(this, e[1]), e));
	},
	every(e, t) {
		return ht(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return ht(this, "filter", e, t, (e) => e.map((e) => ut(this, e)), arguments);
	},
	find(e, t) {
		return ht(this, "find", e, t, (e) => ut(this, e), arguments);
	},
	findIndex(e, t) {
		return ht(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return ht(this, "findLast", e, t, (e) => ut(this, e), arguments);
	},
	findLastIndex(e, t) {
		return ht(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return ht(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return _t(this, "includes", e);
	},
	indexOf(...e) {
		return _t(this, "indexOf", e);
	},
	join(e) {
		return ct(this).join(e);
	},
	lastIndexOf(...e) {
		return _t(this, "lastIndexOf", e);
	},
	map(e, t) {
		return ht(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return vt(this, "pop");
	},
	push(...e) {
		return vt(this, "push", e);
	},
	reduce(e, ...t) {
		return gt(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return gt(this, "reduceRight", e, t);
	},
	shift() {
		return vt(this, "shift");
	},
	some(e, t) {
		return ht(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return vt(this, "splice", e);
	},
	toReversed() {
		return ct(this).toReversed();
	},
	toSorted(e) {
		return ct(this).toSorted(e);
	},
	toSpliced(...e) {
		return ct(this).toSpliced(...e);
	},
	unshift(...e) {
		return vt(this, "unshift", e);
	},
	values() {
		return ft(this, "values", (e) => ut(this, e));
	}
};
function ft(e, t, n) {
	let r = lt(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ M(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => pt(a.next(), n), i !== mt[t] && Object.defineProperties(e, {
				return: { get() {
					let e = a.return;
					return typeof e == "function" ? e.bind(a) : e;
				} },
				throw: { get() {
					let e = a.throw;
					return typeof e == "function" ? e.bind(a) : e;
				} }
			}), e;
		}
		a._next = a.next, a.next = () => pt(a._next(), n);
	}
	return a;
}
function pt(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var mt = Array.prototype;
function ht(e, t, n, r, i, a) {
	let o = lt(e), s = o !== e && !/* @__PURE__ */ M(e), c = o[t];
	if (c !== mt[t]) {
		let t = c.apply(e, a);
		return s ? P(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, ut(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function gt(e, t, n, r) {
	let i = lt(e), a = i !== e && !/* @__PURE__ */ M(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = ut(e, t)), n.call(this, t, ut(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? ut(e, c) : c;
}
function _t(e, t, n) {
	let r = /* @__PURE__ */ N(e);
	j(r, "iterate", ot);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Jt(n[0]) ? (n[0] = /* @__PURE__ */ N(n[0]), r[t](...n)) : i;
}
function vt(e, t, n = []) {
	Xe(), Be();
	let r = (/* @__PURE__ */ N(e))[t].apply(e, n);
	return Ve(), Ze(), r;
}
var yt = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), bt = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function xt(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ N(this);
	return j(t, "has", e), t.hasOwnProperty(e);
}
var St = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Bt : zt : i ? Rt : Lt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = dt[t])) return e;
			if (t === "hasOwnProperty") return xt;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ F(e) ? e : n);
		if ((_(t) ? bt.has(t) : yt(t)) || (r || j(e, "get", t), i)) return o;
		if (/* @__PURE__ */ F(o)) {
			let e = a && C(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ Wt(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ Wt(o) : /* @__PURE__ */ Ht(o) : o;
	}
}, Ct = class extends St {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && C(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ qt(i);
			if (!/* @__PURE__ */ M(n) && !/* @__PURE__ */ qt(n) && (i = /* @__PURE__ */ N(i), n = /* @__PURE__ */ N(n)), !a && /* @__PURE__ */ F(i) && !/* @__PURE__ */ F(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ F(e) ? e : r);
		return e === /* @__PURE__ */ N(r) && s && (o ? T(n, i) && st(e, "set", t, n, i) : st(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && st(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return _(t) && bt.has(t) || j(e, "has", t), n;
	}
	ownKeys(e) {
		return j(e, "iterate", d(e) ? "length" : it), Reflect.ownKeys(e);
	}
}, wt = class extends St {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, Tt = /* @__PURE__ */ new Ct(), Et = /* @__PURE__ */ new wt(), Dt = /* @__PURE__ */ new Ct(!0), Ot = (e) => e, kt = (e) => Reflect.getPrototypeOf(e);
function At(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ N(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? Ot : t ? Xt : P;
		return !t && j(a, "iterate", l ? at : it), s(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: c ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function jt(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Mt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ N(r), a = /* @__PURE__ */ N(n);
			e || (T(n, a) && j(i, "get", n), j(i, "get", a));
			let { has: o } = kt(i), s = t ? Ot : e ? Xt : P;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && j(/* @__PURE__ */ N(t), "iterate", it), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ N(n), i = /* @__PURE__ */ N(t);
			return e || (T(t, i) && j(r, "has", t), j(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ N(a), s = t ? Ot : e ? Xt : P;
			return !e && j(o, "iterate", it), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: jt("add"),
		set: jt("set"),
		delete: jt("delete"),
		clear: jt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ N(this), r = kt(n), i = /* @__PURE__ */ N(e), a = !t && !/* @__PURE__ */ M(e) && !/* @__PURE__ */ qt(e) ? i : e;
			return r.has.call(n, a) || T(e, a) && r.has.call(n, e) || T(i, a) && r.has.call(n, i) || (n.add(a), st(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ M(n) || /* @__PURE__ */ qt(n) || (n = /* @__PURE__ */ N(n));
			let r = /* @__PURE__ */ N(this), { has: i, get: a } = kt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ N(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? T(n, s) && st(r, "set", e, n, s) : st(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ N(this), { has: n, get: r } = kt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ N(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && st(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ N(this), t = e.size !== 0, n = e.clear();
			return t && st(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = At(r, e, t);
	}), n;
}
function Nt(e, t) {
	let n = Mt(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(u(n, i) && i in r ? n : r, i, a);
}
var Pt = { get: /* @__PURE__ */ Nt(!1, !1) }, Ft = { get: /* @__PURE__ */ Nt(!1, !0) }, It = { get: /* @__PURE__ */ Nt(!0, !1) }, Lt = /* @__PURE__ */ new WeakMap(), Rt = /* @__PURE__ */ new WeakMap(), zt = /* @__PURE__ */ new WeakMap(), Bt = /* @__PURE__ */ new WeakMap();
function Vt(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function Ht(e) {
	return /* @__PURE__ */ qt(e) ? e : Gt(e, !1, Tt, Pt, Lt);
}
// @__NO_SIDE_EFFECTS__
function Ut(e) {
	return Gt(e, !1, Dt, Ft, Rt);
}
// @__NO_SIDE_EFFECTS__
function Wt(e) {
	return Gt(e, !0, Et, It, zt);
}
function Gt(e, t, n, r, i) {
	if (!v(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Vt(ee(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Kt(e) {
	return /* @__PURE__ */ qt(e) ? /* @__PURE__ */ Kt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function qt(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function M(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Jt(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function N(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ N(t) : e;
}
function Yt(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && le(e, "__v_skip", !0), e;
}
var P = (e) => v(e) ? /* @__PURE__ */ Ht(e) : e, Xt = (e) => v(e) ? /* @__PURE__ */ Wt(e) : e;
// @__NO_SIDE_EFFECTS__
function F(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function I(e) {
	return Zt(e, !1);
}
function Zt(e, t) {
	return /* @__PURE__ */ F(e) ? e : new Qt(e, t);
}
var Qt = class {
	constructor(e, t) {
		this.dep = new tt(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ N(e), this._value = t ? e : P(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ M(e) || /* @__PURE__ */ qt(e);
		e = n ? e : /* @__PURE__ */ N(e), T(e, t) && (this._rawValue = e, this._value = n ? e : P(e), this.dep.trigger());
	}
};
function L(e) {
	return /* @__PURE__ */ F(e) ? e.value : e;
}
var $t = {
	get: (e, t, n) => t === "__v_raw" ? e : L(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ F(i) && !/* @__PURE__ */ F(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function en(e) {
	return /* @__PURE__ */ Kt(e) ? e : new Proxy(e, $t);
}
var tn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new tt(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = $e - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && A !== this) return ze(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Ge(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function nn(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new tn(r, i, n);
}
var rn = {}, an = /* @__PURE__ */ new WeakMap(), on = void 0;
function sn(e, t = !1, n = on) {
	if (n) {
		let t = an.get(n);
		t || an.set(n, t = []), t.push(e);
	}
}
function cn(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f } = i, p = (e) => o ? e : /* @__PURE__ */ M(e) || o === !1 || o === 0 ? ln(e, 1) : ln(e), m, g, _, v, y = !1, b = !1;
	if (/* @__PURE__ */ F(e) ? (g = () => e.value, y = /* @__PURE__ */ M(e)) : /* @__PURE__ */ Kt(e) ? (g = () => p(e), y = !0) : d(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ Kt(e) || /* @__PURE__ */ M(e)), g = () => e.map((e) => {
		if (/* @__PURE__ */ F(e)) return e.value;
		if (/* @__PURE__ */ Kt(e)) return p(e);
		if (h(e)) return f ? f(e, 2) : e();
	})) : g = h(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (_) {
			Xe();
			try {
				_();
			} finally {
				Ze();
			}
		}
		let t = on;
		on = m;
		try {
			return f ? f(e, 3, [v]) : e(v);
		} finally {
			on = t;
		}
	} : r, n && o) {
		let e = g, t = o === !0 ? 1e400 : o;
		g = () => ln(e(), t);
	}
	let x = Ne(), ee = () => {
		m.stop(), x && x.active && c(x.effects, m);
	};
	if (s && n) {
		let e = n;
		n = (...t) => {
			try {
				return e(...t);
			} finally {
				ee();
			}
		};
	}
	let S = b ? Array(e.length).fill(rn) : rn, C = (e) => {
		if (m.flags & 1 && (m.dirty || e)) {
			if (n) {
				let t = m.run();
				if (e || o || y || (b ? t.some((e, t) => T(e, S[t])) : T(t, S))) {
					let e = on;
					Xe();
					try {
						_ && _(), on = m;
						let e = [
							t,
							S === rn ? void 0 : b && S[0] === rn ? [] : S,
							v
						];
						S = t, f ? f(n, 3, e) : n(...e);
					} finally {
						on = e, Ze();
					}
				}
			} else m.run();
		}
	};
	return u && u(C), m = new Fe(g), m.scheduler = l ? () => l(C, !1) : C, v = (e) => sn(e, !1, m), _ = m.onStop = () => {
		let e = an.get(m);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			an.delete(m);
		}
	}, n ? a ? C(!0) : S = m.run() : l ? l(C.bind(null, !0), !0) : m.run(), ee.pause = m.pause.bind(m), ee.resume = m.resume.bind(m), ee.stop = ee, ee;
}
function ln(e, t = 1e400, n) {
	if (t <= 0 || !v(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ F(e)) ln(e.value, t, n);
	else if (d(e)) for (let r = 0; r < e.length; r++) ln(e[r], t, n);
	else if (p(e) || f(e)) e.forEach((e) => {
		ln(e, t, n);
	});
	else if (S(e)) {
		for (let r in e) ln(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && ln(e[r], t, n);
	}
	return e;
}
// node_modules/.pnpm/@vue+runtime-core@3.5.46/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function un(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		fn(e, t, n);
	}
}
function dn(e, t, n, r) {
	if (h(e)) {
		let i = un(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			fn(e, t, n, void 0, !0);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(dn(e[a], t, n, r));
		return i;
	}
}
function fn(e, n, r, i = !0, a = !1) {
	let o = n ? n.vnode : null, { errorHandler: s, throwUnhandledErrorInProduction: c } = n && n.appContext.config || t;
	if (n) {
		let t = n.parent, i = n.proxy, o = `https://vuejs.org/error-reference/#runtime-${r}`;
		for (; t;) {
			let n = t.ec;
			if (n && !t.isUnmounted && (!a || t.scope.active)) {
				for (let t = 0; t < n.length; t++) if (n[t](e, i, o) === !1) return;
			}
			t = t.parent;
		}
		if (s) {
			Xe(), un(s, null, 10, [
				e,
				i,
				o
			]), Ze();
			return;
		}
	}
	pn(e, r, o, i, c);
}
function pn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var R = [], mn = -1, hn = [], gn = null, _n = 0, vn = /* @__PURE__ */ Promise.resolve(), yn = null;
function bn(e) {
	let t = yn || vn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function xn(e) {
	let t = mn + 1, n = R.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = R[r], a = kn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Sn(e) {
	if (!(e.flags & 1)) {
		let t = kn(e), n = R[R.length - 1];
		!n || !(e.flags & 2) && t >= kn(n) ? R.push(e) : R.splice(xn(t), 0, e), e.flags |= 1, Cn();
	}
}
function Cn() {
	yn ||= vn.then(An);
}
function wn(e) {
	if (!d(e)) gn && e.id === -1 ? gn.splice(_n + 1, 0, e) : e.flags & 1 || (hn.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) hn.push(e[t]);
	Cn();
}
function Tn(e, t, n, r = mn + 1) {
	for (; r < R.length; r++) {
		let n = R[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			R.splice(r, 1), r = e ? r - 1 : mn, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function En(e, t, n = 0) {
	if (hn.length) {
		let e = hn, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < hn.length; i++) {
				let a = hn[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? hn[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => kn(e) - kn(t));
		if (hn.length = r, gn) {
			for (let e = 0; e < i.length; e++) gn.push(i[e]);
			return;
		}
		for (gn = i, _n = 0; _n < gn.length; _n++) {
			let e = gn[_n];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		gn = null, _n = 0;
	}
}
var Dn = !1;
function On(e, t) {
	if (Dn) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(hn);
	e(), Dn = !0;
	try {
		Tn(void 0, t), En(void 0, n, t);
	} finally {
		Dn = !1;
	}
}
var kn = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function An(e) {
	try {
		for (mn = 0; mn < R.length; mn++) {
			let e = R[mn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), un(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; mn < R.length; mn++) {
			let e = R[mn];
			e && (e.flags &= -2);
		}
		mn = -1, R.length = 0, En(e), yn = null, (R.length || hn.length) && An(e);
	}
}
var z = null, jn = null;
function Mn(e) {
	let t = z;
	return z = e, jn = e && e.type.__scopeId || null, t;
}
function B(e, t = z, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && Vi(-1);
		let i = Mn(t), a = Ri.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = Ri.length; e > a; e--) zi();
			Mn(i), r._d && Vi(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function Nn(e, n) {
	if (z === null) return e;
	let r = ba(z), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let [a, o, s, c = t] = n[e];
		a && (h(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && ln(o), i.push({
			dir: a,
			instance: r,
			value: o,
			oldValue: void 0,
			arg: s,
			modifiers: c
		}));
	}
	return e;
}
function Pn(e, t, n, r) {
	let i = e;
	if (r === "beforeMount") e._mount = e;
	else if (r === "beforeUpdate") {
		let n = t && t._mount;
		n && (n._latest = e, e._mount = n);
	} else if (r === "mounted") {
		let t = e._latest;
		e._mount = e._latest = void 0, t && (i = t, t._mount = void 0);
	}
	let a = i.dirs, o = t && t.dirs;
	for (let c = 0; c < a.length; c++) {
		let l = a[c];
		o ? l.oldValue = o[c].value : r === "mounted" && l.oldValue !== void 0 && (l = s({}, l, { oldValue: void 0 }));
		let u = l.dir[r];
		u && (Xe(), dn(u, n, 8, [
			e.el,
			l,
			i,
			t
		]), Ze());
	}
}
function Fn(e, t) {
	if (Q) {
		let n = Q.provides, r = Q.parent && Q.parent.provides;
		r === n && (n = Q.provides = Object.create(r)), n[e] = t;
	}
}
function In(e, t, n = !1) {
	let r = oa();
	if (r || Gr) {
		let i = Gr ? Gr._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
var Ln = /* @__PURE__ */ Symbol.for("v-scx"), Rn = () => In(Ln);
function zn(e, t, n) {
	return Bn(e, t, n);
}
function Bn(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (fa) {
		if (c === "sync") {
			let e = Rn();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = Q;
	u.call = (e, t, n) => dn(e, p, t, n);
	let m = !1;
	c === "post" ? u.scheduler = (e) => {
		e.i = p, H(e, p && p.suspense);
	} : c !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : Sn(e);
	}), u.augmentJob = (e) => {
		n && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = cn(e, n, u);
	return fa && (f ? f.push(h) : d && h()), h;
}
function Vn(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? Hn(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = la(this), s = Bn(i, a.bind(r), n);
	return o(), s;
}
function Hn(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Un = /* @__PURE__ */ Symbol("_vte"), Wn = (e) => e.__isTeleport, Gn = /* @__PURE__ */ Symbol("_leaveCb");
function Kn(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== W) {
			t = n;
			break;
		}
	}
	return t;
}
function qn(e) {
	if (!nr(e)) return Wn(e.type) && e.children ? Kn(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function Jn(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Jn(Wn(n.type) && qn(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && Jn(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === U && d(e.children)) {
		let n = Qr(e.children, !1);
		n && Jn(n, t);
	}
}
function Yn(e) {
	if (e.component) return Yn(e.component.subTree);
	if (e.type === U) {
		let t = d(e.children) && Qr(e.children, !1);
		return t ? Yn(t) : void 0;
	}
	if (e.type !== W) return e;
}
function Xn(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function Zn(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var Qn = /* @__PURE__ */ new WeakMap();
function $n(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => $n(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (tr(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && $n(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? ba(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ N(v), b = v === t ? i : (e) => !Zn(_, e) && u(y, e), x = (e, t) => !(t && Zn(_, t));
	if (m != null && m !== p) {
		if (er(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ F(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) un(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ F(p);
		if (t || n) {
			let i = () => {
				if (e.f) {
					let n = t ? b(p) ? v[p] : _[p] : x(p) || !e.k ? p.value : _[e.k];
					if (o) d(n) && c(n, s);
					else if (d(n)) n.includes(s) || n.push(s);
					else if (t) _[p] = [s], b(p) && (v[p] = _[p]);
					else {
						let t = [s];
						x(p, e.k) && (p.value = t), e.k && (_[e.k] = t);
					}
				} else t ? (_[p] = l, b(p) && (v[p] = l)) : n && (x(p, e.k) && (p.value = l), e.k && (_[e.k] = l));
			};
			if (l) {
				let t = () => {
					i(), Qn.delete(e);
				};
				t.id = -1, Qn.set(e, t), H(t, r);
			} else er(e), i();
		}
	}
}
function er(e) {
	let t = Qn.get(e);
	t && (t.flags |= 8, Qn.delete(e));
}
fe().requestIdleCallback, fe().cancelIdleCallback;
var tr = (e) => !!e.type.__asyncLoader, nr = (e) => e.type.__isKeepAlive;
function rr(e, t) {
	ar(e, "a", t);
}
function ir(e, t) {
	ar(e, "da", t);
}
function ar(e, t, n = Q) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (sr(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) nr(e.parent.vnode) && or(r, t, n, e), e = e.parent;
	}
}
function or(e, t, n, r) {
	let i = sr(t, e, r, !0), a = sr("um", () => c(r[t], i), n);
	a.flags = 16;
}
function sr(e, t, n = Q, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Xe();
			let i = la(n), a = dn(t, n, e, r);
			return i(), Ze(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var cr = (e) => (t, n = Q) => {
	fa && e !== "sp" || sr(e, (...e) => t(...e), n);
}, lr = cr("bm"), ur = cr("m"), dr = cr("bu"), fr = cr("u"), pr = cr("bum"), mr = cr("um"), hr = cr("sp"), gr = cr("rtg"), _r = cr("rtc");
function vr(e, t = Q) {
	sr("ec", e, t);
}
var yr = /* @__PURE__ */ Symbol.for("v-ndc");
function br(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ Kt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ M(e), s = /* @__PURE__ */ qt(e), e = lt(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Xt(P(e[n])) : P(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (v(e)) {
		if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
		else {
			let n = Object.keys(e);
			i = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				i[r] = t(e[o], o, r, a && a[r]);
			}
		}
	} else i = [];
	return n && (n[r] = i), i;
}
function xr(e, t, n, r, i, a) {
	if (n ??= {}, z.ce || z.parent && tr(z.parent) && z.parent.ce) {
		let e = a != null && n.key == null ? s({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), K(), J(U, null, [X("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let c = Ri.length;
	K();
	let l;
	try {
		let i = o && Sr(o(n)), s = n.key || a || i && i.key;
		l = J(U, { key: (s && !_(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = Ri.length; e > c; e--) zi();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]), l;
}
function Sr(e) {
	return e.some((e) => !Ui(e) || !(e.type === W || e.type === U && !Sr(e.children))) ? e : null;
}
var Cr = (e) => e ? da(e) ? ba(e) : Cr(e.parent) : null, wr = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Cr(e.parent),
	$root: (e) => Cr(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Nr(e),
	$forceUpdate: (e) => e.f ||= () => {
		Sn(e.update);
	},
	$nextTick: (e) => e.n ||= bn.bind(e.proxy),
	$watch: (e) => Vn.bind(e)
}), Tr = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), Er = {
	get({ _: e }, n) {
		if (n === "__v_skip") return !0;
		let { ctx: r, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (n[0] !== "$") {
			let e = s[n];
			if (e !== void 0) switch (e) {
				case 1: return i[n];
				case 2: return a[n];
				case 4: return r[n];
				case 3: return o[n];
			}
			else if (Tr(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else Or && (s[n] = 0);
		}
		let d = wr[n], f, p;
		if (d) return n === "$attrs" && j(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return Tr(a, n) ? (a[n] = r, !0) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) || n[0] === "$" && n.slice(1) in e ? !1 : (o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || Tr(n, c) || u(o, c) || u(i, c) || u(wr, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Dr(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var Or = !0;
function kr(e) {
	let t = Nr(e), n = e.proxy, i = e.ctx;
	Or = !1, t.beforeCreate && jr(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: y, deactivated: b, beforeDestroy: x, beforeUnmount: ee, destroyed: S, unmounted: C, render: te, renderTracked: ne, renderTriggered: re, errorCaptured: ie, serverPrefetch: w, expose: ae, inheritAttrs: oe, components: se, directives: ce, filters: T } = t;
	if (u && Ar(u, i, null), s) for (let e in s) {
		let t = s[e];
		h(t) && (i[e] = t.bind(n));
	}
	if (a) {
		let t = a.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ Ht(t));
	}
	if (Or = !0, o) for (let e in o) {
		let t = o[e], a = Sa({
			get: h(t) ? t.bind(n, n) : h(t.get) ? t.get.bind(n, n) : r,
			set: !h(t) && h(t.set) ? t.set.bind(n) : r
		});
		Object.defineProperty(i, e, {
			enumerable: !0,
			configurable: !0,
			get: () => a.value,
			set: (e) => a.value = e
		});
	}
	if (c) for (let e in c) Mr(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			Fn(t, e[t]);
		});
	}
	f && jr(f, e, "c");
	function E(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (E(lr, p), E(ur, m), E(dr, g), E(fr, _), E(rr, y), E(ir, b), E(vr, ie), E(_r, ne), E(gr, re), E(pr, ee), E(mr, C), E(hr, w), d(ae)) {
		if (ae.length) {
			let t = e.exposed ||= {};
			ae.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	te && e.render === r && (e.render = te), oe != null && (e.inheritAttrs = oe), se && (e.components = se), ce && (e.directives = ce), w && Xn(e);
}
function Ar(e, t, n = r) {
	d(e) && (e = Rr(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? In(r.from || n, r.default, !0) : In(r.from || n) : In(r), /* @__PURE__ */ F(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function jr(e, t, n) {
	dn(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Mr(e, t, n, r) {
	let i = r.includes(".") ? Hn(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && zn(i, n);
	} else if (h(e)) zn(i, e.bind(n));
	else if (v(e)) {
		if (d(e)) e.forEach((e) => Mr(e, t, n, r));
		else {
			let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
			h(r) && zn(i, r, e);
		}
	}
}
function Nr(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Pr(c, e, o, !0)), Pr(c, t, o)), v(t) && a.set(t, c), c;
}
function Pr(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Pr(e, a, n, !0), i && i.forEach((t) => Pr(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = Fr[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var Fr = {
	data: Ir,
	props: Br,
	emits: Br,
	methods: zr,
	computed: zr,
	beforeCreate: V,
	created: V,
	beforeMount: V,
	mounted: V,
	beforeUpdate: V,
	updated: V,
	beforeDestroy: V,
	beforeUnmount: V,
	destroyed: V,
	unmounted: V,
	activated: V,
	deactivated: V,
	errorCaptured: V,
	serverPrefetch: V,
	components: zr,
	directives: zr,
	watch: Vr,
	provide: Ir,
	inject: Lr
};
function Ir(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function Lr(e, t) {
	return zr(Rr(e), Rr(t));
}
function Rr(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function V(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function zr(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Br(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), Dr(e), Dr(t ?? {})) : t;
}
function Vr(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = s(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = V(e[r], t[r]);
	return n;
}
function Hr() {
	return {
		app: null,
		config: {
			isNativeTag: i,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var Ur = 0;
function Wr(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (r = null);
		let i = Hr(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: Ur++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: Ca,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && h(e.install) ? (a.add(e), e.install(l, ...t)) : h(e) && (a.add(e), e(l, ...t))), l;
			},
			mixin(e) {
				return i.mixins.includes(e) || i.mixins.push(e), l;
			},
			component(e, t) {
				return t ? (i.components[e] = t, l) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, l) : i.directives[e];
			},
			mount(a, o, s) {
				if (!c) {
					let u = l._ceVNode || X(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, ba(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (dn(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = Gr;
				Gr = l;
				try {
					return e();
				} finally {
					Gr = t;
				}
			}
		};
		return l;
	};
}
var Gr = null, Kr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${w(t)}Modifiers`] || e[`${oe(t)}Modifiers`];
function qr(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && Kr(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = a.map(ue)));
	let c, l = i[c = ce(n)] || i[c = ce(w(n))];
	!l && o && (l = i[c = ce(oe(n))]), l && dn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, dn(u, e, 6, a);
	}
}
var Jr = /* @__PURE__ */ new WeakMap();
function Yr(e, t, n = !1) {
	let r = n ? Jr : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = Yr(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function Xr(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, oe(t)) || u(e, t));
}
function Zr(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = Mn(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = Zi(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = Zi(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : $r(c);
		}
	} catch (t) {
		Ri.length = 0, fn(t, e, 1), v = X(W);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = ei(y, a)), b = Yi(b, y, !1, !0));
	}
	return n.dirs && (b = Yi(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && Jn(Wn(b.type) && qn(b) || b, n.transition), v = b, Mn(_), v;
}
function Qr(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (Ui(r)) {
			if (r.type !== W || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var $r = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, ei = (e, t) => {
	let n = {};
	for (let r in e) o(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function ti(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? ni(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (ri(o, r, n) && !Xr(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || ni(r, o, l) : !!o;
	return !1;
}
function ni(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!u(e, a) || ri(t, e, a) && !Xr(n, a)) return !0;
	}
	return !1;
}
function ri(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !Ee(r, i) : r !== i;
}
function ii({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var ai = {}, oi = () => Object.create(ai), si = (e) => Object.getPrototypeOf(e) === ai;
function ci(e, t, n, r = !1) {
	let i = {}, a = oi();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), ui(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Ut(i) : e.type.props ? i : a, e.attrs = a;
}
function li(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ N(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Xr(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = w(o);
						i[t] = di(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		ui(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (u(t, a) || (r = oe(a)) !== a && u(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = di(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && u(t, e) || (delete a[e], l = !0);
	}
	l && st(e.attrs, "set", "");
}
function ui(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (te(t)) continue;
		let l = n[t], d;
		a && u(a, d = w(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : Xr(e.emitsOptions, t) || t in i && l === i[t] || (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ N(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = di(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function di(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = la(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === oe(n)) && (r = !0));
	}
	return r;
}
var fi = /* @__PURE__ */ new WeakMap();
function pi(e, r, i = !1) {
	let a = i ? fi : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = pi(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = w(c[e]);
		mi(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = w(e);
		if (mi(t)) {
			let n = c[e], r = l[t] = d(n) || h(n) ? { type: n } : s({}, n), i = r.type, a = !1, o = !0;
			if (d(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = h(t) && t.name;
				if (n === "Boolean") {
					a = !0;
					break;
				}
				n === "String" && (o = !1);
			}
			else a = h(i) && i.name === "Boolean";
			r[0] = a, r[1] = o, (a || u(r, "default")) && f.push(t);
		}
	}
	let m = [l, f];
	return v(e) && a.set(e, m), m;
}
function mi(e) {
	return e[0] !== "$" && !te(e);
}
var hi = (e) => e === "_" || e === "_ctx" || e === "$stable", gi = (e) => d(e) ? e.map(Zi) : [Zi(e)], _i = (e, t, n) => {
	if (t._n) return t;
	let r = B((...e) => gi(t(...e)), n);
	return r._c = !1, r;
}, vi = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (hi(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = _i(n, i, r);
		else if (i != null) {
			let e = gi(i);
			t[n] = () => e;
		}
	}
}, yi = (e, t) => {
	let n = gi(t);
	e.slots.default = () => n;
}, bi = (e, t, n) => {
	for (let r in t) (n || !hi(r)) && (e[r] = t[r]);
}, xi = (e, t, n) => {
	let r = e.slots = oi();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (bi(r, t, n), n && le(r, "_", e, !0)) : vi(t, r);
	} else t && yi(e, t);
}, Si = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : bi(a, n, r) : (o = !n.$stable, vi(n, a)), s = n;
	} else n && (yi(e, n), s = { default: 1 });
	if (o) for (let e in a) !hi(e) && s[e] == null && delete a[e];
}, H = Fi;
function Ci(e) {
	return wi(e);
}
function wi(e, i) {
	let a = fe();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, r, i = null, a = null, o = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Wi(e, t) && (i = xe(e), _e(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === n && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case Ii:
				y(e, t, r, i);
				break;
			case W:
				b(e, t, r, i);
				break;
			case Li:
				e ?? x(t, r, i, s);
				break;
			case U:
				se(e, t, r, i, a, o, s, c, l);
				break;
			default: f & 1 ? C(e, t, r, i, a, o, s, c, l) : f & 6 ? ce(e, t, r, i, a, o, s, c, l) : (f & 64 || f & 128) && u.process(e, t, r, i, a, o, s, c, l, Ce);
		}
		d != null && a ? $n(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && $n(e.ref, null, o, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, ee = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, S = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, C = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) ne(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), w(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, ne = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && ie(e.children, d, null, r, i, Ti(e, a), s, u), _ && Pn(e, null, r, "created"), re(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !te(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && ta(f, r, e);
		}
		_ && Pn(e, null, r, "beforeMount");
		let v = Di(i, g);
		v ? g.beforeEnter(d) : g && !g.persisted && (d[Pi] = !0), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && H(() => {
			try {
				f && ta(f, r, e), v && g.enter(d), _ && Pn(e, null, r, "mounted");
			} finally {}
		}, i);
	}, re = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Ni(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				re(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ie = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? Qi(e[l]) : Zi(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, w = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && Ei(r, !1), (g = h.onVnodeBeforeUpdate) && ta(g, r, n, e), f && Pn(n, e, r, "beforeUpdate"), r && Ei(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? ae(e.dynamicChildren, d, l, r, i, Ti(n, a), o) : s || pe(e, n, l, null, r, i, Ti(n, a), o, !1), u > 0) {
			if (u & 16) oe(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && oe(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && H(() => {
			g && ta(g, r, n, e), f && Pn(n, e, r, "updated");
		}, i);
	}, ae = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || Mi(c), d = u && (c.type === U || !Wi(c, l) || c.shapeFlag & 198) ? m(u) : n;
			v(c, l, d, null, r, i, a, o, !0);
		}
	}, oe = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !te(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (te(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, se = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), ie(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (ae(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && Oi(e, t, !0)) : pe(e, t, n, f, i, a, s, c, l);
	}, ce = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : T(t, n, r, i, a, o, c) : le(e, t, c);
	}, T = (e, t, n, r, i, a, o) => {
		let s = e.component = aa(e, r, i);
		if (nr(e) && (s.ctx.renderer = Ce), pa(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ue, o, a), !e.el) {
				let r = s.subTree = X(W);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else ue(s, e, t, n, i, a, o);
	}, le = (e, t, n) => {
		let r = t.component = e.component;
		if (ti(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, de(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, ue = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Ai(e);
					if (n) {
						t && (t.el = c.el, de(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? H(t, i) : l());
							};
							t.flags = 48, H(t, i);
						});
						return;
					}
				}
				let u = t, d;
				Ei(e, !1), t ? (t.el = c.el, de(e, t, o)) : t = c, n && E(n), (d = t.props && t.props.onVnodeBeforeUpdate) && ta(d, s, t, c), Ei(e, !0);
				let f = Zr(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el || Mi(p)), xe(p), e, i, a), t.el = f.el, u === null && ii(e, f.el), r && H(r, i), (d = t.props && t.props.onVnodeUpdated) && H(() => ta(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = tr(t);
				if (Ei(e, !1), l && E(l), !m && (o = c && c.onVnodeBeforeMount) && ta(o, d, t), Ei(e, !0), s && Te) {
					let t = () => {
						e.subTree = Zr(e), Te(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = Zr(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && H(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					H(() => ta(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && tr(d.vnode) && d.vnode.shapeFlag & 256) && e.a && H(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Fe(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Sn(u), Ei(e, !0), l();
	}, de = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, li(e, t.props, r, n), Si(e, t.children, n), Xe(), Tn(e), Ze();
	}, pe = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				he(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				me(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && be(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? he(l, d, n, r, i, a, o, s, c) : be(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && ie(d, n, r, i, a, o, s, c));
	}, me = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? Qi(t[p]) : Zi(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? be(e, a, o, !0, !1, f) : ie(t, r, i, a, o, s, c, l, f);
	}, he = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? Qi(t[u]) : Zi(t[u]);
			if (Wi(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? Qi(t[p]) : Zi(t[p]);
			if (Wi(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? Qi(t[u]) : Zi(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) _e(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? Qi(t[u]) : Zi(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, ee = 0, S = Array(b);
			for (u = 0; u < b; u++) S[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u];
				if (y >= b) {
					_e(n, a, o, !0);
					continue;
				}
				let i;
				if (n.key != null) i = g.get(n.key);
				else for (_ = h; _ <= p; _++) if (S[_ - h] === 0 && Wi(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? _e(n, a, o, !0) : (S[i - h] = u + 1, i >= ee ? ee = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let C = x ? ki(S) : n;
			for (_ = C.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || Mi(f) : i;
				S[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== C[_] ? ge(n, r, p, 2) : _--);
			}
		}
	}, ge = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) ge(e.component.subTree, t, n, r);
		else if (d & 128) e.suspense.move(t, n, r);
		else if (d & 64) c.move(e, t, n, Ce);
		else if (c === U) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) ge(u[e], t, n, r);
			o(e.anchor, t, n);
		} else if (c === Li) ee(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[Gn] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), H(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[Gn];
					a._isLeaving && a[Gn](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, _e = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (Xe(), $n(s, null, n, e, !0), Ze()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !tr(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && ta(_, t, e), u & 6) ye(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Pn(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, Ce, r) : l && !l.hasOnce && (a !== U || d > 0 && d & 64) ? be(l, t, n, !1, !0) : (a === U && d & 384 || !i && u & 16) && be(c, t, n), r && D(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && H(() => {
			_ && ta(_, t, e), h && Pn(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, D = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e, a = t === U;
		if (a && !i) {
			ve(n, r);
			return;
		}
		if (t === Li) {
			S(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let o = a ? Yn(e) : e, c = () => {
			a ? m(n) && ve(n, r) : s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (o && o.shapeFlag & 1 && i && !i.persisted) {
			let { leave: e, delayLeave: t } = i, n = o.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, ve = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, ye = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		ji(c), ji(l), r && E(r), i.stop(), a ? (a.flags |= 8, _e(o, e, t, n)) : o && (o.transition = e.vnode.transition, _e(o, e, t, n)), s && H(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, H(u, t);
	}, be = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) _e(e[o], t, n, r, i);
	}, xe = (e) => {
		if (e.shapeFlag & 6) return xe(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Un];
		return n ? h(n) : t;
	}, Se = (e, t, n) => {
		On(() => {
			e == null ? t._vnode && _e(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : ia());
	}, Ce = {
		p: v,
		um: _e,
		m: ge,
		r: D,
		mt: T,
		mc: ie,
		pc: pe,
		pbc: ae,
		n: xe,
		o: e
	}, we, Te;
	return i && ([we, Te] = i(Ce)), {
		render: Se,
		hydrate: we,
		createApp: Wr(Se, we)
	};
}
function Ti({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ei({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Di(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Oi(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Qi(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Oi(t, a)), a.type === Ii && (a.patchFlag === -1 && (a = i[e] = Qi(a)), a.el = t.el), a.type === W && !a.el && (a.el = t.el);
	}
}
function ki(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function Ai(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Ai(t);
}
function ji(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Mi(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return Mi(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? Mi(n.activeBranch) : null;
}
var Ni = (e) => e.__isSuspense, Pi = /* @__PURE__ */ Symbol("_deferredEnter");
function Fi(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : wn(e);
}
var U = /* @__PURE__ */ Symbol.for("v-fgt"), Ii = /* @__PURE__ */ Symbol.for("v-txt"), W = /* @__PURE__ */ Symbol.for("v-cmt"), Li = /* @__PURE__ */ Symbol.for("v-stc"), Ri = [], G = null;
function K(e = !1) {
	Ri.push(G = e ? null : []);
}
function zi() {
	Ri.pop(), G = Ri[Ri.length - 1] || null;
}
var Bi = 1;
function Vi(e, t = !1) {
	Bi += e, e < 0 && G && t && (G.hasOnce = !0);
}
function Hi(e) {
	return e.dynamicChildren = Bi > 0 ? G || n : null, zi(), Bi > 0 && G && G.push(e), e;
}
function q(e, t, n, r, i, a) {
	return Hi(Y(e, t, n, r, i, a, !0));
}
function J(e, t, n, r, i) {
	return Hi(X(e, t, n, r, i, !0));
}
function Ui(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function Wi(e, t) {
	return e.type === t.type && e.key === t.key;
}
var Gi = ({ key: e }) => e ?? null, Ki = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ F(e) || h(e) ? {
	i: z,
	r: e,
	k: t,
	f: !!n
} : e);
function Y(e, t = null, n = null, r = 0, i = null, a = e === U ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && Gi(t),
		ref: t && Ki(t),
		scopeId: jn,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: z
	};
	return s ? ($i(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), Bi > 0 && !o && G && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && G.push(c), c;
}
var X = qi;
function qi(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== yr || (e = W), Ui(e)) {
		let r = Yi(e, t, !0);
		return n && $i(r, n), Bi > 0 && !a && G && (r.shapeFlag & 6 ? G[G.indexOf(e)] = r : G.push(r)), r.patchFlag = -2, r;
	}
	if (xa(e) && (e = e.__vccOpts), t) {
		t = Ji(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = D(e)), v(n) && (/* @__PURE__ */ Jt(n) && !d(n) && (n = s({}, n)), t.style = pe(n));
	}
	let o = g(e) ? 1 : Ni(e) ? 128 : Wn(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return Y(e, t, n, r, i, o, a, !0);
}
function Ji(e) {
	return e ? /* @__PURE__ */ Jt(e) ? s({}, e) : si(e) ? s({}, e[_a] || e) : e : null;
}
function Yi(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? ea(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Gi(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(Ki(t)) : [a, Ki(t)] : Ki(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== U ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && Yi(e.ssContent),
		ssFallback: e.ssFallback && Yi(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && Jn(u, c.clone(u)), u;
}
function Xi(e = " ", t = 0) {
	return X(Ii, null, e, t);
}
function Z(e = "", t = !1) {
	return t ? (K(), J(W, null, e)) : X(W, null, e);
}
function Zi(e) {
	return e == null || typeof e == "boolean" ? X(W) : d(e) ? X(U, null, e.slice()) : Ui(e) ? Qi(e) : X(Ii, null, String(e));
}
function Qi(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Yi(e);
}
function $i(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), $i(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !si(t) ? t._ctx = z : r === 3 && z && (z.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (h(t)) {
		if (r & 65) {
			$i(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: z
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [Xi(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function ea(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = D([t.class, r.class]));
		else if (e === "style") t.style = pe([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function ta(e, t, n, r = null) {
	dn(e, t, 7, [n, r]);
}
var na = /* @__PURE__ */ Hr(), ra = 0;
function ia() {
	return ra;
}
function aa(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || na, o = {
		uid: ra++,
		vnode: e,
		type: i,
		parent: n,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new Me(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: n ? n.provides : Object.create(a.provides),
		ids: n ? n.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: pi(i, a),
		emitsOptions: Yr(i, a),
		emit: null,
		emitted: null,
		propsDefaults: t,
		inheritAttrs: i.inheritAttrs,
		ctx: t,
		data: t,
		props: t,
		attrs: t,
		slots: t,
		refs: t,
		setupState: t,
		setupContext: null,
		suspense: r,
		suspenseId: r ? r.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = qr.bind(null, o), e.ce && e.ce(o), o;
}
var Q = null, oa = () => Q || z, sa, ca;
{
	let e = fe(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	sa = t("__VUE_INSTANCE_SETTERS__", (e) => Q = e), ca = t("__VUE_SSR_SETTERS__", (e) => fa = e);
}
var la = (e) => {
	let t = Q;
	return sa(e), e.scope.on(), () => {
		e.scope.off(), sa(t);
	};
}, ua = () => {
	Q && Q.scope.off(), sa(null);
};
function da(e) {
	return e.vnode.shapeFlag & 4;
}
var fa = !1;
function pa(e, t = !1, n = !1) {
	t && ca(t);
	let { props: r, children: i } = e.vnode, a = da(e);
	ci(e, r, a, t), xi(e, i, n || t);
	let o = a ? ma(e, t) : void 0;
	return t && ca(!1), o;
}
function ma(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Er);
	let { setup: r } = n;
	if (r) {
		Xe();
		let n = e.setupContext = r.length > 1 ? ya(e) : null, i = la(e), a = un(r, e, 0, [e.props, n]), o = y(a);
		if (Ze(), i(), (o || e.sp) && !tr(e) && Xn(e), o) {
			if (a.then(ua, ua), t) return a.then((n) => {
				ca(!0);
				try {
					ha(e, n, t);
				} finally {
					ca(!1);
				}
			}).catch((t) => {
				fn(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else ha(e, a, t);
	} else ga(e, t);
}
function ha(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (e.setupState = en(t)), ga(e, n);
}
function ga(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
	{
		let t = la(e);
		Xe();
		try {
			kr(e);
		} finally {
			Ze(), t();
		}
	}
}
var _a = /* @__PURE__ */ Symbol(), va = { get(e, t) {
	return j(e, "get", ""), t === _a ? e : e[t];
} };
function ya(e) {
	return {
		attrs: new Proxy(e.attrs, va),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function ba(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(en(Yt(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in wr) return wr[n](e);
		},
		has(e, t) {
			return t in e || t in wr;
		}
	}) : e.proxy;
}
function xa(e) {
	return h(e) && "__vccOpts" in e;
}
var Sa = (e, t) => /* @__PURE__ */ nn(e, t, fa), Ca = "3.5.46", wa = void 0, Ta = typeof window < "u" && window.trustedTypes;
if (Ta) try {
	wa = /* @__PURE__ */ Ta.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var Ea = wa ? (e) => wa.createHTML(e) : (e) => e, Da = "http://www.w3.org/2000/svg", Oa = "http://www.w3.org/1998/Math/MathML", ka = typeof document < "u" ? document : null, Aa = ka && /* @__PURE__ */ ka.createElement("template"), ja = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? ka.createElementNS(Da, e) : t === "mathml" ? ka.createElementNS(Oa, e) : n ? ka.createElement(e, { is: n }) : ka.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => ka.createTextNode(e),
	createComment: (e) => ka.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => ka.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			Aa.innerHTML = Ea(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = Aa.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, Ma = /* @__PURE__ */ Symbol("_vtc");
function Na(e, t, n) {
	let r = e[Ma];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Pa = /* @__PURE__ */ Symbol("_vod"), Fa = /* @__PURE__ */ Symbol("_vsh"), Ia = /* @__PURE__ */ Symbol(""), La = /(?:^|;)\s*display\s*:/;
function Ra(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) {
			if (g(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? Ba(r, t, "");
			}
			else for (let e in t) n[e] ?? Ba(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Ba(r, i, "") : Wa(e, i, !g(t) && t ? t[i] : void 0, o) || Ba(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[Ia];
			e && (n += ";" + e), r.cssText = n, a = La.test(n);
		}
	} else t && e.removeAttribute("style");
	Pa in e && (i && t === n || (e[Pa] = a ? r.display : ""), e[Fa] && (r.display = "none"));
}
var za = /\s*!important$/;
function Ba(e, t, n) {
	if (d(n)) n.forEach((n) => Ba(e, t, n));
	else if (n ??= "", t.startsWith("--")) za.test(n) ? e.setProperty(t, n.replace(za, ""), "important") : e.setProperty(t, n);
	else {
		let r = Ua(e, t);
		za.test(n) ? e.setProperty(oe(r), n.replace(za, ""), "important") : e[r] = n;
	}
}
var Va = [
	"Webkit",
	"Moz",
	"ms"
], Ha = {};
function Ua(e, t) {
	let n = Ha[t];
	if (n) return n;
	let r = w(t);
	if (r !== "filter" && r in e) return Ha[t] = r;
	r = se(r);
	for (let n = 0; n < Va.length; n++) {
		let i = Va[n] + r;
		if (i in e) return Ha[t] = i;
	}
	return t;
}
function Wa(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var Ga = "http://www.w3.org/1999/xlink";
function Ka(e, t, n, r, i, a = be(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ga, t.slice(6, t.length)) : e.setAttributeNS(Ga, t, n) : n == null || a && !xe(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function qa(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Ea(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = xe(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Ja(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Ya(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Xa = /* @__PURE__ */ Symbol("_vei");
function Za(e, t, n, r, i = null) {
	let a = e[Xa] || (e[Xa] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = eo(t);
		r ? Ja(e, n, a[t] = io(r, i), s) : o && (Ya(e, n, o, s), a[t] = void 0);
	}
}
var Qa = /(Once|Passive|Capture)$/, $a = /^on:?(?:Once|Passive|Capture)$/;
function eo(e) {
	let t, n;
	for (; (n = e.match(Qa)) && !$a.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : oe(e.slice(2)), t];
}
var to = 0, no = /* @__PURE__ */ Promise.resolve(), ro = () => to ||= (no.then(() => to = 0), Date.now());
function io(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (d(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && dn(e, t, 5, a);
			}
		} else dn(r, t, 5, [e]);
	};
	return n.value = e, n.attached = ro(), n;
}
var ao = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, oo = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? Na(e, r, c) : t === "style" ? Ra(e, n, r) : a(t) ? o(t) || Za(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : so(e, t, r, c)) ? (qa(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Ka(e, t, r, c, s, t !== "value")) : e._isVueCE && (co(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? qa(e, w(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Ka(e, t, r, c));
};
function so(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && ao(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return ao(t) && g(n) ? !1 : t in e;
}
function co(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = w(t);
	return Array.isArray(n) ? n.some((e) => w(e) === r) : Object.keys(n).some((e) => w(e) === r);
}
var lo = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => E(t, e) : t;
};
function uo(e) {
	e.target.composing = !0;
}
function fo(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var $ = /* @__PURE__ */ Symbol("_assign"), po = /* @__PURE__ */ Symbol("_initialValue");
function mo(e, t, n) {
	return t && (e = e.trim()), n && (e = ue(e)), e;
}
var ho = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[po] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[po] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[$] = lo(i);
		let a = r || i.props && i.props.type === "number";
		Ja(e, t ? "change" : "input", (t) => {
			t.target.composing || e[$](mo(e.value, n, a));
		}), (n || a) && Ja(e, "change", () => {
			e.value = mo(e.value, n, a);
		}), t || (Ja(e, "compositionstart", uo), Ja(e, "compositionend", fo), Ja(e, "change", fo));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[po];
		delete e[po], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[$](mo(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[$] = lo(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? ue(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, go = {
	deep: !0,
	created(e, t, n) {
		e[$] = lo(n), Ja(e, "change", () => {
			let t = e._modelValue, n = So(e), r = e.checked, i = e[$];
			if (d(t)) {
				let e = De(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (p(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(Co(e, r));
		});
	},
	mounted: _o,
	beforeUpdate(e, t, n) {
		e[$] = lo(n), _o(e, t, n);
	}
};
function _o(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (d(t)) i = De(t, r.props.value) > -1;
	else if (p(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = Ee(t, Co(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var vo = {
	created(e, { value: t }, n) {
		e.checked = Ee(t, n.props.value), e[$] = lo(n), Ja(e, "change", () => {
			e[$](So(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[$] = lo(r), t !== n && (e.checked = Ee(t, r.props.value));
	}
}, yo = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, Ja(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? ue(So(e)) : So(e)), r = e.multiple, i = r ? p(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? d(i) ? t.slice() : t : i];
			try {
				e[$](i);
			} finally {
				bn(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[$] = lo(r);
	},
	mounted(e, { value: t, modifiers: { number: n } }) {
		xo(e, t, n);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[$] = lo(n);
	},
	updated(e, { value: t, modifiers: { number: n } }) {
		let r = e._pendingValue;
		e._pendingValue = void 0, r && r[0] === e.multiple && bo(t, r[1], r[0]) || xo(e, t, n);
	}
};
function bo(e, t, n) {
	if (!n || d(e)) return Ee(e, t);
	if (p(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function xo(e, t, n = !1) {
	let r = e.multiple, i = d(t);
	if (!r || i || p(t)) {
		for (let a = 0, o = e.options.length; a < o; a++) {
			let o = e.options[a], s = So(o);
			if (r) {
				if (i) {
					let e = typeof s;
					o.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(s)) : De(t, s) > -1;
				} else o.selected = t.has(s) || n && typeof s == "string" && t.has(ue(s));
			} else if (Ee(So(o), t)) {
				e.selectedIndex !== a && (e.selectedIndex = a);
				return;
			}
		}
		!r && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function So(e) {
	return "_value" in e ? e._value : e.value;
}
function Co(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var wo = {
	created(e, t, n) {
		Eo(e, t, n, null, "created");
	},
	mounted(e, t, n) {
		Eo(e, t, n, null, "mounted");
	},
	beforeUpdate(e, t, n, r) {
		Eo(e, t, n, r, "beforeUpdate");
	},
	updated(e, t, n, r) {
		Eo(e, t, n, r, "updated");
	}
};
function To(e, t) {
	switch (e) {
		case "SELECT": return yo;
		case "TEXTAREA": return ho;
		default: switch (t) {
			case "checkbox": return go;
			case "radio": return vo;
			default: return ho;
		}
	}
}
function Eo(e, t, n, r, i) {
	let a = To(e.tagName, n.props && n.props.type)[i];
	a && a(e, t, n, r);
}
var Do = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], Oo = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => Do.some((n) => e[`${n}Key`] && !t.includes(n))
}, ko = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = Oo[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, Ao = /* @__PURE__ */ s({ patchProp: oo }, ja), jo;
function Mo() {
	return jo ||= Ci(Ao);
}
var No = ((...e) => {
	let t = Mo().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Fo(e);
		if (!r) return;
		let i = t._component;
		h(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, Po(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function Po(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Fo(e) {
	return g(e) ? document.querySelector(e) : e;
}
var Io = {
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
};
// Modules/BuildingProjects/resources/js/shared.js
function Lo(e, t) {
	return e ? new Intl.DateTimeFormat(t, {
		timeZone: "UTC",
		dateStyle: "short"
	}).format(/* @__PURE__ */ new Date(`${e}T00:00:00Z`)) : "";
}
function Ro(e, t) {
	return e ? new Intl.DateTimeFormat(t, {
		dateStyle: "short",
		timeStyle: "short"
	}).format(new Date(e)) : "";
}
function zo(e) {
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
// Modules/BuildingProjects/resources/js/contractors/client.js
function Bo(e) {
	return (t, n = {}) => {
		let r = t.split(".").reduce((e, t) => e?.[t], e);
		return typeof r == "string" ? r.replace(/\{(\w+)\}/g, (e, t) => t in n ? String(n[t] ?? "") : e) : t;
	};
}
function Vo() {
	let e = document.cookie.split("; ").find((e) => e.startsWith("XSRF-TOKEN="));
	return e ? decodeURIComponent(e.slice(11)) : "";
}
function Ho(e) {
	async function t(n, r, i, a = {}, o = !0) {
		let s = i !== void 0 && !(i instanceof FormData), c = await fetch(r, {
			method: n,
			credentials: "same-origin",
			headers: {
				Accept: "application/json",
				"X-Requested-With": "XMLHttpRequest",
				"X-XSRF-TOKEN": Vo(),
				...s ? { "Content-Type": "application/json" } : {}
			},
			body: s ? JSON.stringify(i) : i
		});
		if (c.status === 419 && o) return await fetch(window.location.pathname, { credentials: "same-origin" }), t(n, r, i, a, !1);
		if (!c.ok) {
			let t = await c.json().catch(() => null);
			throw c.status === 401 && e(), Object.assign(/* @__PURE__ */ Error(`HTTP ${c.status}`), { response: {
				status: c.status,
				data: t
			} });
		}
		return { data: a.responseType === "blob" ? await c.blob() : c.status === 204 ? null : await c.json() };
	}
	return {
		get: (e, n) => t("GET", e, void 0, n),
		post: (e, n = {}, r) => t("POST", e, n, r)
	};
}
function Uo(e, t) {
	let n = e.startsWith(t) ? e.slice(t.length).replace(/^\/|\/$/g, "") : "", r = /^documents\/(\d{1,18})$/.exec(n);
	return r ? {
		name: "document",
		id: Number(r[1])
	} : { name: n === "password" ? "password" : "home" };
}
var Wo = {
	to_correct: "amber",
	to_answer: "amber",
	to_deposit: "amber",
	with_office: "blue",
	with_customer: "blue",
	handed_over: "green",
	you_accepted: "green",
	you_did: "green",
	finished: "green",
	you_refused: "red",
	dropped: "grey"
};
function Go(e, t, n) {
	return {
		tone: Wo[e.state] ?? "grey",
		text: e.state === "handed_over" ? e.handover.label : t(`contractors_portal.states.${e.state}`, { company: n })
	};
}
// Modules/BuildingProjects/resources/js/documents.js
function Ko(e) {
	let t = e.state === "refused" ? "refused" : e.action === "task" ? "done" : "accepted";
	return {
		key: t,
		tone: t === "refused" ? "red" : "green",
		text: `portal.${t}`
	};
}
function qo(e) {
	return String(e ?? "").replace(/[\s\u00A0\u202F]/g, "").replace(",", ".");
}
function Jo(e, t, n) {
	return e == null ? "" : new Intl.NumberFormat(n, t ? {
		style: "currency",
		currency: t
	} : { minimumFractionDigits: 2 }).format(e / 100);
}
function Yo(e) {
	let t = new FormData();
	for (let [n, r] of Object.entries(e)) r != null && r !== "" && t.append(n, r);
	return t;
}
// Modules/BuildingProjects/resources/js/Field.vue
var Xo = {
	key: 0,
	"aria-hidden": "true"
}, Zo = ["id"], Qo = {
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
		return (n, r) => (K(), q("div", { class: D({ "bpr-wide": e.wide }) }, [
			Y("label", { for: t }, [Xi(O(e.label), 1), e.required ? (K(), q("span", Xo, " *")) : Z("", !0)]),
			xr(n.$slots, "default", {
				id: t,
				describedby: e.error || e.hint ? `${t}-help` : void 0,
				invalid: e.error ? "true" : void 0
			}),
			e.error || e.hint ? (K(), q("p", {
				key: 0,
				id: `${t}-help`,
				class: D(e.error ? "bpr-error" : "bpr-quiet")
			}, O(e.error ? e.host.error(e.error) : e.hint), 11, Zo)) : Z("", !0)
		], 2));
	}
}, $o = [
	"id",
	"accept",
	"required",
	"aria-describedby",
	"aria-invalid"
], es = {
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
		return (t, n) => (K(), J(Qo, ea({
			host: e.host,
			label: e.label,
			error: e.error,
			required: e.required
		}, {
			hint: e.hint || e.host.t("file_hint"),
			wide: ""
		}), {
			default: B((r) => [Y("input", {
				id: r.id,
				type: "file",
				accept: e.accept,
				required: e.required,
				"aria-describedby": r.describedby,
				"aria-invalid": r.invalid,
				onChange: n[0] ||= (e) => t.$emit("update:modelValue", e.target.files[0] ?? null)
			}, null, 40, $o)]),
			_: 1
		}, 16, ["hint"]));
	}
}, ts = {
	key: 0,
	class: "bpr-dialog-error bpr-red",
	role: "alert"
}, ns = { class: "bpr-dialog-body" }, rs = { class: "bpr-dialog-foot" }, is = ["disabled"], as = ["disabled"], os = {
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
		let n = e, r = t, i = /* @__PURE__ */ I(null), a = `bpr-dialog-${Math.random().toString(36).slice(2)}`;
		function o() {
			n.busy || r("close");
		}
		return ur(() => i.value.showModal()), pr(() => i.value?.close()), (t, n) => (K(), q("dialog", {
			ref_key: "dialog",
			ref: i,
			class: "bpr-dialog",
			"aria-labelledby": a,
			onCancel: ko(o, ["prevent"])
		}, [Y("form", {
			novalidate: "",
			onSubmit: n[0] ||= ko((e) => t.$emit("submit"), ["prevent"])
		}, [
			Y("h2", { id: a }, O(e.title), 1),
			e.error ? (K(), q("p", ts, O(e.host.error(e.error)), 1)) : Z("", !0),
			Y("div", ns, [xr(t.$slots, "default")]),
			Y("div", rs, [Y("button", {
				type: "button",
				class: "bpr-btn",
				disabled: e.busy,
				onClick: o
			}, O(e.submitLabel ? e.host.t("cancel") : e.host.t("close")), 9, is), e.submitLabel ? (K(), q("button", {
				key: 0,
				type: "submit",
				class: "bpr-btn bpr-primary",
				disabled: e.busy || !e.ready
			}, O(e.submitLabel), 9, as)) : Z("", !0)])
		], 32)], 544));
	}
}, ss = [
	"id",
	"value",
	"required",
	"aria-describedby",
	"aria-invalid"
], cs = {
	value: "",
	disabled: ""
}, ls = ["value"], us = {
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
	setup(e, { emit: t }) {
		let n = e, r = t;
		function i(e) {
			r("update:modelValue", n.options.find((t) => String(t.id) === e.target.value)?.id ?? null);
		}
		return (t, n) => (K(), J(Qo, ve(Ji({
			host: e.host,
			label: e.label,
			error: e.error,
			required: e.required,
			wide: e.wide
		})), {
			default: B((t) => [Y("select", {
				id: t.id,
				value: e.modelValue ?? "",
				required: e.required,
				"aria-describedby": t.describedby,
				"aria-invalid": t.invalid,
				onChange: i
			}, [Y("option", cs, O(e.host.t("choose")), 1), (K(!0), q(U, null, br(e.options, (e) => (K(), q("option", {
				key: e.id,
				value: e.id
			}, O(e.label), 9, ls))), 128))], 40, ss)]),
			_: 1
		}, 16));
	}
}, ds = [
	"id",
	"aria-describedby",
	"aria-invalid"
], fs = [
	"id",
	"type",
	"inputmode",
	"required",
	"aria-describedby",
	"aria-invalid"
], ps = {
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
	setup(e, { emit: t }) {
		let n = e, r = t, i = Sa({
			get: () => n.modelValue ?? "",
			set: (e) => r("update:modelValue", e)
		});
		return (t, n) => (K(), J(Qo, ve(Ji({
			host: e.host,
			label: e.label,
			error: e.error,
			hint: e.hint,
			required: e.required,
			wide: e.wide
		})), {
			default: B((t) => [e.type === "textarea" ? Nn((K(), q("textarea", {
				key: 0,
				id: t.id,
				"onUpdate:modelValue": n[0] ||= (e) => i.value = e,
				rows: "3",
				"aria-describedby": t.describedby,
				"aria-invalid": t.invalid
			}, null, 8, ds)), [[ho, i.value]]) : Nn((K(), q("input", {
				key: 1,
				id: t.id,
				"onUpdate:modelValue": n[1] ||= (e) => i.value = e,
				type: e.type,
				inputmode: e.inputmode,
				required: e.required,
				"aria-describedby": t.describedby,
				"aria-invalid": t.invalid,
				autocomplete: "off"
			}, null, 8, fs)), [[wo, i.value]])]),
			_: 1
		}, 16));
	}
};
// Modules/BuildingProjects/resources/js/useSubmit.js
function ms() {
	let e = /* @__PURE__ */ I(!1), t = /* @__PURE__ */ I(""), n = /* @__PURE__ */ I({});
	async function r(r) {
		e.value = !0, t.value = "", n.value = {};
		try {
			return await r(), !0;
		} catch (e) {
			return {fields: n.value, general: t.value} = zo(e), !1;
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
// Modules/BuildingProjects/resources/js/contractors/Deposit.vue
var hs = { key: 0 }, gs = { class: "bpr-fields" }, _s = { class: "bpr-quiet" }, vs = {
	__name: "Deposit",
	props: {
		host: {
			type: Object,
			required: !0
		},
		url: {
			type: String,
			required: !0
		},
		company: {
			type: String,
			required: !0
		},
		max: {
			type: Number,
			required: !0
		},
		projects: {
			type: Array,
			default: () => []
		},
		types: {
			type: Array,
			default: () => []
		},
		document: {
			type: Object,
			default: null
		}
	},
	emits: ["close", "saved"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = (e) => e.length === 1 ? e[0].id : null, a = n.document?.amount ?? null, o = /* @__PURE__ */ Ht({
			project_id: i(n.projects),
			type_id: i(n.types),
			name: "",
			file: null,
			amount: a === null ? "" : (a / 100).toFixed(2).replace(".", n.host.t("decimal_mark"))
		}), { busy: s, error: c, errors: l, submit: u } = ms();
		async function d() {
			if (o.file && o.file.size > n.max * 1024 * 1024) {
				l.value = { file: "file_too_big" }, c.value = "fields";
				return;
			}
			let { pending: e } = n.document ?? {}, t = {
				file: o.file,
				amount: qo(o.amount),
				...e ? {
					step: e.step,
					after: e.version
				} : {
					project_id: o.project_id,
					type_id: o.type_id,
					name: o.name
				}
			}, i;
			await u(async () => {
				i = (await n.host.client.post(n.url, Yo(t))).data.document;
			}) && (n.host.notify("success", n.host.t("contractors_portal.sent", { company: n.company })), r("saved", i));
		}
		return (t, n) => (K(), J(os, {
			host: e.host,
			title: e.host.t(e.document ? "add_new_version" : "add_document"),
			"submit-label": e.host.t("contractors_portal.send"),
			busy: L(s),
			error: L(c),
			onClose: n[5] ||= (e) => t.$emit("close", !!L(c)),
			onSubmit: d
		}, {
			default: B(() => [
				e.document ? (K(), q("p", hs, [Y("strong", null, O(e.document.name), 1), Xi(", " + O(e.host.t("version_number", { number: e.document.pending.version + 1 }).toLowerCase()), 1)])) : Z("", !0),
				Y("div", gs, [
					e.document ? Z("", !0) : (K(), q(U, { key: 0 }, [X(us, {
						modelValue: o.project_id,
						"onUpdate:modelValue": n[0] ||= (e) => o.project_id = e,
						host: e.host,
						label: e.host.t("project"),
						options: e.projects.map((e) => ({
							id: e.id,
							label: `${e.name}, ${e.lots.join(", ")}`
						})),
						error: L(l).project_id,
						required: "",
						wide: ""
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"options",
						"error"
					]), X(us, {
						modelValue: o.type_id,
						"onUpdate:modelValue": n[1] ||= (e) => o.type_id = e,
						host: e.host,
						label: e.host.t("type"),
						options: e.types,
						error: L(l).type_id,
						required: ""
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"options",
						"error"
					])], 64)),
					X(ps, {
						modelValue: o.amount,
						"onUpdate:modelValue": n[2] ||= (e) => o.amount = e,
						host: e.host,
						label: e.host.t("amount"),
						hint: e.host.t(e.document ? "amount_hint" : "optional"),
						error: L(l).amount,
						inputmode: "decimal"
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"hint",
						"error"
					]),
					e.document ? Z("", !0) : (K(), J(ps, {
						key: 1,
						modelValue: o.name,
						"onUpdate:modelValue": n[3] ||= (e) => o.name = e,
						host: e.host,
						label: e.host.t("document_name"),
						hint: e.host.t("document_name_hint"),
						error: L(l).name,
						required: "",
						wide: ""
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"hint",
						"error"
					])),
					X(es, {
						modelValue: o.file,
						"onUpdate:modelValue": n[4] ||= (e) => o.file = e,
						host: e.host,
						label: e.host.t("file"),
						error: L(l).file,
						accept: ".pdf,.jpg,.jpeg,.png",
						hint: e.host.t("contractors_portal.file_hint", { max: e.max }),
						required: ""
					}, null, 8, [
						"modelValue",
						"host",
						"label",
						"error",
						"hint"
					])
				]),
				Y("p", _s, O(e.host.t(L(s) ? "contractors_portal.sending" : "contractors_portal.final", { company: e.company })), 1)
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
}, ys = { class: "bpr-head" }, bs = { class: "bpr-quiet" }, xs = {
	key: 0,
	class: "bpr-card bpr-empty"
}, Ss = ["href", "onClick"], Cs = { class: "bpr-card" }, ws = { class: "bpr-card-head" }, Ts = {
	key: 0,
	class: "bpr-empty"
}, Es = { key: 1 }, Ds = ["href", "onClick"], Os = ["data-label"], ks = ["data-label"], As = ["data-label"], js = { class: "bpr-card" }, Ms = { class: "bpr-card-head" }, Ns = {
	key: 0,
	class: "bpr-empty"
}, Ps = { key: 1 }, Fs = ["data-label"], Is = ["data-label"], Ls = {
	__name: "Home",
	props: {
		host: {
			type: Object,
			required: !0
		},
		api: {
			type: String,
			required: !0
		},
		base: {
			type: String,
			required: !0
		},
		company: {
			type: String,
			required: !0
		},
		home: {
			type: Object,
			required: !0
		}
	},
	emits: ["added"],
	setup(e) {
		let t = e, n = /* @__PURE__ */ I(!1), r = Sa(() => t.home.documents.filter((e) => e.pending)), i = Sa(() => t.home.documents.filter((e) => !e.pending)), a = (e) => Go(e, t.host.t, t.company), o = (e) => Jo(e.amount, e.currency, t.host.t("locale")), s = (e) => [e.project, ...e.lots].join(", ");
		return (t, c) => (K(), q(U, null, [
			Y("div", ys, [Y("div", null, [Y("h1", null, O(e.host.t("documents")), 1), Y("p", bs, O(e.host.t("contractors_portal.help")), 1)]), e.home.projects.length && e.home.types.length ? (K(), q("button", {
				key: 0,
				type: "button",
				class: "bpr-btn bpr-primary",
				onClick: c[0] ||= (e) => n.value = !0
			}, O(e.host.t("add_document")), 1)) : Z("", !0)]),
			Y("section", null, [
				Y("h2", null, O(r.value.length ? e.host.t("contractors_portal.todo", { count: r.value.length }) : e.host.t("contractors_portal.nothing_todo")), 1),
				r.value.length ? Z("", !0) : (K(), q("p", xs, O(e.host.t("contractors_portal.nothing_help", { company: e.company })), 1)),
				(K(!0), q(U, null, br(r.value, (t) => (K(), q("article", {
					key: t.id,
					class: "bpr-card bpr-pad bpr-awaited"
				}, [Y("div", null, [
					Y("h3", null, O(t.name), 1),
					Y("span", { class: D(["bpr-pill bpr-wrap", `bpr-${a(t).tone}`]) }, O(a(t).text), 3),
					Y("p", null, O([
						s(t),
						o(t),
						t.pending.due_on && e.host.t("due_on", { date: L(Lo)(t.pending.due_on, e.host.t("locale")) })
					].filter(Boolean).join(" · ")), 1)
				]), Y("a", {
					class: "bpr-btn bpr-primary",
					href: `${e.base}/documents/${t.id}`,
					onClick: ko((n) => e.host.go(`documents/${t.id}`), ["prevent"])
				}, O(e.host.t(t.pending.action === "deposit" ? "contractors_portal.see_request" : "portal.read_and_answer")), 9, Ss)]))), 128))
			]),
			Y("section", Cs, [Y("div", ws, [Y("h2", null, O(e.host.t("contractors_portal.your_documents")), 1)]), i.value.length ? (K(), q("table", Es, [Y("thead", null, [Y("tr", null, [
				Y("th", null, O(e.host.t("document")), 1),
				Y("th", null, O(e.host.t("project")), 1),
				Y("th", null, O(e.host.t("amount")), 1),
				Y("th", null, O(e.host.t("contractors_portal.state")), 1)
			])]), Y("tbody", null, [(K(!0), q(U, null, br(i.value, (t) => (K(), q("tr", { key: t.id }, [
				Y("td", null, [Y("a", {
					href: `${e.base}/documents/${t.id}`,
					onClick: ko((n) => e.host.go(`documents/${t.id}`), ["prevent"])
				}, O(t.name), 9, Ds), Y("small", null, O([t.type, t.version && e.host.t("version_number", { number: t.version }).toLowerCase()].filter(Boolean).join(", ")), 1)]),
				Y("td", { "data-label": e.host.t("project") }, [Xi(O(t.project), 1), Y("small", null, O(t.lots.join(", ")), 1)], 8, Os),
				Y("td", { "data-label": t.amount === null ? void 0 : e.host.t("amount") }, O(o(t)), 9, ks),
				Y("td", { "data-label": e.host.t("contractors_portal.state") }, [Y("span", { class: D(["bpr-pill bpr-wrap", `bpr-${a(t).tone}`]) }, O(a(t).text), 3)], 8, As)
			]))), 128))])])) : (K(), q("p", Ts, O(e.host.t("no_document.project")), 1))]),
			Y("section", js, [Y("div", Ms, [Y("h2", null, O(e.host.t("contractors_portal.your_projects")), 1)]), e.home.projects.length ? (K(), q("table", Ps, [Y("thead", null, [Y("tr", null, [
				Y("th", null, O(e.host.t("project")), 1),
				Y("th", null, O(e.host.t("address")), 1),
				Y("th", null, O(e.host.t("contractors_portal.your_lot")), 1)
			])]), Y("tbody", null, [(K(!0), q(U, null, br(e.home.projects, (t) => (K(), q("tr", { key: t.id }, [
				Y("td", null, O(t.name), 1),
				Y("td", { "data-label": t.address ? e.host.t("address") : void 0 }, O(t.address), 9, Fs),
				Y("td", { "data-label": e.host.t("contractors_portal.your_lot") }, O(t.lots.join(", ")), 9, Is)
			]))), 128))])])) : (K(), q("p", Ns, O(e.host.t("contractors_portal.no_project", { company: e.company })), 1))]),
			n.value ? (K(), J(vs, {
				key: 0,
				host: e.host,
				url: `${e.api}/documents`,
				projects: e.home.projects,
				types: e.home.types,
				max: e.home.max_file_mb,
				company: e.company,
				onClose: c[1] ||= (e) => n.value = !1,
				onSaved: c[2] ||= (e) => {
					n.value = !1, t.$emit("added", e);
				}
			}, null, 8, [
				"host",
				"url",
				"projects",
				"types",
				"max",
				"company"
			])) : Z("", !0)
		], 64));
	}
}, Rs = { class: "bpr-preview" }, zs = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, Bs = {
	key: 1,
	class: "bpr-quiet"
}, Vs = ["src", "title"], Hs = ["src", "alt"], Us = {
	key: 3,
	class: "bpr-quiet"
}, Ws = { class: "bpr-pills" }, Gs = ["href"], Ks = ["disabled"], qs = {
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
	setup(e) {
		let t = e, n = /* @__PURE__ */ I(""), r = /* @__PURE__ */ I(""), i = /* @__PURE__ */ I(!1);
		async function a() {
			i.value = !0, r.value = "";
			let { number: e } = t.version;
			try {
				let { data: r } = await t.host.client.get(`${t.base}/versions/${e}/file`, { responseType: "blob" });
				e === t.version.number && (n.value = URL.createObjectURL(r));
			} catch (e) {
				r.value = zo(e).general;
			} finally {
				i.value = !1;
			}
		}
		async function o() {
			n.value || await a(), n.value && Object.assign(document.createElement("a"), {
				href: n.value,
				download: t.version.file_name
			}).click();
		}
		function s() {
			n.value && URL.revokeObjectURL(n.value), n.value = "";
		}
		return zn(() => t.version.number, () => {
			s(), t.version.shown && a();
		}, { immediate: !0 }), pr(s), (t, a) => (K(), q("div", Rs, [r.value ? (K(), q("p", zs, O(e.host.error(r.value)), 1)) : e.version.shown && !n.value ? (K(), q("p", Bs, O(e.host.t("loading")), 1)) : e.version.shown ? (K(), q(U, { key: 2 }, [e.version.shown === "pdf" ? (K(), q("iframe", {
			key: 0,
			src: `${n.value}#toolbar=0&view=FitH`,
			title: e.version.file_name
		}, null, 8, Vs)) : (K(), q("img", {
			key: 1,
			src: n.value,
			alt: e.version.file_name
		}, null, 8, Hs))], 64)) : (K(), q("p", Us, O(e.host.t("no_preview")), 1)), Y("div", Ws, [n.value && e.version.shown ? (K(), q("a", {
			key: 0,
			class: "bpr-btn",
			href: n.value,
			target: "_blank",
			rel: "noopener"
		}, O(e.host.t("open")), 9, Gs)) : Z("", !0), Y("button", {
			type: "button",
			class: "bpr-btn",
			disabled: i.value,
			onClick: o
		}, O(e.host.t("download")), 9, Ks)])]));
	}
}, Js = { class: "bpr-fields" }, Ys = {
	key: 0,
	class: "bpr-wide"
}, Xs = { class: "bpr-check" }, Zs = ["aria-invalid", "aria-describedby"], Qs = {
	key: 0,
	id: "bpr-unread",
	class: "bpr-error",
	role: "alert"
}, $s = { class: "bpr-quiet" }, ec = {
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
		let n = e, r = t, i = n.document.pending.action === "task", a = /* @__PURE__ */ I(!1), o = /* @__PURE__ */ I(!1), s = /* @__PURE__ */ I(""), { busy: c, error: l, errors: u, submit: d } = ms();
		async function f() {
			if (o.value = !n.refusing && !i && !a.value, o.value) return;
			let { step: e, version: t } = n.document.pending, c;
			await d(async () => {
				({data: c} = await n.host.client.post(`${n.url}/${n.refusing ? "refuse" : "accept"}`, {
					step: e,
					version: t,
					comment: s.value
				}));
			}) && r("saved", c);
		}
		return (t, n) => (K(), J(os, {
			host: e.host,
			title: e.host.t(e.refusing ? "portal.refuse_title" : i ? "portal.confirm_title" : "portal.accept_title"),
			"submit-label": e.host.t(e.refusing ? "refuse" : i ? "done" : "accept"),
			busy: L(c),
			error: L(l),
			onClose: n[2] ||= (e) => t.$emit("close", !!L(l)),
			onSubmit: f
		}, {
			default: B(() => [
				Y("p", null, [Y("strong", null, O(e.document.name), 1), Xi(", " + O([e.host.t("version_number", { number: e.document.pending.version }).toLowerCase(), L(Jo)(e.document.amount, e.document.currency, e.host.t("locale"))].filter(Boolean).join(", ")), 1)]),
				Y("div", Js, [!e.refusing && !i ? (K(), q("div", Ys, [Y("label", Xs, [Nn(Y("input", {
					"onUpdate:modelValue": n[0] ||= (e) => a.value = e,
					type: "checkbox",
					"aria-invalid": o.value ? "true" : void 0,
					"aria-describedby": o.value ? "bpr-unread" : void 0
				}, null, 8, Zs), [[go, a.value]]), Xi(O(e.host.t("portal.i_accept")), 1)]), o.value ? (K(), q("p", Qs, O(e.host.t("portal.tick_first")), 1)) : Z("", !0)])) : Z("", !0), X(ps, {
					modelValue: s.value,
					"onUpdate:modelValue": n[1] ||= (e) => s.value = e,
					host: e.host,
					type: "textarea",
					label: e.host.t(e.refusing ? "portal.what_to_change" : "comment"),
					hint: e.refusing ? "" : e.host.t("optional"),
					error: L(u).comment,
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
				Y("p", $s, O(e.host.t("portal.what_is_kept", { company: e.office })), 1)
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
}, tc = ["href"], nc = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, rc = {
	key: 1,
	class: "bpr-quiet"
}, ic = { class: "bpr-head" }, ac = {
	key: 0,
	class: "bpr-notice bpr-blue"
}, oc = {
	key: 0,
	class: "bpr-comment"
}, sc = { class: "bpr-pills" }, cc = { class: "bpr-pills" }, lc = {
	key: 1,
	class: "bpr-notice bpr-green"
}, uc = {
	key: 0,
	class: "bpr-comment"
}, dc = {
	key: 2,
	class: "bpr-notice bpr-grey"
}, fc = {
	key: 0,
	class: "bpr-comment"
}, pc = {
	key: 3,
	class: "bpr-notice bpr-blue"
}, mc = { key: 0 }, hc = {
	key: 1,
	class: "bpr-comment"
}, gc = { class: "bpr-two" }, _c = {
	key: 0,
	class: "bpr-card bpr-pad"
}, vc = {
	key: 0,
	class: "bpr-pills"
}, yc = ["aria-pressed", "onClick"], bc = { class: "bpr-card bpr-pad" }, xc = {
	__name: "Paper",
	props: {
		host: {
			type: Object,
			required: !0
		},
		api: {
			type: String,
			required: !0
		},
		base: {
			type: String,
			required: !0
		},
		company: {
			type: String,
			required: !0
		},
		id: {
			type: Number,
			required: !0
		},
		max: {
			type: Number,
			required: !0
		}
	},
	emits: ["changed"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = `${n.api}/documents/${n.id}`, a = /* @__PURE__ */ I(null), o = /* @__PURE__ */ I(""), s = /* @__PURE__ */ I(""), c = /* @__PURE__ */ I(null), l = Sa(() => a.value.versions.find((e) => e.number === c.value) ?? a.value.versions[0]), u = Sa(() => a.value.pending?.action === "task"), d = Sa(() => Go(a.value, n.host.t, n.company)), f = (e) => Ro(e, n.host.t("locale"));
		async function p() {
			try {
				a.value = (await n.host.client.get(i)).data.document;
			} catch (e) {
				o.value = zo(e).general;
			}
		}
		function m(e) {
			s.value = "", e && p();
		}
		function h(e) {
			a.value = e, c.value = null, s.value = "", r("changed");
		}
		function g({ document: e }) {
			h(e), n.host.notify("success", n.host.t("portal.thanks", { company: n.company }));
		}
		return ur(p), (t, n) => (K(), q(U, null, [Y("a", {
			class: "bpr-back",
			href: e.base,
			onClick: n[0] ||= ko((t) => e.host.go(""), ["prevent"])
		}, "← " + O(e.host.t("documents")), 9, tc), o.value ? (K(), q("p", nc, O(e.host.error(o.value)), 1)) : a.value ? (K(), q(U, { key: 2 }, [
			Y("div", ic, [Y("div", null, [Y("h1", null, O(a.value.name), 1), Y("span", { class: D(["bpr-pill bpr-wrap", `bpr-${d.value.tone}`]) }, O(d.value.text), 3)])]),
			a.value.pending ? (K(), q("section", ac, [a.value.pending.action === "deposit" ? (K(), q(U, { key: 0 }, [
				Y("h2", null, O(e.host.t(a.value.pending.request ? "contractors_portal.correct_title" : "contractors_portal.deposit_title")), 1),
				a.value.pending.request ? (K(), q("p", oc, O(a.value.pending.request), 1)) : Z("", !0),
				Y("div", sc, [Y("button", {
					type: "button",
					class: "bpr-btn bpr-primary",
					onClick: n[1] ||= (e) => s.value = "version"
				}, O(e.host.t("add_new_version")), 1)])
			], 64)) : (K(), q(U, { key: 1 }, [
				Y("h2", null, O(e.host.t("portal.your_answer_awaited")), 1),
				Y("p", null, O(e.host.t(u.value ? "portal.how_to_confirm" : "portal.how_to_answer", { company: e.company })), 1),
				Y("div", cc, [Y("button", {
					type: "button",
					class: "bpr-btn bpr-primary",
					onClick: n[2] ||= (e) => s.value = "accept"
				}, O(e.host.t(u.value ? "done" : "accept")), 1), u.value ? Z("", !0) : (K(), q("button", {
					key: 0,
					type: "button",
					class: "bpr-btn",
					onClick: n[3] ||= (e) => s.value = "refuse"
				}, O(e.host.t("refuse")), 1))])
			], 64))])) : a.value.state === "handed_over" ? (K(), q("div", lc, [Y("p", null, [Y("strong", null, O(e.host.t("contractors_portal.handed_over", {
				label: a.value.handover.label,
				version: a.value.handover.version,
				date: f(a.value.handover.at)
			})), 1)]), a.value.handover.comment ? (K(), q("p", uc, O(a.value.handover.comment), 1)) : Z("", !0)])) : a.value.state === "dropped" ? (K(), q("div", dc, [Y("p", null, [Y("strong", null, O(e.host.t("contractors_portal.dropped")), 1)]), a.value.closing_note ? (K(), q("p", fc, O(a.value.closing_note), 1)) : Z("", !0)])) : d.value.tone === "blue" ? (K(), q("p", pc, O(e.host.t("contractors_portal.nothing_here", { company: e.company })), 1)) : Z("", !0),
			(K(!0), q(U, null, br(a.value.answers, (t) => (K(), q("div", {
				key: t.id,
				class: D(["bpr-notice", `bpr-${L(Ko)(t).tone}`])
			}, [
				Y("p", null, [Y("strong", null, O(e.host.t(`portal.you_${L(Ko)(t).key}`, {
					version: t.version,
					date: f(t.at)
				})), 1)]),
				t.own ? Z("", !0) : (K(), q("p", mc, O(e.host.t("portal.recorded_by_office", { company: e.company })), 1)),
				t.comment ? (K(), q("p", hc, O(t.comment), 1)) : Z("", !0)
			], 2))), 128)),
			Y("div", gc, [l.value ? (K(), q("section", _c, [
				Y("h2", null, O(e.host.t("version_number", { number: l.value.number })), 1),
				X(qs, {
					host: e.host,
					base: i,
					version: l.value
				}, null, 8, ["host", "version"]),
				a.value.versions.length > 1 ? (K(), q("p", vc, [(K(!0), q(U, null, br(a.value.versions, (t) => (K(), q("button", {
					key: t.number,
					type: "button",
					class: "bpr-link",
					"aria-pressed": t.number === l.value.number,
					onClick: (e) => c.value = t.number
				}, O(e.host.t("version_number", { number: t.number })), 9, yc))), 128))])) : Z("", !0)
			])) : Z("", !0), Y("section", bc, [Y("h2", null, O(e.host.t("portal.about")), 1), Y("dl", null, [
				Y("dt", null, O(e.host.t("project")), 1),
				Y("dd", null, O(a.value.project), 1),
				a.value.lots.length ? (K(), q(U, { key: 0 }, [Y("dt", null, O(e.host.t("contractors_portal.your_lot")), 1), Y("dd", null, O(a.value.lots.join(", ")), 1)], 64)) : Z("", !0),
				Y("dt", null, O(e.host.t("type")), 1),
				Y("dd", null, O(a.value.type), 1),
				l.value && l.value.amount !== null ? (K(), q(U, { key: 1 }, [Y("dt", null, O(e.host.t("amount")), 1), Y("dd", null, O(L(Jo)(l.value.amount, a.value.currency, e.host.t("locale"))), 1)], 64)) : Z("", !0),
				l.value ? (K(), q(U, { key: 2 }, [
					Y("dt", null, O(e.host.t("file")), 1),
					Y("dd", null, O(l.value.file_name), 1),
					Y("dt", null, O(e.host.t("contractors_portal.added_on")), 1),
					Y("dd", null, O(f(l.value.at)), 1)
				], 64)) : Z("", !0)
			])])]),
			s.value === "version" ? (K(), J(vs, {
				key: 4,
				host: e.host,
				url: `${i}/versions`,
				document: a.value,
				company: e.company,
				max: e.max,
				onClose: m,
				onSaved: h
			}, null, 8, [
				"host",
				"url",
				"document",
				"company",
				"max"
			])) : Z("", !0),
			s.value === "accept" || s.value === "refuse" ? (K(), J(ec, {
				key: 5,
				host: e.host,
				document: a.value,
				office: e.company,
				url: i,
				refusing: s.value === "refuse",
				onClose: m,
				onSaved: g
			}, null, 8, [
				"host",
				"document",
				"office",
				"refusing"
			])) : Z("", !0)
		], 64)) : (K(), q("p", rc, O(e.host.t("loading")), 1))], 64));
	}
}, Sc = { class: "bpr bpr-door" }, Cc = { class: "bpr-card bpr-pad" }, wc = { class: "bpr-brand" }, Tc = ["src", "alt"], Ec = { key: 1 }, Dc = {
	__name: "Door",
	props: {
		company: {
			type: String,
			required: !0
		},
		logo: {
			type: String,
			default: ""
		},
		title: {
			type: String,
			required: !0
		}
	},
	setup(e) {
		return (t, n) => (K(), q("main", Sc, [Y("section", Cc, [
			Y("p", wc, [e.logo ? (K(), q("img", {
				key: 0,
				src: e.logo,
				alt: e.company
			}, null, 8, Tc)) : (K(), q("strong", Ec, O(e.company), 1))]),
			Y("h1", null, O(e.title), 1),
			xr(t.$slots, "default")
		])]));
	}
}, Oc = {
	class: "bpr-notice bpr-red",
	role: "alert"
}, kc = {
	key: 1,
	class: "bpr-quiet"
}, Ac = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, jc = ["value"], Mc = [
	"id",
	"aria-describedby",
	"aria-invalid"
], Nc = [
	"id",
	"aria-describedby",
	"aria-invalid"
], Pc = ["disabled"], Fc = {
	__name: "Password",
	props: {
		host: {
			type: Object,
			required: !0
		},
		api: {
			type: String,
			required: !0
		},
		company: {
			type: String,
			required: !0
		},
		logo: {
			type: String,
			default: ""
		}
	},
	emits: ["done", "back"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = window.location.hash.slice(1), a = /* @__PURE__ */ I(null), o = /* @__PURE__ */ I(""), s = /* @__PURE__ */ I(""), c = /* @__PURE__ */ I(""), l = /* @__PURE__ */ I(""), u = /* @__PURE__ */ I(!1), { busy: d, error: f, errors: p, submit: m } = ms();
		ur(async () => {
			try {
				a.value = (await n.host.client.post(`${n.api}/link`, { token: i })).data;
			} catch (e) {
				o.value = zo(e).general;
			}
		});
		async function h() {
			l.value = s.value ? "" : "required", u.value = !l.value && s.value !== c.value, l.value || u.value || (await m(() => n.host.client.post(`${n.api}/password`, {
				token: i,
				password: s.value
			})) ? r("done") : f.value === "dead_link" && (o.value = f.value));
		}
		return (t, n) => (K(), J(Dc, {
			company: e.company,
			logo: e.logo,
			title: e.host.t("contractors_portal.your_access")
		}, {
			default: B(() => [o.value ? (K(), q(U, { key: 0 }, [Y("p", Oc, O(e.host.error(o.value)), 1), Y("button", {
				type: "button",
				class: "bpr-btn",
				onClick: n[0] ||= (e) => t.$emit("back")
			}, O(e.host.t("contractors_portal.go_to_sign_in")), 1)], 64)) : a.value ? (K(), q("form", {
				key: 2,
				novalidate: "",
				onSubmit: ko(h, ["prevent"])
			}, [
				Y("p", null, O(e.host.t("contractors_portal.choose", a.value)), 1),
				L(f) && L(f) !== "fields" ? (K(), q("p", Ac, O(e.host.error(L(f))), 1)) : Z("", !0),
				Y("input", {
					class: "bpr-hidden",
					type: "email",
					name: "email",
					autocomplete: "username",
					value: a.value.email,
					readonly: "",
					tabindex: "-1",
					"aria-hidden": "true"
				}, null, 8, jc),
				X(Qo, {
					host: e.host,
					label: e.host.t("contractors_portal.password"),
					hint: e.host.t("contractors_portal.password_hint"),
					error: l.value || L(p).password
				}, {
					default: B((e) => [Nn(Y("input", {
						id: e.id,
						"onUpdate:modelValue": n[1] ||= (e) => s.value = e,
						type: "password",
						name: "password",
						autocomplete: "new-password",
						"aria-describedby": e.describedby,
						"aria-invalid": e.invalid
					}, null, 8, Mc), [[ho, s.value]])]),
					_: 1
				}, 8, [
					"host",
					"label",
					"hint",
					"error"
				]),
				X(Qo, {
					host: e.host,
					label: e.host.t("contractors_portal.once_more"),
					error: u.value ? "password_different" : ""
				}, {
					default: B((e) => [Nn(Y("input", {
						id: e.id,
						"onUpdate:modelValue": n[2] ||= (e) => c.value = e,
						type: "password",
						name: "password-again",
						autocomplete: "new-password",
						"aria-describedby": e.describedby,
						"aria-invalid": e.invalid
					}, null, 8, Nc), [[ho, c.value]])]),
					_: 1
				}, 8, [
					"host",
					"label",
					"error"
				]),
				Y("button", {
					type: "submit",
					class: "bpr-btn bpr-primary",
					disabled: L(d)
				}, O(e.host.t("contractors_portal.save_and_enter")), 9, Pc)
			], 32)) : (K(), q("p", kc, O(e.host.t("loading")), 1))]),
			_: 1
		}, 8, [
			"company",
			"logo",
			"title"
		]));
	}
}, Ic = { key: 0 }, Lc = {
	key: 1,
	class: "bpr-notice bpr-red",
	role: "alert"
}, Rc = ["id"], zc = ["id"], Bc = ["disabled"], Vc = {
	key: 3,
	class: "bpr-quiet"
}, Hc = {
	__name: "SignIn",
	props: {
		host: {
			type: Object,
			required: !0
		},
		api: {
			type: String,
			required: !0
		},
		company: {
			type: String,
			required: !0
		},
		logo: {
			type: String,
			default: ""
		}
	},
	emits: ["done"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /* @__PURE__ */ I(""), a = /* @__PURE__ */ I(""), o = /* @__PURE__ */ I(!1), s = /* @__PURE__ */ I(!1), { busy: c, error: l, submit: u } = ms();
		function d(e) {
			o.value = e, s.value = !1, l.value = "";
		}
		async function f() {
			let e = o.value;
			await u(() => n.host.client.post(`${n.api}/${e ? "forgot" : "sign-in"}`, e ? { email: i.value } : {
				email: i.value,
				password: a.value
			})) ? e ? s.value = !0 : r("done") : a.value = "";
		}
		return (t, n) => (K(), J(Dc, {
			company: e.company,
			logo: e.logo,
			title: e.host.t(`contractors_portal.${o.value ? "forgot_title" : "title"}`)
		}, {
			default: B(() => [s.value ? (K(), q(U, { key: 0 }, [Y("p", null, O(e.host.t("contractors_portal.link_sent", { email: i.value })), 1), Y("button", {
				type: "button",
				class: "bpr-link",
				onClick: n[0] ||= (e) => d(!1)
			}, O(e.host.t("contractors_portal.back_to_sign_in")), 1)], 64)) : (K(), q("form", {
				key: 1,
				novalidate: "",
				onSubmit: ko(f, ["prevent"])
			}, [
				o.value ? (K(), q("p", Ic, O(e.host.t("contractors_portal.forgot_help")), 1)) : Z("", !0),
				L(l) ? (K(), q("p", Lc, O(e.host.error(L(l))), 1)) : Z("", !0),
				X(Qo, {
					host: e.host,
					label: e.host.t("email")
				}, {
					default: B((e) => [Nn(Y("input", {
						id: e.id,
						"onUpdate:modelValue": n[1] ||= (e) => i.value = e,
						type: "email",
						name: "email",
						autocomplete: "username",
						required: ""
					}, null, 8, Rc), [[ho, i.value]])]),
					_: 1
				}, 8, ["host", "label"]),
				o.value ? Z("", !0) : (K(), J(Qo, {
					key: 2,
					host: e.host,
					label: e.host.t("contractors_portal.password")
				}, {
					default: B((e) => [Nn(Y("input", {
						id: e.id,
						"onUpdate:modelValue": n[2] ||= (e) => a.value = e,
						type: "password",
						name: "password",
						autocomplete: "current-password",
						required: ""
					}, null, 8, zc), [[ho, a.value]])]),
					_: 1
				}, 8, ["host", "label"])),
				Y("button", {
					type: "submit",
					class: "bpr-btn bpr-primary",
					disabled: L(c) || !i.value.trim() || !o.value && !a.value
				}, O(e.host.t(`contractors_portal.${o.value ? "send_link" : "sign_in"}`)), 9, Bc),
				Y("button", {
					type: "button",
					class: "bpr-link",
					onClick: n[3] ||= (e) => d(!o.value)
				}, O(e.host.t(`contractors_portal.${o.value ? "back_to_sign_in" : "forgot"}`)), 1),
				o.value ? Z("", !0) : (K(), q("p", Vc, O(e.host.t("contractors_portal.no_access", { company: e.company })), 1))
			], 32))]),
			_: 1
		}, 8, [
			"company",
			"logo",
			"title"
		]));
	}
}, Uc = { class: "bpr-top" }, Wc = ["src", "alt"], Gc = { key: 1 }, Kc = ["aria-label"], qc = ["aria-current"], Jc = {
	key: 0,
	class: "bpr-me"
}, Yc = {
	key: 0,
	class: "bpr-notice bpr-red",
	role: "alert"
}, Xc = {
	key: 1,
	class: "bpr-quiet"
}, Zc = {
	key: 3,
	class: "bpr-toast",
	role: "status"
}, Qc = {
	__name: "App",
	props: {
		slug: {
			type: String,
			required: !0
		},
		company: {
			type: String,
			required: !0
		},
		logo: {
			type: String,
			default: ""
		},
		makeHost: {
			type: Function,
			required: !0
		}
	},
	setup(e) {
		let t = e, n = `/${t.slug}/customer/contractors`, r = `/api/v1/${t.slug}/customer/building-projects/contractor`, i = /* @__PURE__ */ I(Uo(window.location.pathname, n)), a = /* @__PURE__ */ I(null), o = /* @__PURE__ */ I(null), s = /* @__PURE__ */ I(""), c = /* @__PURE__ */ I(""), l = /* @__PURE__ */ I(null), u, d = t.makeHost({
			signedOut: f,
			notify: p,
			go: m
		});
		function f() {
			a.value = !1, o.value = null;
		}
		function p(e, t) {
			c.value = t, clearTimeout(u), u = setTimeout(() => {
				c.value = "";
			}, 5e3);
		}
		async function m(e) {
			window.history.pushState(null, "", e ? `${n}/${e}` : n), await h();
		}
		async function h() {
			i.value = Uo(window.location.pathname, n), window.scrollTo(0, 0), await bn(), l.value?.focus({ preventScroll: !0 });
		}
		async function g() {
			s.value = "";
			try {
				o.value = (await d.client.get(`${r}/home`)).data, a.value = !0;
			} catch (e) {
				a.value !== !1 && (s.value = zo(e).general);
			}
		}
		async function _() {
			a.value = null, i.value.name === "password" && await m(""), await g();
		}
		async function v() {
			try {
				await d.client.post(`${r}/sign-out`), f(), window.history.replaceState(null, "", n), i.value = { name: "home" };
			} catch (e) {
				p("error", d.error(zo(e).general));
			}
		}
		return ur(() => {
			window.addEventListener("popstate", h), i.value.name !== "password" && g();
		}), pr(() => window.removeEventListener("popstate", h)), (t, u) => (K(), q(U, null, [i.value.name === "password" ? (K(), J(Fc, {
			key: 0,
			host: L(d),
			api: r,
			company: e.company,
			logo: e.logo,
			onDone: _,
			onBack: u[0] ||= (e) => m("")
		}, null, 8, [
			"host",
			"company",
			"logo"
		])) : a.value === !1 ? (K(), J(Hc, {
			key: 1,
			host: L(d),
			api: r,
			company: e.company,
			logo: e.logo,
			onDone: _
		}, null, 8, [
			"host",
			"company",
			"logo"
		])) : (K(), q(U, { key: 2 }, [Y("header", Uc, [
			Y("a", {
				href: n,
				class: "bpr-brand",
				onClick: u[1] ||= ko((e) => m(""), ["prevent"])
			}, [e.logo ? (K(), q("img", {
				key: 0,
				src: e.logo,
				alt: e.company
			}, null, 8, Wc)) : (K(), q("strong", Gc, O(e.company), 1))]),
			Y("nav", { "aria-label": L(d).t("contractors_portal.menu") }, [Y("a", {
				href: n,
				"aria-current": i.value.name === "home" ? "page" : void 0,
				onClick: u[2] ||= ko((e) => m(""), ["prevent"])
			}, O(L(d).t("documents")), 9, qc)], 8, Kc),
			o.value ? (K(), q("div", Jc, [Y("span", null, O(o.value.user.contractor), 1), Y("small", null, [Xi(O(o.value.user.name) + " · ", 1), Y("button", {
				type: "button",
				class: "bpr-link",
				onClick: v
			}, O(L(d).t("contractors_portal.sign_out")), 1)])])) : Z("", !0)
		]), Y("main", {
			ref_key: "main",
			ref: l,
			class: "bpr bpr-main",
			tabindex: "-1"
		}, [s.value ? (K(), q("p", Yc, O(L(d).error(s.value)), 1)) : o.value ? i.value.name === "document" ? (K(), J(xc, {
			id: i.value.id,
			key: i.value.id,
			host: L(d),
			api: r,
			company: e.company,
			base: n,
			max: o.value.max_file_mb,
			onChanged: g
		}, null, 8, [
			"id",
			"host",
			"company",
			"max"
		])) : (K(), J(Ls, {
			key: 3,
			host: L(d),
			api: r,
			company: e.company,
			base: n,
			home: o.value,
			onAdded: u[3] ||= (e) => {
				g(), m(`documents/${e.id}`);
			}
		}, null, 8, [
			"host",
			"company",
			"home"
		])) : (K(), q("p", Xc, O(L(d).t("loading")), 1))], 512)], 64)), c.value ? (K(), q("p", Zc, O(c.value), 1)) : Z("", !0)], 64));
	}
}, $c = document.getElementById("contractors"), { slug: el, company: tl, logo: nl } = $c.dataset, rl = Io[document.documentElement.lang]?.building_projects ?? Io.en.building_projects, il = Bo(rl);
No(Qc, {
	slug: el,
	company: tl,
	logo: nl,
	makeHost: (e) => ({
		client: Ho(e.signedOut),
		t: il,
		error: (e) => il(`errors.${e in rl.errors ? e : "invalid"}`),
		notify: e.notify,
		go: e.go
	})
}).mount($c);
