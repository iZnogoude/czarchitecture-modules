<template>
  <BasePage>
    <BasePageHeader title="Aide" />

    <article class="aide">
      <header class="aide-entete">
        <div class="aide-marque">Back-office · guide d'utilisation</div>
        <h1>Guide du back-office</h1>
        <p class="aide-sous-titre">Le site, la connexion, les écrans et les e-mails automatiques. À lire une fois, à garder sous la main.</p>
        <button type="button" class="aide-imprimer" @click="imprimer">Imprimer ce guide</button>
      </header>

      <nav class="aide-sommaire" aria-label="Sommaire du guide">
        <ol>
          <li v-for="s in SOMMAIRE" :key="s.id"><a :href="`#${s.id}`" @click.prevent="aller(s.id)">{{ s.titre }}</a></li>
        </ol>
      </nav>

      <!-- 1. Le site -->
      <section :id="SOMMAIRE[0].id" class="aide-partie">
        <h2 class="aide-h2"><span>1</span>{{ SOMMAIRE[0].titre }}</h2>
        <p>Le site public présente l'agence et permet aux visiteurs de vous contacter. Leurs demandes arrivent <strong>dans la boîte e-mail de l'agence</strong>, fichiers joints compris ; elles ne passent pas par le back-office.</p>

        <div class="aide-flux" aria-label="Du site à votre boîte e-mail">
          <div class="aide-flux-bloc" style="--c: var(--taupe)">
            <strong>Le site</strong>
            <span>un visiteur décrit son projet et joint ses fichiers</span>
          </div>
          <div class="aide-flux-fleche" aria-hidden="true">→</div>
          <div class="aide-flux-bloc" style="--c: var(--vert)">
            <strong>Votre boîte e-mail</strong>
            <span>la demande arrive avec ses fichiers, le visiteur reçoit un récapitulatif</span>
          </div>
          <div class="aide-flux-fleche" aria-hidden="true">→</div>
          <div class="aide-flux-bloc" style="--c: var(--bleu)">
            <strong>Le back-office</strong>
            <span>vous y créez ensuite le client, le devis et la facture</span>
          </div>
        </div>

        <table class="aide-table">
          <thead><tr><th>Page du site</th><th>Ce qu'on y trouve</th></tr></thead>
          <tbody>
            <tr><td>Accueil</td><td>La présentation de l'agence.</td></tr>
            <tr><td>Agence</td><td>La présentation de l'agence, son approche et ses valeurs.</td></tr>
            <tr><td>Prestations</td><td>Les prestations, les honoraires et les missions de l'architecte.</td></tr>
            <tr><td>Contact</td><td>Le téléphone, les horaires et le <strong>formulaire de contact</strong> : le projet en quelques lignes et, au besoin, jusqu'à 10 fichiers PDF ou JPG (10 Mo en tout).</td></tr>
            <tr><td>Mentions légales, Confidentialité</td><td>Les informations légales et l'usage des données des visiteurs.</td></tr>
          </tbody>
        </table>

        <div class="aide-encadre aide-savoir">
          <h3>Bon à savoir</h3>
          <ul>
            <li>Le site ne propose pas de réserver un rendez-vous en ligne : vous en convenez avec le visiteur en lui répondant.</li>
            <li>Le site ne garde aucune copie des demandes : conservez l'e-mail tant que vous en avez besoin.</li>
            <li>Tant que le site est en préparation, le public voit une page « Site en construction ».</li>
          </ul>
        </div>
      </section>

      <!-- 2. Se connecter -->
      <section :id="SOMMAIRE[1].id" class="aide-partie">
        <h2 class="aide-h2"><span>2</span>{{ SOMMAIRE[1].titre }}</h2>
        <p>Un seul écran, une adresse e-mail, un mot de passe.</p>

        <div class="aide-adresse"><span>Adresse à ouvrir dans votre navigateur</span><strong>{{ adresse }}</strong></div>

        <div class="aide-etape" style="--c: var(--taupe)">
          <div class="aide-num">1</div>
          <div>
            <h3>La page « Se connecter »</h3>
            <p>Elle porte le logo de l'agence et protège l'accès au back-office.</p>
            <div class="aide-ecran">
              <div class="aide-barre">…/authelia</div>
              <div class="aide-corps">
                <div class="aide-titre">Se connecter</div>
                <div class="aide-champ"><em>Adresse e-mail</em><b>votre adresse e-mail</b></div>
                <div class="aide-champ"><em>Mot de passe</em><b>votre mot de passe</b></div>
                <div class="aide-case">☐ Se souvenir de moi</div>
                <span class="aide-bouton">Se connecter</span>
              </div>
            </div>
            <ul>
              <li>Cochez <strong>« Se souvenir de moi »</strong> uniquement sur votre ordinateur personnel : vous restez connecté(e) environ un mois. Jamais sur un ordinateur partagé.</li>
            </ul>
          </div>
        </div>

        <div class="aide-etape" style="--c: var(--anthracite)">
          <div class="aide-num">2</div>
          <div>
            <h3>Vous y êtes</h3>
            <p>Le tableau de bord s'affiche. La suite de ce guide présente chaque écran.</p>
          </div>
        </div>

        <div class="aide-encadre aide-savoir">
          <h3>Bon à savoir</h3>
          <ul>
            <li><strong>Se déconnecter</strong> : cliquez sur votre nom en bas du menu, puis « Déconnexion ».</li>
            <li><strong>5 erreurs de suite</strong> bloquent l'accès pendant 30 minutes. Attendez, puis réessayez calmement.</li>
            <li><strong>Mot de passe oublié</strong> : il n'y a pas de bouton pour le refaire soi-même. Le contact en bas de ce guide vous en crée un nouveau.</li>
            <li>Ne transmettez jamais vos mots de passe par e-mail ou par SMS, à personne.</li>
          </ul>
        </div>

        <div class="aide-encadre aide-bientot">
          <h3>Bientôt : une sécurité en plus</h3>
          <p>Avant que les vrais dossiers de vos clients n'arrivent dans le back-office, l'étape 1 demandera aussi un code à 6 chiffres affiché par une application sur votre téléphone. Vous serez accompagné(e) pour l'installer (quelques minutes, une seule fois).</p>
        </div>
      </section>

      <!-- 3. Les écrans -->
      <section :id="SOMMAIRE[2].id" class="aide-partie">
        <h2 class="aide-h2"><span>3</span>{{ SOMMAIRE[2].titre }}</h2>

        <h3 class="aide-h3">Le menu de gauche</h3>
        <p>Chaque icône ouvre un écran ; son nom s'affiche au survol. En haut de la page, « Rechercher ou aller à… » mène à un écran ou à un document, et le bouton « Nouveau » en crée un directement.</p>
        <table class="aide-table">
          <tbody>
            <tr><td>Tableau de bord</td><td>Les sommes à encaisser et à payer, la trésorerie, les factures dues et les devis récents.</td></tr>
            <tr><td>Rendez-vous</td><td>Vos créneaux. La réservation en ligne n'est pas proposée sur le site actuel.</td></tr>
            <tr><td>Demandes</td><td>Les anciennes demandes. Les nouvelles arrivent dans votre boîte e-mail.</td></tr>
            <tr><td>Projets</td><td>Vos projets : le client, la phase et les entreprises.</td></tr>
            <tr><td>Documents</td><td>Devis et factures des entreprises, CCTP, plans : versions et validations.</td></tr>
            <tr><td>Entreprises</td><td>Les entreprises du bâtiment et les autres intervenants, avec leur assurance.</td></tr>
            <tr><td>Articles</td><td>Vos prestations types, à reprendre dans les devis et factures.</td></tr>
            <tr><td>Ventes</td><td>Clients, Devis, Factures, Paiements.</td></tr>
            <tr><td>Achats</td><td>Fournisseurs, Factures fournisseurs, Dépenses, Paiements.</td></tr>
            <tr><td>Administration</td><td>Membres, Rapports, Paramètres.</td></tr>
            <tr><td>Aide</td><td>Ce guide, tout en bas du menu.</td></tr>
          </tbody>
        </table>

        <div class="aide-etape" style="--c: var(--taupe)">
          <div class="aide-num"><BaseIcon name="CalendarDaysIcon" class="aide-icone" /></div>
          <div>
            <h3>Rendez-vous</h3>
            <p><strong>La réservation en ligne n'est pas proposée sur le site actuel :</strong> un créneau ouvert ici n'y apparaît pas. Ce qui suit servira si elle est remise en place.</p>
            <p>L'écran montre une semaine ; « ← Semaine précédente » et « Semaine suivante → » font défiler les semaines.</p>
            <p><strong>Ouvrir un créneau</strong> (formulaire sous le calendrier) :</p>
            <div class="aide-ecran">
              <div class="aide-barre">Rendez-vous</div>
              <div class="aide-corps">
                <div class="aide-titre">Ouvrir un créneau</div>
                <div class="aide-champ"><em>Date</em><b>le jour</b></div>
                <div class="aide-champ"><em>Heure de début</em><b>par quart d'heure</b></div>
                <div class="aide-champ"><em>Durée</em><b>30 à 120 min</b></div>
                <div class="aide-case">☑ Téléphone &nbsp; ☑ Visio &nbsp; ☐ Présentiel</div>
                <span class="aide-bouton">Ouvrir le créneau</span>
              </div>
            </div>
            <ul>
              <li><strong>Types proposés</strong> : cochez les façons d'échanger que vous acceptez sur ce créneau. Le visiteur choisit l'une d'elles en réservant.</li>
              <li>Un créneau libre peut être retiré avec <strong>« Supprimer »</strong>. Il n'y a pas de modification : supprimez-le puis ouvrez-en un autre.</li>
              <li>Un créneau réservé affiche <strong>« Réservé »</strong>, le type choisi et les coordonnées du visiteur (nom, e-mail, téléphone, message éventuel).</li>
              <li><strong>« Annuler le rendez-vous »</strong> prévient la personne par e-mail, et le créneau redevient libre sur le site.</li>
              <li>Deux créneaux ne peuvent pas se chevaucher, et un créneau ne peut être réservé qu'une fois.</li>
            </ul>
          </div>
        </div>

        <div class="aide-etape" style="--c: var(--vert)">
          <div class="aide-num"><BaseIcon name="InboxIcon" class="aide-icone" /></div>
          <div>
            <h3>Demandes</h3>
            <p><strong>Les demandes du site arrivent maintenant dans la boîte e-mail de l'agence</strong>, avec leurs fichiers. Cet écran ne garde que les anciennes.</p>
            <p>À gauche, la liste « Reçues du site », la plus récente en haut ; à droite, la fiche de la demande choisie.</p>
            <ul>
              <li>La pastille <strong>« Nouvelle »</strong> signale une demande jamais ouverte. La première ouverture la marque comme lue.</li>
              <li>La fiche indique la date, la <strong>source</strong> (« Questionnaire de découverte » ou « Message court »), le profil (Particulier ou Professionnel), l'e-mail, le téléphone, la date du consentement, puis toutes les <strong>réponses</strong>.</li>
              <li>L'e-mail et le téléphone sont cliquables pour écrire ou appeler.</li>
              <li>Au-delà de 25 demandes, « Plus anciennes → » affiche la page suivante.</li>
            </ul>
          </div>
        </div>

        <div class="aide-etape" style="--c: var(--taupe)">
          <div class="aide-num"><BaseIcon name="BuildingOffice2Icon" class="aide-icone" /></div>
          <div>
            <h3>Projets et entreprises</h3>
            <p>Un <strong>projet</strong> relie un client aux entreprises qui y travaillent, des études à la réception.</p>
            <ol class="aide-parcours">
              <li><strong>Entreprises</strong> → « Nouvelle entreprise » : type, métier, contacts, assurance décennale. Le premier contact est le contact principal.</li>
              <li><strong>Projets</strong> → « Nouveau projet » : choisissez un client déjà créé, la phase et l'adresse.</li>
              <li>Dans le projet, <strong>« Ajouter une entreprise »</strong> : l'entreprise et le lot qui lui est confié.</li>
            </ol>
            <ul>
              <li><strong>Assurance</strong> : une alerte s'affiche si la décennale est expirée ou expire dans les 30 jours.</li>
              <li><strong>« Types et métiers »</strong> : ces listes sont à vous. Une entrée déjà utilisée se renomme, elle ne se supprime pas.</li>
              <li><strong>« Archiver »</strong> retire une fiche de la liste sans rien perdre ; « Voir les archives » la retrouve.</li>
              <li>Les projets d'un client apparaissent aussi en bas de sa fiche.</li>
              <li><strong>Accès au portail</strong> : dans la fiche de l'entreprise, « Donner l'accès » à côté d'un contact lui envoie une invitation, valable 7 jours. Il choisit son mot de passe, que vous ne connaissez jamais. « Couper l'accès » le déconnecte tout de suite.</li>
              <li><strong>Ce que voit l'entreprise</strong> : le nom, l'adresse et son lot pour les projets où elle travaille, et ses propres documents. Jamais le nom du client, les autres entreprises, ni vos commentaires.</li>
              <li>Ces entreprises sont payées par vos clients. Vos propres achats restent dans <strong>Fournisseurs</strong>.</li>
            </ul>
          </div>
        </div>

        <div class="aide-etape" style="--c: var(--vert)">
          <div class="aide-num"><BaseIcon name="DocumentDuplicateIcon" class="aide-icone" /></div>
          <div>
            <h3>Documents et circuits</h3>
            <p>Les devis et factures des entreprises, CCTP, plans… rangés dans leur projet, avec toutes leurs versions. L'écran <strong>Documents</strong> montre ce qui vous attend, ce qui attend les autres et ce qui est terminé.</p>
            <ol class="aide-parcours">
              <li><strong>« Déposer un document »</strong> : le projet, le type, l'entreprise s'il y en a une, puis le fichier. Le document suit alors le circuit de son type.</li>
              <li>Quand c'est à vous : <strong>« Accepter »</strong> ou <strong>« Refuser »</strong>, avec un motif.</li>
              <li>Quand c'est au client : un e-mail le prévient, et il répond lui-même dans son portail, menu « Documents ». S'il n'y a pas accès, la page du document le dit : <strong>« Donner l'accès et prévenir »</strong>.</li>
              <li>Quand c'est à l'entreprise : un e-mail la prévient, et elle répond ou dépose elle-même dans son portail. Sans accès au portail, prévenez-la vous-même, puis saisissez sa réponse avec <strong>« Saisir son accord »</strong> ou « Saisir son refus ».</li>
              <li>Après un refus : <strong>« Demander une nouvelle version »</strong> ouvre un second tour, ou « Abandonner » arrête le circuit. Si le document vient de l'entreprise, vous lui écrivez un message : il reprend le motif du refus, à relire avant d'envoyer.</li>
              <li>Quand le client a accepté : <strong>« Transmettre à l'entreprise »</strong> lui donne le bon pour accord (ou la facture validée), avec vos modalités.</li>
            </ol>
            <ul>
              <li><strong>Ce que voit le client</strong> : seulement les documents arrivés à son étape, dans la version transmise. Jamais vos étapes, ni vos commentaires.</li>
              <li><strong>Ses réponses</strong> vous arrivent par e-mail, et le document avance tout seul. Il n'y a pas de relance automatique : « Renvoyer l'e-mail » le prévient à nouveau.</li>
              <li><strong>Changer le circuit en cours de route</strong> : « Ajouter une étape », « Modifier » ou « Retirer » sur les étapes à venir. Une raison est demandée, et seul ce document change.</li>
              <li><strong>Nouvelle version</strong> : les validations déjà données sont à redemander, car elles portaient sur l'ancien fichier.</li>
              <li><strong>« Types et circuits »</strong> (écran Documents) : vos types de documents et leurs étapes habituelles. Un type sans étape est seulement classé.</li>
              <li>Une étape faite ne se modifie plus et un document ne se supprime pas : l'historique garde qui a fait quoi, et quand.</li>
            </ul>
          </div>
        </div>

        <div class="aide-etape" style="--c: var(--anthracite)">
          <div class="aide-num"><BaseIcon name="DocumentTextIcon" class="aide-icone" /></div>
          <div>
            <h3>Clients, devis et factures</h3>
            <p>Le parcours habituel, dans le menu « Ventes » :</p>
            <ol class="aide-parcours">
              <li><strong>Clients</strong> → « Nouveau client » : la fiche du client (nom, e-mail, adresse).</li>
              <li><strong>Devis</strong> → « Nouveau devis » : le client, les lignes (reprises des Articles ou saisies), puis « Envoyer par email » ou « Marquer comme envoyé ».</li>
              <li>Vos prestations sont déjà dans <strong>Articles</strong>. Le prix proposé est un point de départ : ajustez-le dans chaque devis. Un prix à 0 € est à définir.</li>
              <li>La réserve imprimée sur les devis, la mention de TVA et le bas de page se changent dans <strong>« Mentions des devis »</strong> (menu de gauche), bouton « Paramètres » de la carte du même nom. Un champ vidé ne s'imprime plus.</li>
              <li>Devis accepté → <strong>« Convertir en facture »</strong> : la facture reprend tout le devis.</li>
              <li><strong>Factures</strong> → « Envoyer par email », puis <strong>« Enregistrer un paiement »</strong> à réception du règlement.</li>
            </ol>
          </div>
        </div>

        <div class="aide-etape" style="--c: var(--bleu)">
          <div class="aide-num"><BaseIcon name="KeyIcon" class="aide-icone" /></div>
          <div>
            <h3>Donner accès à l'espace client</h3>
            <p>L'espace client est le site où votre client retrouve ses devis, factures et paiements, à vos couleurs. Il a sa propre adresse et sa propre connexion : le client ne voit jamais le back-office.</p>
            <ol class="aide-parcours">
              <li><strong>Clients</strong> → ouvrez la fiche du client → « Modifier ». Son <strong>e-mail</strong> doit être rempli : c'est son identifiant.</li>
              <li>Dans « Accès au portail », activez l'interrupteur, puis choisissez un <strong>mot de passe provisoire</strong> (8 caractères au moins) et enregistrez.</li>
              <li>Copiez l'<strong>« URL de connexion au portail client »</strong> affichée sur la fiche et envoyez-la au client par e-mail.</li>
              <li>Donnez-lui le mot de passe provisoire <strong>à part</strong> (de vive voix, par téléphone), jamais dans le même e-mail. Il le remplace par le sien dans « Paramètres », une fois connecté.</li>
            </ol>
            <p>Les liens des devis et factures que vous envoyez par e-mail mènent aussi à l'espace client ; ils s'ouvrent sans mot de passe (lien personnel).</p>
            <p>Quand vous envoyez un devis, le client peut y répondre dans son espace : encadré <strong>« Votre réponse »</strong>, boutons « Accepter le devis » ou « Refuser le devis ». Vous recevez alors une notification, et le statut du devis change dans « Devis ».</p>
          </div>
        </div>
      </section>

      <!-- 4. Les e-mails -->
      <section :id="SOMMAIRE[3].id" class="aide-partie">
        <h2 class="aide-h2"><span>4</span>{{ SOMMAIRE[3].titre }}</h2>
        <p>Ces e-mails partent tout seuls, sans action de votre part. Les notifications « agence » arrivent à l'adresse de l'agence enregistrée sur le serveur.</p>
        <table class="aide-table aide-mails">
          <thead><tr><th>Quand</th><th>Le visiteur reçoit</th><th>L'agence reçoit</th></tr></thead>
          <tbody>
            <tr>
              <td>Une demande arrive du site</td>
              <td>« Votre demande a bien été reçue », avec le récapitulatif de son message et la liste de ses fichiers (précisant que ce n'est ni un devis ni un engagement).</td>
              <td>« Nouvelle demande », avec ses coordonnées, son message et ses <strong>fichiers en pièces jointes</strong>. « Répondre » lui écrit directement.</td>
            </tr>
            <tr>
              <td>Un visiteur réserve un rendez-vous</td>
              <td>La confirmation, le fichier à ajouter à son agenda et le lien pour annuler ou choisir un autre créneau.</td>
              <td>« Nouveau rendez-vous », avec ses coordonnées et le fichier agenda.</td>
            </tr>
            <tr>
              <td>Le visiteur annule (lien de l'e-mail)</td>
              <td>La confirmation d'annulation et le lien pour choisir un autre créneau.</td>
              <td>« Rendez-vous annulé » : le créneau est de nouveau proposé sur le site.</td>
            </tr>
            <tr>
              <td>Vous annulez (écran Rendez-vous)</td>
              <td>« L'agence a annulé votre rendez-vous », avec le lien pour choisir un autre créneau.</td>
              <td>—</td>
            </tr>
            <tr>
              <td>Avant le rendez-vous</td>
              <td v-if="reglages.rappel_heures">Un rappel, {{ reglages.rappel_heures }} heure{{ reglages.rappel_heures > 1 ? 's' : '' }} avant, avec le lien pour annuler.</td>
              <td v-else-if="reglages.charge">Aucun rappel pour l'instant : il n'est pas activé.</td>
              <td v-else>…</td>
              <td>—</td>
            </tr>
          </tbody>
        </table>
        <div class="aide-encadre aide-savoir">
          <h3>Bon à savoir</h3>
          <ul>
            <li>Pour un rendez-vous en présentiel, les e-mails précisent que <strong>le lieu sera défini avec l'agence</strong> : c'est à vous de le communiquer au visiteur.</li>
            <li>N'ouvrez les pièces jointes d'un inconnu qu'avec un antivirus à jour : le site vérifie leur format, pas leur contenu.</li>
            <li>Les lignes sur les rendez-vous ne servent que si la réservation en ligne est remise sur le site.</li>
            <li>Si l'envoi d'une demande échoue, le visiteur en est averti à l'écran et invité à réessayer ou à vous appeler.</li>
            <li>Les devis et factures envoyés par « Envoyer par email » partent du logiciel lui-même, pas de ces e-mails automatiques.</li>
          </ul>
        </div>
      </section>

      <!-- 5. Questions fréquentes -->
      <section :id="SOMMAIRE[4].id" class="aide-partie">
        <h2 class="aide-h2"><span>5</span>{{ SOMMAIRE[4].titre }}</h2>
        <dl class="aide-faq">
          <dt>Je ne vois pas une demande envoyée depuis le site.</dt>
          <dd>Elle est dans la boîte e-mail de l'agence, pas dans « Demandes ». Regardez aussi dans les courriers indésirables.</dd>
          <dt>Je veux changer l'heure d'un créneau.</dt>
          <dd>S'il est libre : « Supprimer », puis ouvrez-en un nouveau. S'il est réservé : prévenez d'abord le visiteur, ou annulez le rendez-vous (il reçoit un e-mail avec le lien pour en choisir un autre).</dd>
          <dt>Un visiteur veut déplacer son rendez-vous.</dt>
          <dd>Il utilise le lien de son e-mail de confirmation : il annule, puis choisit un autre créneau.</dd>
          <dt>Une demande n'a plus la pastille « Nouvelle ».</dt>
          <dd>Elle a déjà été ouverte une fois. Elle reste dans la liste, rien n'est supprimé.</dd>
          <dt>Certains mots sont en anglais.</dt>
          <dd>Le logiciel n'est pas traduit à 100 % : quelques phrases peuvent rester en anglais. Rien d'anormal.</dd>
          <dt>Un client n'arrive pas à se connecter à son espace.</dt>
          <dd>Vérifiez sur sa fiche que l'accès au portail est activé et que l'e-mail est le bon. Après plusieurs essais ratés d'affilée, l'espace client le fait patienter une minute. S'il a oublié son mot de passe : donnez-lui-en un nouveau provisoire depuis sa fiche (le lien « Mot de passe oublié ? » de l'espace client marche aussi, mais son e-mail est pour l'instant en anglais).</dd>
          <dt>J'ai oublié un mot de passe, ou l'accès est bloqué.</dt>
          <dd>Après 5 erreurs, attendez 30 minutes. Pour un mot de passe oublié, utilisez le contact ci-dessous.</dd>
        </dl>
      </section>

      <div class="aide-contact">
        <span>En cas de souci</span>
        <strong v-if="reglages.contact">{{ reglages.contact }}</strong>
        <strong v-else-if="reglages.charge">Contactez la personne qui a installé votre back-office.</strong>
        <strong v-else>…</strong>
      </div>
    </article>
  </BasePage>
</template>

<script setup>
import { computed, onMounted, reactive } from 'vue'

const props = defineProps({
  client: { type: [Function, Object], required: true },
})

const SOMMAIRE = [
  { id: 'aide-site', titre: 'Le site en bref' },
  { id: 'aide-connexion', titre: 'Se connecter' },
  { id: 'aide-ecrans', titre: 'Les écrans, pas à pas' },
  { id: 'aide-emails', titre: 'Les e-mails automatiques' },
  { id: 'aide-faq', titre: 'Questions fréquentes' },
]

const reglages = reactive({ charge: false, contact: null, rappel_heures: null })

/** L'adresse réelle du back-office, lue dans le navigateur : rien d'écrit en dur. */
const adresse = computed(() => window.location.origin)

function aller(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function imprimer() {
  window.print()
}

onMounted(async () => {
  try {
    const { data } = await props.client.get('/api/v1/aide/reglages')
    reglages.contact = data.contact
    reglages.rappel_heures = data.rappel_heures
  } catch {
    // Le guide reste lisible sans les réglages : on affiche les textes par défaut.
  } finally {
    reglages.charge = true
  }
})
</script>

<style scoped>
/* Charte des fiches pratiques : fond ivoire, cartes blanches à liseré, quel que soit le thème. */
.aide {
  --ivoire: #F5F2EC; --pierre: #D9CCB9; --taupe: #76624F; --gris: #67635B; --anthracite: #49443E;
  --vert: #3F6B4A; --vert-clair: #E3EDE5; --ambre: #8A5714; --ambre-clair: #FBF0DC; --bleu: #156082; --bleu-clair: #E0ECF1;
  max-width: 820px; margin: 0 auto 48px; padding: 36px 32px 40px;
  background: var(--ivoire); color: var(--anthracite);
  font: 16px/1.55 "CZ Montserrat", "Montserrat", system-ui, sans-serif;
}
.aide * { box-sizing: border-box; }
.aide p { margin: 0 0 10px; }
.aide ul, .aide ol { margin: 6px 0 0; padding-left: 20px; }
/* Le thème hôte retire les puces des listes : on les remet. */
.aide ul { list-style: disc; }
.aide ol { list-style: decimal; }
.aide h3 { font-weight: 600; }
.aide li::marker { color: var(--taupe); font-weight: 600; }
.aide li { margin-bottom: 6px; }

.aide-entete { border-bottom: 2px solid var(--bleu); padding-bottom: 16px; margin-bottom: 24px; position: relative; }
.aide-marque { font: 600 13px "CZ JetBrains Mono", "JetBrains Mono", ui-monospace, monospace; letter-spacing: .12em; color: var(--taupe); text-transform: uppercase; }
.aide h1 { margin: 8px 0 6px; font: 600 28px/1.1 "CZ JetBrains Mono", "JetBrains Mono", ui-monospace, monospace; color: var(--bleu); }
.aide h1::first-letter { font-size: 1.7em; line-height: .8; }
.aide-sous-titre { color: var(--gris); max-width: 560px; }
.aide-imprimer {
  position: absolute; top: 0; right: 0; cursor: pointer;
  background: var(--bleu); color: #fff; border: 0;
  font: 600 12px "CZ Montserrat", "Montserrat", system-ui, sans-serif; letter-spacing: .06em; text-transform: uppercase; padding: 8px 14px;
}
.aide-imprimer:hover { background: #104A65; }
.aide-imprimer:focus-visible, .aide-sommaire a:focus-visible { outline: 2px solid var(--bleu); outline-offset: 2px; }

.aide-sommaire { background: #fff; padding: 14px 20px; margin-bottom: 28px; }
.aide-sommaire ol { margin: 0; padding-left: 22px; columns: 2; column-gap: 32px; }
.aide-sommaire a { color: var(--anthracite); font-weight: 600; text-decoration: none; border-bottom: 1px solid var(--pierre); }
.aide-sommaire a:hover { color: var(--bleu); border-color: var(--bleu); }

.aide-partie { margin-bottom: 36px; scroll-margin-top: 80px; }
.aide-h2 { display: flex; align-items: center; gap: 12px; margin: 0 0 14px; font-size: 23px; font-weight: 600; color: var(--bleu); }
.aide-h2 span { width: 36px; height: 36px; background: var(--bleu); color: #fff; display: grid; place-items: center; font-size: 17px; flex: none; }
.aide-h3 { margin: 18px 0 8px; font-size: 18px; color: var(--anthracite); }

.aide-flux { display: flex; align-items: stretch; gap: 8px; margin: 14px 0 18px; flex-wrap: wrap; }
.aide-flux-bloc { flex: 1 1 180px; background: #fff; border-top: 5px solid var(--c); padding: 12px 14px; }
.aide-flux-bloc strong { display: block; color: var(--c); margin-bottom: 2px; }
.aide-flux-bloc span { font-size: 14px; color: var(--gris); }
.aide-flux-fleche { align-self: center; font-size: 22px; color: var(--taupe); }

.aide-table { width: 100%; border-collapse: collapse; background: #fff; overflow: hidden; margin: 10px 0 6px; font-size: 15px; }
.aide-table th { text-align: left; color: var(--anthracite); background: var(--pierre); padding: 8px 12px; font-size: 13px; letter-spacing: .04em; text-transform: uppercase; }
.aide-table td { padding: 9px 12px; border-top: 1px solid var(--ivoire); vertical-align: top; }
.aide-table td:first-child { font-weight: 600; white-space: nowrap; }
.aide-mails td:first-child { white-space: normal; width: 24%; }

.aide-adresse { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; background: var(--bleu); color: #fff; padding: 16px 20px; margin-bottom: 20px; }
.aide-adresse span { font-size: 14px; }
.aide-adresse strong { font: 600 19px "CZ JetBrains Mono", "JetBrains Mono", ui-monospace, monospace; letter-spacing: .02em; word-break: break-all; }

.aide-etape { display: grid; grid-template-columns: 52px 1fr; gap: 16px; background: #fff; padding: 20px; margin-bottom: 16px; border-left: 6px solid var(--c); }
.aide-num { width: 52px; height: 52px; background: var(--c); color: #fff; display: grid; place-items: center; font-size: 24px; font-weight: 700; }
.aide-icone { width: 26px; height: 26px; color: #fff; }
.aide-etape h3 { margin: 2px 0 6px; font-size: 19px; color: var(--anthracite); }

.aide-ecran { border: 1px solid var(--pierre); overflow: hidden; margin: 10px 0 12px; max-width: 420px; }
.aide-barre { background: var(--pierre); padding: 6px 10px; font: 12px "CZ JetBrains Mono", "JetBrains Mono", ui-monospace, monospace; color: var(--anthracite); }
.aide-corps { padding: 14px 16px; background: #FCFBF9; }
.aide-titre { font-weight: 600; margin-bottom: 10px; }
.aide-champ { display: flex; justify-content: space-between; gap: 12px; border: 1px solid #cfc8bd; padding: 7px 10px; margin-bottom: 8px; background: #fff; font-size: 14px; }
.aide-champ em { font-style: normal; color: var(--gris); }
.aide-champ b { font-family: "CZ JetBrains Mono", "JetBrains Mono", ui-monospace, monospace; color: var(--c); }
.aide-case { font-size: 14px; margin: 4px 0 10px; }
.aide-bouton { display: inline-block; background: var(--c); color: #fff; font-weight: 600; font-size: 13px; letter-spacing: .06em; text-transform: uppercase; padding: 7px 14px; }
.aide-parcours li { margin-bottom: 8px; }

.aide-encadre { padding: 18px 20px; margin-top: 18px; }
.aide-encadre h3 { margin: 0 0 8px; font-size: 17px; }
.aide-encadre p { margin: 0; }
.aide-savoir { background: var(--ambre-clair); border: 1px solid #ecd3a4; }
.aide-savoir h3 { color: var(--ambre); }
.aide-bientot { background: var(--bleu-clair); border: 1px solid #c5d7e5; }
.aide-bientot h3 { color: var(--bleu); }

.aide-faq { margin: 0; background: #fff; padding: 6px 20px; }
.aide-faq dt { font-weight: 600; padding-top: 14px; }
.aide-faq dd { margin: 4px 0 0; padding-bottom: 14px; border-bottom: 1px solid var(--ivoire); color: var(--anthracite); }
.aide-faq dd:last-child { border-bottom: 0; }

.aide-contact { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; background: var(--vert-clair); border: 1px solid #c3d8c8; border-left: 6px solid var(--vert); padding: 16px 20px; }
.aide-contact span { font-size: 14px; color: var(--vert); font-weight: 600; text-transform: uppercase; letter-spacing: .06em; }
.aide-contact strong { white-space: pre-line; }

@media (max-width: 640px) {
  .aide { padding: 24px 16px; }
  .aide-imprimer { position: static; margin-top: 10px; }
  .aide-sommaire ol { columns: 1; }
  .aide-etape { grid-template-columns: 1fr; }
  .aide-table td:first-child { white-space: normal; }
}
</style>

<style>
/* Impression : seul le guide sort, sans le menu ni l'en-tête du back-office. */
@media print {
  body * { visibility: hidden; }
  .aide, .aide * { visibility: visible; }
  .aide { position: absolute; inset: 0 auto auto 0; width: 100%; max-width: none; margin: 0; padding: 0; background: #fff; font-size: 12.5px; }
  .aide-imprimer, .aide-sommaire { display: none; }
  .aide-etape, .aide-encadre, .aide-table tr, .aide-faq dt, .aide-faq dd, .aide-contact { break-inside: avoid; }
  .aide-partie { break-before: auto; }
  .aide * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
}
</style>
