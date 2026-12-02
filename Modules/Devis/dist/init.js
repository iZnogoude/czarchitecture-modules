// Modules/Devis/resources/js/devis.js
var e = ["SENT", "VIEWED"];
function t(e) {
	let t = /^\/([^/]+)\/customer\/estimates\/(\d+)\/view\/?$/.exec(String(e ?? ""));
	return t ? {
		societe: decodeURIComponent(t[1]),
		id: Number(t[2])
	} : null;
}
function n(t) {
	return e.includes(t);
}
function r(e, t) {
	return `/api/v1/${encodeURIComponent(e)}/customer/estimates/${t}`;
}
function i(e, t) {
	return `/api/v1/${encodeURIComponent(e)}/customer/estimate/${t}/status`;
}
function a(e, t) {
	let n = t.map((e) => String(e).trim().toLowerCase()).filter(Boolean);
	return e.some((e) => n.includes(String(e).trim().toLowerCase()));
}
// Modules/Devis/resources/js/init.js
var o = {
	fr: { devis: {
		titre: "Votre réponse",
		texte: "Ce devis vous convient ? Donnez votre réponse à l'agence.",
		accepter: "Accepter le devis",
		refuser: "Refuser le devis",
		confirmer_accepter: "Accepter ce devis ? L'agence en sera prévenue.",
		confirmer_refuser: "Refuser ce devis ? L'agence en sera prévenue.",
		confirmer: "Confirmer",
		annuler: "Annuler",
		erreur: "La réponse n'a pas pu être enregistrée. Réessayez, ou contactez l'agence."
	} },
	en: { devis: {
		titre: "Your answer",
		texte: "Does this quote suit you? Let the firm know.",
		accepter: "Accept quote",
		refuser: "Decline quote",
		confirmer_accepter: "Accept this quote? The firm will be notified.",
		confirmer_refuser: "Decline this quote? The firm will be notified.",
		confirmer: "Confirm",
		annuler: "Cancel",
		erreur: "Your answer could not be saved. Try again, or contact the firm."
	} }
}, s = "cz-devis-reponse";
window.InvoiceShelf.booting((e, l, u) => {
	window.InvoiceShelf.addMessages(o);
	let d = (t) => e.config.globalProperties.$t(t), f = null, p = null, m = () => {
		p = null, document.getElementById(s)?.remove();
	};
	async function h() {
		let e = t(window.location.pathname);
		if (!e) {
			f = null, m();
			return;
		}
		let i = `${e.societe}/${e.id}`;
		if (f === i) return;
		f = i, m();
		let o;
		try {
			let { data: t } = await u.client.get(r(e.societe, e.id));
			o = t?.data?.status;
		} catch {
			return;
		}
		if (f !== i || !n(o)) return;
		let s = await c(() => document.querySelector("main iframe")?.parentElement);
		s && f === i && !a([...document.querySelectorAll("main button")].map((e) => e.textContent ?? ""), [d("estimates.accept_estimate"), d("estimates.reject_estimate")]) && (s.before(g(e)), p = i);
	}
	function g(e) {
		let t = document.createElement("section");
		t.id = s, t.className = "cz-devis", t.setAttribute("aria-labelledby", `${s}-titre`), t.innerHTML = `
      <div class="cz-devis__texte">
        <h2 id="${s}-titre"></h2>
        <p></p>
      </div>
      <div class="cz-devis__actions">
        <button type="button" class="cz-devis__bouton" data-statut="REJECTED"></button>
        <button type="button" class="cz-devis__bouton cz-devis__bouton--principal" data-statut="ACCEPTED"></button>
      </div>
      <p class="cz-devis__erreur" role="alert" hidden></p>`, t.querySelector("h2").textContent = d("devis.titre"), t.querySelector(".cz-devis__texte p").textContent = d("devis.texte");
		let [n, r] = t.querySelectorAll("button");
		n.textContent = d("devis.refuser"), r.textContent = d("devis.accepter");
		for (let i of [n, r]) i.addEventListener("click", () => _(e, i.dataset.statut, t));
		return t;
	}
	async function _(e, t, n) {
		if (!await v(d(t === "ACCEPTED" ? "devis.confirmer_accepter" : "devis.confirmer_refuser"))) return;
		let r = n.querySelectorAll("button"), a = n.querySelector(".cz-devis__erreur");
		r.forEach((e) => {
			e.disabled = !0;
		}), a.hidden = !0;
		try {
			await u.client.post(i(e.societe, e.id), { status: t });
		} catch {
			a.textContent = d("devis.erreur"), a.hidden = !1, r.forEach((e) => {
				e.disabled = !1;
			});
			return;
		}
		f = null, m(), l.push({
			name: "customer-portal.estimates",
			params: { company: e.societe }
		});
	}
	function v(e) {
		return new Promise((t) => {
			let n = document.createElement("dialog");
			n.className = "cz-devis-dialogue", n.innerHTML = "<p></p><form method=\"dialog\"><button value=\"non\" class=\"cz-devis__bouton\"></button><button value=\"oui\" class=\"cz-devis__bouton cz-devis__bouton--principal\"></button></form>", n.querySelector("p").textContent = e;
			let [r, i] = n.querySelectorAll("button");
			r.textContent = d("devis.annuler"), i.textContent = d("devis.confirmer"), n.addEventListener("close", () => {
				t(n.returnValue === "oui"), n.remove();
			}), document.body.append(n), n.showModal(), r.focus();
		});
	}
	l.afterEach(() => {
		setTimeout(h, 0);
	}), new MutationObserver(() => {
		p && !document.getElementById(s) && (p = null, f = null, h().catch(() => {}));
	}).observe(document.body, {
		childList: !0,
		subtree: !0
	});
});
function c(e) {
	return new Promise((t) => {
		let n = Date.now(), r = () => {
			let i = e();
			i || Date.now() - n > 5e3 ? t(i ?? null) : setTimeout(r, 100);
		};
		r();
	});
}
