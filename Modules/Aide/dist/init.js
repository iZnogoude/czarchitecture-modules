const { Fragment: e, computed: t, createBlock: n, createElementBlock: r, createElementVNode: i, createTextVNode: a, createVNode: o, defineComponent: s, h: c, onMounted: l, openBlock: u, reactive: d, renderList: f, resolveComponent: p, toDisplayString: m, withCtx: h, withModifiers: g } = window.__invoiceshelf_vue;
// \0plugin-vue:export-helper
var _ = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, v = { class: "aide" }, y = {
	class: "aide-sommaire",
	"aria-label": "Sommaire du guide"
}, b = ["href", "onClick"], x = ["id"], S = { class: "aide-h2" }, C = ["id"], w = { class: "aide-h2" }, T = { class: "aide-adresse" }, E = ["id"], D = { class: "aide-h2" }, O = {
	class: "aide-etape",
	style: { "--c": "var(--taupe)" }
}, k = { class: "aide-num" }, A = {
	class: "aide-etape",
	style: { "--c": "var(--vert)" }
}, j = { class: "aide-num" }, M = {
	class: "aide-etape",
	style: { "--c": "var(--taupe)" }
}, N = { class: "aide-num" }, ee = {
	class: "aide-etape",
	style: { "--c": "var(--vert)" }
}, P = { class: "aide-num" }, F = {
	class: "aide-etape",
	style: { "--c": "var(--anthracite)" }
}, I = { class: "aide-num" }, L = {
	class: "aide-etape",
	style: { "--c": "var(--bleu)" }
}, R = { class: "aide-num" }, z = ["id"], B = { class: "aide-h2" }, V = { class: "aide-table aide-mails" }, H = { key: 0 }, U = { key: 1 }, W = { key: 2 }, G = ["id"], K = { class: "aide-h2" }, q = { class: "aide-contact" }, J = { key: 0 }, Y = { key: 1 }, X = { key: 2 }, Z = /*#__PURE__*/ _({
	__name: "GuidePage",
	props: { client: {
		type: [Function, Object],
		required: !0
	} },
	setup(s) {
		let c = s, _ = [
			{
				id: "aide-site",
				titre: "Le site en bref"
			},
			{
				id: "aide-connexion",
				titre: "Se connecter"
			},
			{
				id: "aide-ecrans",
				titre: "Les écrans, pas à pas"
			},
			{
				id: "aide-emails",
				titre: "Les e-mails automatiques"
			},
			{
				id: "aide-faq",
				titre: "Questions fréquentes"
			}
		], Z = d({
			charge: !1,
			contact: null,
			rappel_heures: null
		}), Q = t(() => window.location.origin);
		function $(e) {
			document.getElementById(e)?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		}
		function te() {
			window.print();
		}
		return l(async () => {
			try {
				let { data: e } = await c.client.get("/api/v1/aide/reglages");
				Z.contact = e.contact, Z.rappel_heures = e.rappel_heures;
			} catch {} finally {
				Z.charge = !0;
			}
		}), (t, s) => {
			let c = p("BasePageHeader"), l = p("BaseIcon"), d = p("BasePage");
			return u(), n(d, null, {
				default: h(() => [o(c, { title: "Aide" }), i("article", v, [
					i("header", { class: "aide-entete" }, [
						s[0] ||= i("div", { class: "aide-marque" }, "Back-office · guide d'utilisation", -1),
						s[1] ||= i("h1", null, "Guide du back-office", -1),
						s[2] ||= i("p", { class: "aide-sous-titre" }, "Le site, la connexion, les écrans et les e-mails automatiques. À lire une fois, à garder sous la main.", -1),
						i("button", {
							type: "button",
							class: "aide-imprimer",
							onClick: te
						}, "Imprimer ce guide")
					]),
					i("nav", y, [i("ol", null, [(u(), r(e, null, f(_, (e) => i("li", { key: e.id }, [i("a", {
						href: `#${e.id}`,
						onClick: g((t) => $(e.id), ["prevent"])
					}, m(e.titre), 9, b)])), 64))])]),
					i("section", {
						id: _[0].id,
						class: "aide-partie"
					}, [
						i("h2", S, [s[3] ||= i("span", null, "1", -1), a(m(_[0].titre), 1)]),
						s[4] ||= i("p", null, [
							a("Le site public présente l'agence et permet aux visiteurs de vous contacter. Leurs demandes arrivent "),
							i("strong", null, "dans la boîte e-mail de l'agence"),
							a(", fichiers joints compris ; elles ne passent pas par le back-office.")
						], -1),
						s[5] ||= i("div", {
							class: "aide-flux",
							"aria-label": "Du site à votre boîte e-mail"
						}, [
							i("div", {
								class: "aide-flux-bloc",
								style: { "--c": "var(--taupe)" }
							}, [i("strong", null, "Le site"), i("span", null, "un visiteur décrit son projet et joint ses fichiers")]),
							i("div", {
								class: "aide-flux-fleche",
								"aria-hidden": "true"
							}, "→"),
							i("div", {
								class: "aide-flux-bloc",
								style: { "--c": "var(--vert)" }
							}, [i("strong", null, "Votre boîte e-mail"), i("span", null, "la demande arrive avec ses fichiers, le visiteur reçoit un récapitulatif")]),
							i("div", {
								class: "aide-flux-fleche",
								"aria-hidden": "true"
							}, "→"),
							i("div", {
								class: "aide-flux-bloc",
								style: { "--c": "var(--bleu)" }
							}, [i("strong", null, "Le back-office"), i("span", null, "vous y créez ensuite le client, le devis et la facture")])
						], -1),
						s[6] ||= i("table", { class: "aide-table" }, [i("thead", null, [i("tr", null, [i("th", null, "Page du site"), i("th", null, "Ce qu'on y trouve")])]), i("tbody", null, [
							i("tr", null, [i("td", null, "Accueil"), i("td", null, "La présentation de l'agence.")]),
							i("tr", null, [i("td", null, "Agence"), i("td", null, "La présentation de l'agence, son approche et ses valeurs.")]),
							i("tr", null, [i("td", null, "Prestations"), i("td", null, "Les prestations, les honoraires et les missions de l'architecte.")]),
							i("tr", null, [i("td", null, "Contact"), i("td", null, [
								a("Le téléphone, les horaires et le "),
								i("strong", null, "formulaire de contact"),
								a(" : le projet en quelques lignes et, au besoin, jusqu'à 10 fichiers PDF ou JPG (10 Mo en tout).")
							])]),
							i("tr", null, [i("td", null, "Mentions légales, Confidentialité"), i("td", null, "Les informations légales et l'usage des données des visiteurs.")])
						])], -1),
						s[7] ||= i("div", { class: "aide-encadre aide-savoir" }, [i("h3", null, "Bon à savoir"), i("ul", null, [
							i("li", null, "Le site ne propose pas de réserver un rendez-vous en ligne : vous en convenez avec le visiteur en lui répondant."),
							i("li", null, "Le site ne garde aucune copie des demandes : conservez l'e-mail tant que vous en avez besoin."),
							i("li", null, "Tant que le site est en préparation, le public voit une page « Site en construction ».")
						])], -1)
					], 8, x),
					i("section", {
						id: _[1].id,
						class: "aide-partie"
					}, [
						i("h2", w, [s[8] ||= i("span", null, "2", -1), a(m(_[1].titre), 1)]),
						s[10] ||= i("p", null, "Un seul écran, une adresse e-mail, un mot de passe.", -1),
						i("div", T, [s[9] ||= i("span", null, "Adresse à ouvrir dans votre navigateur", -1), i("strong", null, m(Q.value), 1)]),
						s[11] ||= i("div", {
							class: "aide-etape",
							style: { "--c": "var(--taupe)" }
						}, [i("div", { class: "aide-num" }, "1"), i("div", null, [
							i("h3", null, "La page « Se connecter »"),
							i("p", null, "Elle porte le logo de l'agence et protège l'accès au back-office."),
							i("div", { class: "aide-ecran" }, [i("div", { class: "aide-barre" }, "…/authelia"), i("div", { class: "aide-corps" }, [
								i("div", { class: "aide-titre" }, "Se connecter"),
								i("div", { class: "aide-champ" }, [i("em", null, "Adresse e-mail"), i("b", null, "votre adresse e-mail")]),
								i("div", { class: "aide-champ" }, [i("em", null, "Mot de passe"), i("b", null, "votre mot de passe")]),
								i("div", { class: "aide-case" }, "☐ Se souvenir de moi"),
								i("span", { class: "aide-bouton" }, "Se connecter")
							])]),
							i("ul", null, [i("li", null, [
								a("Cochez "),
								i("strong", null, "« Se souvenir de moi »"),
								a(" uniquement sur votre ordinateur personnel : vous restez connecté(e) environ un mois. Jamais sur un ordinateur partagé.")
							])])
						])], -1),
						s[12] ||= i("div", {
							class: "aide-etape",
							style: { "--c": "var(--anthracite)" }
						}, [i("div", { class: "aide-num" }, "2"), i("div", null, [i("h3", null, "Vous y êtes"), i("p", null, "Le tableau de bord s'affiche. La suite de ce guide présente chaque écran.")])], -1),
						s[13] ||= i("div", { class: "aide-encadre aide-savoir" }, [i("h3", null, "Bon à savoir"), i("ul", null, [
							i("li", null, [i("strong", null, "Se déconnecter"), a(" : cliquez sur votre nom en bas du menu, puis « Déconnexion ».")]),
							i("li", null, [i("strong", null, "5 erreurs de suite"), a(" bloquent l'accès pendant 30 minutes. Attendez, puis réessayez calmement.")]),
							i("li", null, [i("strong", null, "Mot de passe oublié"), a(" : il n'y a pas de bouton pour le refaire soi-même. Le contact en bas de ce guide vous en crée un nouveau.")]),
							i("li", null, "Ne transmettez jamais vos mots de passe par e-mail ou par SMS, à personne.")
						])], -1),
						s[14] ||= i("div", { class: "aide-encadre aide-bientot" }, [i("h3", null, "Bientôt : une sécurité en plus"), i("p", null, "Avant que les vrais dossiers de vos clients n'arrivent dans le back-office, l'étape 1 demandera aussi un code à 6 chiffres affiché par une application sur votre téléphone. Vous serez accompagné(e) pour l'installer (quelques minutes, une seule fois).")], -1)
					], 8, C),
					i("section", {
						id: _[2].id,
						class: "aide-partie"
					}, [
						i("h2", D, [s[15] ||= i("span", null, "3", -1), a(m(_[2].titre), 1)]),
						s[22] ||= i("h3", { class: "aide-h3" }, "Le menu de gauche", -1),
						s[23] ||= i("p", null, "Chaque icône ouvre un écran ; son nom s'affiche au survol. En haut de la page, « Rechercher ou aller à… » mène à un écran ou à un document, et le bouton « Nouveau » en crée un directement.", -1),
						s[24] ||= i("table", { class: "aide-table" }, [i("tbody", null, [
							i("tr", null, [i("td", null, "Tableau de bord"), i("td", null, "Les sommes à encaisser et à payer, la trésorerie, les factures dues et les devis récents.")]),
							i("tr", null, [i("td", null, "Rendez-vous"), i("td", null, "Vos créneaux. La réservation en ligne n'est pas proposée sur le site actuel.")]),
							i("tr", null, [i("td", null, "Demandes"), i("td", null, "Les anciennes demandes. Les nouvelles arrivent dans votre boîte e-mail.")]),
							i("tr", null, [i("td", null, "Projets"), i("td", null, "Vos projets : le client, la phase et les entreprises.")]),
							i("tr", null, [i("td", null, "Documents"), i("td", null, "Devis et factures des entreprises, CCTP, plans : versions et validations.")]),
							i("tr", null, [i("td", null, "Entreprises"), i("td", null, "Les entreprises du bâtiment et les autres intervenants, avec leur assurance.")]),
							i("tr", null, [i("td", null, "Articles"), i("td", null, "Vos prestations types, à reprendre dans les devis et factures.")]),
							i("tr", null, [i("td", null, "Ventes"), i("td", null, "Clients, Devis, Factures, Paiements.")]),
							i("tr", null, [i("td", null, "Achats"), i("td", null, "Fournisseurs, Factures fournisseurs, Dépenses, Paiements.")]),
							i("tr", null, [i("td", null, "Administration"), i("td", null, "Membres, Rapports, Paramètres.")]),
							i("tr", null, [i("td", null, "Aide"), i("td", null, "Ce guide, tout en bas du menu.")])
						])], -1),
						i("div", O, [i("div", k, [o(l, {
							name: "CalendarDaysIcon",
							class: "aide-icone"
						})]), s[16] ||= i("div", null, [
							i("h3", null, "Rendez-vous"),
							i("p", null, [i("strong", null, "La réservation en ligne n'est pas proposée sur le site actuel :"), a(" un créneau ouvert ici n'y apparaît pas. Ce qui suit servira si elle est remise en place.")]),
							i("p", null, "L'écran montre une semaine ; « ← Semaine précédente » et « Semaine suivante → » font défiler les semaines."),
							i("p", null, [i("strong", null, "Ouvrir un créneau"), a(" (formulaire sous le calendrier) :")]),
							i("div", { class: "aide-ecran" }, [i("div", { class: "aide-barre" }, "Rendez-vous"), i("div", { class: "aide-corps" }, [
								i("div", { class: "aide-titre" }, "Ouvrir un créneau"),
								i("div", { class: "aide-champ" }, [i("em", null, "Date"), i("b", null, "le jour")]),
								i("div", { class: "aide-champ" }, [i("em", null, "Heure de début"), i("b", null, "par quart d'heure")]),
								i("div", { class: "aide-champ" }, [i("em", null, "Durée"), i("b", null, "30 à 120 min")]),
								i("div", { class: "aide-case" }, "☑ Téléphone \xA0 ☑ Visio \xA0 ☐ Présentiel"),
								i("span", { class: "aide-bouton" }, "Ouvrir le créneau")
							])]),
							i("ul", null, [
								i("li", null, [i("strong", null, "Types proposés"), a(" : cochez les façons d'échanger que vous acceptez sur ce créneau. Le visiteur choisit l'une d'elles en réservant.")]),
								i("li", null, [
									a("Un créneau libre peut être retiré avec "),
									i("strong", null, "« Supprimer »"),
									a(". Il n'y a pas de modification : supprimez-le puis ouvrez-en un autre.")
								]),
								i("li", null, [
									a("Un créneau réservé affiche "),
									i("strong", null, "« Réservé »"),
									a(", le type choisi et les coordonnées du visiteur (nom, e-mail, téléphone, message éventuel).")
								]),
								i("li", null, [i("strong", null, "« Annuler le rendez-vous »"), a(" prévient la personne par e-mail, et le créneau redevient libre sur le site.")]),
								i("li", null, "Deux créneaux ne peuvent pas se chevaucher, et un créneau ne peut être réservé qu'une fois.")
							])
						], -1)]),
						i("div", A, [i("div", j, [o(l, {
							name: "InboxIcon",
							class: "aide-icone"
						})]), s[17] ||= i("div", null, [
							i("h3", null, "Demandes"),
							i("p", null, [i("strong", null, "Les demandes du site arrivent maintenant dans la boîte e-mail de l'agence"), a(", avec leurs fichiers. Cet écran ne garde que les anciennes.")]),
							i("p", null, "À gauche, la liste « Reçues du site », la plus récente en haut ; à droite, la fiche de la demande choisie."),
							i("ul", null, [
								i("li", null, [
									a("La pastille "),
									i("strong", null, "« Nouvelle »"),
									a(" signale une demande jamais ouverte. La première ouverture la marque comme lue.")
								]),
								i("li", null, [
									a("La fiche indique la date, la "),
									i("strong", null, "source"),
									a(" (« Questionnaire de découverte » ou « Message court »), le profil (Particulier ou Professionnel), l'e-mail, le téléphone, la date du consentement, puis toutes les "),
									i("strong", null, "réponses"),
									a(".")
								]),
								i("li", null, "L'e-mail et le téléphone sont cliquables pour écrire ou appeler."),
								i("li", null, "Au-delà de 25 demandes, « Plus anciennes → » affiche la page suivante.")
							])
						], -1)]),
						i("div", M, [i("div", N, [o(l, {
							name: "BuildingOffice2Icon",
							class: "aide-icone"
						})]), s[18] ||= i("div", null, [
							i("h3", null, "Projets et entreprises"),
							i("p", null, [
								a("Un "),
								i("strong", null, "projet"),
								a(" relie un client aux entreprises qui y travaillent, des études à la réception.")
							]),
							i("ol", { class: "aide-parcours" }, [
								i("li", null, [i("strong", null, "Entreprises"), a(" → « Nouvelle entreprise » : type, métier, contacts, assurance décennale. Le premier contact est le contact principal.")]),
								i("li", null, [i("strong", null, "Projets"), a(" → « Nouveau projet » : choisissez un client déjà créé, la phase et l'adresse.")]),
								i("li", null, [
									a("Dans le projet, "),
									i("strong", null, "« Ajouter une entreprise »"),
									a(" : l'entreprise et le lot qui lui est confié.")
								])
							]),
							i("ul", null, [
								i("li", null, [i("strong", null, "Assurance"), a(" : une alerte s'affiche si la décennale est expirée ou expire dans les 30 jours.")]),
								i("li", null, [i("strong", null, "« Types et métiers »"), a(" : ces listes sont à vous. Une entrée déjà utilisée se renomme, elle ne se supprime pas.")]),
								i("li", null, [i("strong", null, "« Archiver »"), a(" retire une fiche de la liste sans rien perdre ; « Voir les archives » la retrouve.")]),
								i("li", null, "Les projets d'un client apparaissent aussi en bas de sa fiche."),
								i("li", null, [i("strong", null, "Accès au portail"), a(" : dans la fiche de l'entreprise, « Donner l'accès » à côté d'un contact lui envoie une invitation, valable 7 jours. Il choisit son mot de passe, que vous ne connaissez jamais. « Couper l'accès » le déconnecte tout de suite.")]),
								i("li", null, [i("strong", null, "Ce que voit l'entreprise"), a(" : le nom, l'adresse et son lot pour les projets où elle travaille, et ses propres documents. Jamais le nom du client, les autres entreprises, ni vos commentaires.")]),
								i("li", null, [
									a("Ces entreprises sont payées par vos clients. Vos propres achats restent dans "),
									i("strong", null, "Fournisseurs"),
									a(".")
								])
							])
						], -1)]),
						i("div", ee, [i("div", P, [o(l, {
							name: "DocumentDuplicateIcon",
							class: "aide-icone"
						})]), s[19] ||= i("div", null, [
							i("h3", null, "Documents et circuits"),
							i("p", null, [
								a("Les devis et factures des entreprises, CCTP, plans… rangés dans leur projet, avec toutes leurs versions. L'écran "),
								i("strong", null, "Documents"),
								a(" montre ce qui vous attend, ce qui attend les autres et ce qui est terminé.")
							]),
							i("ol", { class: "aide-parcours" }, [
								i("li", null, [i("strong", null, "« Déposer un document »"), a(" : le projet, le type, l'entreprise s'il y en a une, puis le fichier. Le document suit alors le circuit de son type.")]),
								i("li", null, [
									a("Quand c'est à vous : "),
									i("strong", null, "« Accepter »"),
									a(" ou "),
									i("strong", null, "« Refuser »"),
									a(", avec un motif.")
								]),
								i("li", null, [
									a("Quand c'est au client : un e-mail le prévient, et il répond lui-même dans son portail, menu « Documents ». S'il n'y a pas accès, la page du document le dit : "),
									i("strong", null, "« Donner l'accès et prévenir »"),
									a(".")
								]),
								i("li", null, [
									a("Quand c'est à l'entreprise : un e-mail la prévient, et elle répond ou dépose elle-même dans son portail. Sans accès au portail, prévenez-la vous-même, puis saisissez sa réponse avec "),
									i("strong", null, "« Saisir son accord »"),
									a(" ou « Saisir son refus ».")
								]),
								i("li", null, [
									a("Après un refus : "),
									i("strong", null, "« Demander une nouvelle version »"),
									a(" ouvre un second tour, ou « Abandonner » arrête le circuit. Si le document vient de l'entreprise, vous lui écrivez un message : il reprend le motif du refus, à relire avant d'envoyer.")
								]),
								i("li", null, [
									a("Quand le client a accepté : "),
									i("strong", null, "« Transmettre à l'entreprise »"),
									a(" lui donne le bon pour accord (ou la facture validée), avec vos modalités.")
								])
							]),
							i("ul", null, [
								i("li", null, [i("strong", null, "Ce que voit le client"), a(" : seulement les documents arrivés à son étape, dans la version transmise. Jamais vos étapes, ni vos commentaires.")]),
								i("li", null, [i("strong", null, "Ses réponses"), a(" vous arrivent par e-mail, et le document avance tout seul. Il n'y a pas de relance automatique : « Renvoyer l'e-mail » le prévient à nouveau.")]),
								i("li", null, [i("strong", null, "Changer le circuit en cours de route"), a(" : « Ajouter une étape », « Modifier » ou « Retirer » sur les étapes à venir. Une raison est demandée, et seul ce document change.")]),
								i("li", null, [i("strong", null, "Nouvelle version"), a(" : les validations déjà données sont à redemander, car elles portaient sur l'ancien fichier.")]),
								i("li", null, [i("strong", null, "« Types et circuits »"), a(" (écran Documents) : vos types de documents et leurs étapes habituelles. Un type sans étape est seulement classé.")]),
								i("li", null, "Une étape faite ne se modifie plus et un document ne se supprime pas : l'historique garde qui a fait quoi, et quand.")
							])
						], -1)]),
						i("div", F, [i("div", I, [o(l, {
							name: "DocumentTextIcon",
							class: "aide-icone"
						})]), s[20] ||= i("div", null, [
							i("h3", null, "Clients, devis et factures"),
							i("p", null, "Le parcours habituel, dans le menu « Ventes » :"),
							i("ol", { class: "aide-parcours" }, [
								i("li", null, [i("strong", null, "Clients"), a(" → « Nouveau client » : la fiche du client (nom, e-mail, adresse).")]),
								i("li", null, [i("strong", null, "Devis"), a(" → « Nouveau devis » : le client, les lignes (reprises des Articles ou saisies), puis « Envoyer par email » ou « Marquer comme envoyé ».")]),
								i("li", null, [
									a("Vos prestations sont déjà dans "),
									i("strong", null, "Articles"),
									a(". Le prix proposé est un point de départ : ajustez-le dans chaque devis. Un prix à 0 € est à définir.")
								]),
								i("li", null, [
									a("La réserve imprimée sur les devis, la mention de TVA et le bas de page se changent dans "),
									i("strong", null, "« Mentions des devis »"),
									a(" (menu de gauche), bouton « Paramètres » de la carte du même nom. Un champ vidé ne s'imprime plus.")
								]),
								i("li", null, [
									a("Devis accepté → "),
									i("strong", null, "« Convertir en facture »"),
									a(" : la facture reprend tout le devis.")
								]),
								i("li", null, [
									i("strong", null, "Factures"),
									a(" → « Envoyer par email », puis "),
									i("strong", null, "« Enregistrer un paiement »"),
									a(" à réception du règlement.")
								])
							])
						], -1)]),
						i("div", L, [i("div", R, [o(l, {
							name: "KeyIcon",
							class: "aide-icone"
						})]), s[21] ||= i("div", null, [
							i("h3", null, "Donner accès à l'espace client"),
							i("p", null, "L'espace client est le site où votre client retrouve ses devis, factures et paiements, à vos couleurs. Il a sa propre adresse et sa propre connexion : le client ne voit jamais le back-office."),
							i("ol", { class: "aide-parcours" }, [
								i("li", null, [
									i("strong", null, "Clients"),
									a(" → ouvrez la fiche du client → « Modifier ». Son "),
									i("strong", null, "e-mail"),
									a(" doit être rempli : c'est son identifiant.")
								]),
								i("li", null, [
									a("Dans « Accès au portail », activez l'interrupteur, puis choisissez un "),
									i("strong", null, "mot de passe provisoire"),
									a(" (8 caractères au moins) et enregistrez.")
								]),
								i("li", null, [
									a("Copiez l'"),
									i("strong", null, "« URL de connexion au portail client »"),
									a(" affichée sur la fiche et envoyez-la au client par e-mail.")
								]),
								i("li", null, [
									a("Donnez-lui le mot de passe provisoire "),
									i("strong", null, "à part"),
									a(" (de vive voix, par téléphone), jamais dans le même e-mail. Il le remplace par le sien dans « Paramètres », une fois connecté.")
								])
							]),
							i("p", null, "Les liens des devis et factures que vous envoyez par e-mail mènent aussi à l'espace client ; ils s'ouvrent sans mot de passe (lien personnel)."),
							i("p", null, [
								a("Quand vous envoyez un devis, le client peut y répondre dans son espace : encadré "),
								i("strong", null, "« Votre réponse »"),
								a(", boutons « Accepter le devis » ou « Refuser le devis ». Vous recevez alors une notification, et le statut du devis change dans « Devis ».")
							])
						], -1)])
					], 8, E),
					i("section", {
						id: _[3].id,
						class: "aide-partie"
					}, [
						i("h2", B, [s[25] ||= i("span", null, "4", -1), a(m(_[3].titre), 1)]),
						s[33] ||= i("p", null, "Ces e-mails partent tout seuls, sans action de votre part. Les notifications « agence » arrivent à l'adresse de l'agence enregistrée sur le serveur.", -1),
						i("table", V, [s[32] ||= i("thead", null, [i("tr", null, [
							i("th", null, "Quand"),
							i("th", null, "Le visiteur reçoit"),
							i("th", null, "L'agence reçoit")
						])], -1), i("tbody", null, [
							s[28] ||= i("tr", null, [
								i("td", null, "Une demande arrive du site"),
								i("td", null, "« Votre demande a bien été reçue », avec le récapitulatif de son message et la liste de ses fichiers (précisant que ce n'est ni un devis ni un engagement)."),
								i("td", null, [
									a("« Nouvelle demande », avec ses coordonnées, son message et ses "),
									i("strong", null, "fichiers en pièces jointes"),
									a(". « Répondre » lui écrit directement.")
								])
							], -1),
							s[29] ||= i("tr", null, [
								i("td", null, "Un visiteur réserve un rendez-vous"),
								i("td", null, "La confirmation, le fichier à ajouter à son agenda et le lien pour annuler ou choisir un autre créneau."),
								i("td", null, "« Nouveau rendez-vous », avec ses coordonnées et le fichier agenda.")
							], -1),
							s[30] ||= i("tr", null, [
								i("td", null, "Le visiteur annule (lien de l'e-mail)"),
								i("td", null, "La confirmation d'annulation et le lien pour choisir un autre créneau."),
								i("td", null, "« Rendez-vous annulé » : le créneau est de nouveau proposé sur le site.")
							], -1),
							s[31] ||= i("tr", null, [
								i("td", null, "Vous annulez (écran Rendez-vous)"),
								i("td", null, "« L'agence a annulé votre rendez-vous », avec le lien pour choisir un autre créneau."),
								i("td", null, "—")
							], -1),
							i("tr", null, [
								s[26] ||= i("td", null, "Avant le rendez-vous", -1),
								Z.rappel_heures ? (u(), r("td", H, "Un rappel, " + m(Z.rappel_heures) + " heure" + m(Z.rappel_heures > 1 ? "s" : "") + " avant, avec le lien pour annuler.", 1)) : Z.charge ? (u(), r("td", U, "Aucun rappel pour l'instant : il n'est pas activé.")) : (u(), r("td", W, "…")),
								s[27] ||= i("td", null, "—", -1)
							])
						])]),
						s[34] ||= i("div", { class: "aide-encadre aide-savoir" }, [i("h3", null, "Bon à savoir"), i("ul", null, [
							i("li", null, [
								a("Pour un rendez-vous en présentiel, les e-mails précisent que "),
								i("strong", null, "le lieu sera défini avec l'agence"),
								a(" : c'est à vous de le communiquer au visiteur.")
							]),
							i("li", null, "N'ouvrez les pièces jointes d'un inconnu qu'avec un antivirus à jour : le site vérifie leur format, pas leur contenu."),
							i("li", null, "Les lignes sur les rendez-vous ne servent que si la réservation en ligne est remise sur le site."),
							i("li", null, "Si l'envoi d'une demande échoue, le visiteur en est averti à l'écran et invité à réessayer ou à vous appeler."),
							i("li", null, "Les devis et factures envoyés par « Envoyer par email » partent du logiciel lui-même, pas de ces e-mails automatiques.")
						])], -1)
					], 8, z),
					i("section", {
						id: _[4].id,
						class: "aide-partie"
					}, [i("h2", K, [s[35] ||= i("span", null, "5", -1), a(m(_[4].titre), 1)]), s[36] ||= i("dl", { class: "aide-faq" }, [
						i("dt", null, "Je ne vois pas une demande envoyée depuis le site."),
						i("dd", null, "Elle est dans la boîte e-mail de l'agence, pas dans « Demandes ». Regardez aussi dans les courriers indésirables."),
						i("dt", null, "Je veux changer l'heure d'un créneau."),
						i("dd", null, "S'il est libre : « Supprimer », puis ouvrez-en un nouveau. S'il est réservé : prévenez d'abord le visiteur, ou annulez le rendez-vous (il reçoit un e-mail avec le lien pour en choisir un autre)."),
						i("dt", null, "Un visiteur veut déplacer son rendez-vous."),
						i("dd", null, "Il utilise le lien de son e-mail de confirmation : il annule, puis choisit un autre créneau."),
						i("dt", null, "Une demande n'a plus la pastille « Nouvelle »."),
						i("dd", null, "Elle a déjà été ouverte une fois. Elle reste dans la liste, rien n'est supprimé."),
						i("dt", null, "Certains mots sont en anglais."),
						i("dd", null, "Le logiciel n'est pas traduit à 100 % : quelques phrases peuvent rester en anglais. Rien d'anormal."),
						i("dt", null, "Un client n'arrive pas à se connecter à son espace."),
						i("dd", null, "Vérifiez sur sa fiche que l'accès au portail est activé et que l'e-mail est le bon. Après plusieurs essais ratés d'affilée, l'espace client le fait patienter une minute. S'il a oublié son mot de passe : donnez-lui-en un nouveau provisoire depuis sa fiche (le lien « Mot de passe oublié ? » de l'espace client marche aussi, mais son e-mail est pour l'instant en anglais)."),
						i("dt", null, "J'ai oublié un mot de passe, ou l'accès est bloqué."),
						i("dd", null, "Après 5 erreurs, attendez 30 minutes. Pour un mot de passe oublié, utilisez le contact ci-dessous.")
					], -1)], 8, G),
					i("div", q, [s[37] ||= i("span", null, "En cas de souci", -1), Z.contact ? (u(), r("strong", J, m(Z.contact), 1)) : Z.charge ? (u(), r("strong", Y, "Contactez la personne qui a installé votre back-office.")) : (u(), r("strong", X, "…"))])
				])]),
				_: 1
			});
		};
	}
}, [["__scopeId", "data-v-519522af"]]), Q = "aide";
window.InvoiceShelf.booting((e, t, n) => {
	n.registerPage({
		id: "guide",
		module: Q,
		path: "guide",
		component: s({ setup: (e, { attrs: t }) => () => c(Z, {
			...t,
			client: n.client
		}) }),
		meta: { title: "Aide" }
	});
});
