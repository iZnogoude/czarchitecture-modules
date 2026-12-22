@php
    use Modules\Charte\Support\Charte;
    use Modules\Charte\Support\Documents;

    $textes = Documents::textes((int) $estimate->company_id);
    $symbole = $estimate->customer->currency->symbol ?? '€';
    $euros = fn ($centimes) => Documents::montant($centimes, $symbole);
    $police = fn (string $fichier) => module_path('Charte', "resources/fonts/pdf/{$fichier}.ttf");

    // Logo de la société, sinon celui du portail (déposé par charte:appliquer).
    $image = $logo;
    if (! $image) {
        $portail = app(\InvoiceShelf\Modules\Contracts\Host\SettingsStore::class)
            ->getCompany((int) $estimate->company_id, Charte::REGLAGE_LOGO);
        $image = $portail ? \Illuminate\Support\Facades\Storage::disk('public')->path($portail) : null;
    }
    $image = $image && is_file($image) ? $image : null;

    $lignesTaxes = $estimate->tax_per_item === 'YES' ? $taxes : $estimate->taxes;
    $avecTaxes = $lignesTaxes->isNotEmpty();
    $remiseParLigne = $estimate->discount_per_item === 'YES';
    // Lignes d'adresse laissées vides par l'agence ou le client.
    $adresse = fn ($html) => preg_replace('#<p>[\s\x{00A0}]*</p>#u', '', (string) $html);
@endphp
<!DOCTYPE html>
<html lang="fr">
<head>
    <title>Devis {{ $estimate->estimate_number }}</title>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <style type="text/css">
        @font-face { font-family: "CZ Texte"; font-weight: normal; font-style: normal; src: url("{{ $police('montserrat-400') }}") format("truetype"); }
        @font-face { font-family: "CZ Texte"; font-weight: bold; font-style: normal; src: url("{{ $police('montserrat-600') }}") format("truetype"); }
        @font-face { font-family: "CZ Mono"; font-weight: normal; font-style: normal; src: url("{{ $police('jetbrains-mono-400') }}") format("truetype"); }
        @font-face { font-family: "CZ Mono"; font-weight: bold; font-style: normal; src: url("{{ $police('jetbrains-mono-600') }}") format("truetype"); }

        @page { margin: 15mm 16mm 25mm 30mm; }
        body { margin: 0; font-family: "CZ Texte", "DejaVu Sans", sans-serif; font-size: 9pt; line-height: 1.4; color: #000; }
        table { width: 100%; border-collapse: collapse; }
        td, th { padding: 0; vertical-align: top; text-align: left; font-weight: normal; }
        p, h1, h2, h3 { margin: 0; font-weight: normal; }

        /* Répétés sur chaque page (position fixe, placés en tête du corps). */
        .bande { position: fixed; top: -15mm; left: -30mm; width: 16mm; height: 297mm; }
        .pied { position: fixed; bottom: -17mm; left: 0; right: 0; height: 12mm; border-top: 0.5pt solid #D9CCB9; padding-top: 2mm; font-size: 6.8pt; line-height: 1.4; color: #77736B; }
        .page { text-align: right; width: 18mm; font-family: "CZ Mono"; }
        .page:after { content: counter(page); }

        .logo { height: 30mm; }
        .nom { font-size: 14pt; color: #49443E; }
        .titre { font-family: "CZ Mono"; font-size: 25pt; line-height: 1; color: #49443E; text-align: right; }
        .titre span { font-size: 44pt; font-weight: bold; color: #156082; }
        .reperes { width: auto; margin-left: auto; margin-top: 3mm; font-size: 8.5pt; }
        .reperes td { padding: 0.4mm 0 0.4mm 6mm; text-align: right; }

        .etiquette { font-family: "CZ Mono"; font-size: 7pt; letter-spacing: 0.6pt; text-transform: uppercase; color: #77736B; }
        .parties { margin-top: 9mm; }
        .parties h3 { font-size: 10.5pt; font-weight: bold; color: #49443E; margin: 1mm 0 0.5mm; }

        .lignes { margin-top: 10mm; }
        .lignes th { border-bottom: 1pt solid #156082; padding: 0 0 1.6mm 4mm; }
        .lignes td { border-bottom: 0.5pt solid #D9CCB9; padding: 2.6mm 0 2.6mm 4mm; }
        .lignes .debut { padding-left: 0; }
        .lignes tr { page-break-inside: avoid; }
        .nombre { text-align: right; white-space: nowrap; }
        .detail { font-size: 8pt; color: #77736B; }

        .bloc { page-break-inside: avoid; }
        .totaux { width: 82mm; margin-left: auto; margin-top: 4mm; }
        .totaux td { padding: 1.2mm 0; }
        .totaux .final td { border-top: 1pt solid #156082; padding-top: 2.2mm; font-size: 12pt; font-weight: bold; color: #156082; }
        .tva { text-align: right; font-size: 8pt; color: #77736B; margin-top: 1mm; }

        .reserve { margin-top: 8mm; background: #F5F2EC; border-left: 2.5pt solid #156082; padding: 3mm 4mm; page-break-inside: avoid; }
        .notes { margin-top: 7mm; font-size: 8.5pt; }
        .notes p { margin-bottom: 1mm; }
        .accord { margin-top: 9mm; page-break-inside: avoid; }
        .accord .cadre { border: 0.5pt solid #8F7A65; height: 26mm; padding: 2.5mm 3mm; font-size: 8pt; color: #77736B; }
    </style>
</head>
<body>
    <img class="bande" src="{{ Documents::rayures(60, 1123) }}" alt="">
    <div class="pied">
        <table><tr><td>{!! nl2br(e($textes['identite'])) !!}</td><td class="page"></td></tr></table>
    </div>

    <table>
        <tr>
            <td>
                @if ($image)
                    <img class="logo" src="{{ \App\Platform\Pdf\Rendering\ImageUtils::toBase64Src($image) }}" alt="">
                @else
                    <div class="nom">{{ $estimate->company->name }}</div>
                @endif
            </td>
            <td>
                <div class="titre"><span>D</span>evis</div>
                <table class="reperes">
                    <tr><td class="etiquette">Numéro</td><td>{{ $estimate->estimate_number }}</td></tr>
                    <tr><td class="etiquette">Date</td><td>{{ $estimate->formattedEstimateDate }}</td></tr>
                    @if ($estimate->expiry_date)
                        <tr><td class="etiquette">Valable jusqu'au</td><td>{{ $estimate->formattedExpiryDate }}</td></tr>
                    @endif
                    @if ($estimate->reference_number)
                        <tr><td class="etiquette">Référence</td><td>{{ $estimate->reference_number }}</td></tr>
                    @endif
                    @foreach ($documentFields as $champ)
                        @php($valeur = $estimate->getFormattedCustomFieldValueBySlug($champ->slug))
                        @if (filled($valeur))
                            <tr><td class="etiquette">{{ $champ->label }}</td><td>{{ $valeur }}</td></tr>
                        @endif
                    @endforeach
                </table>
            </td>
        </tr>
    </table>

    <table class="parties">
        <tr>
            <td width="50%">
                <div class="etiquette">L'agence</div>
                @if ($company_address)
                    {!! $adresse($company_address) !!}
                @else
                    <h3>{{ $estimate->company->name }}</h3>
                @endif
            </td>
            <td width="50%">
                <div class="etiquette">Client</div>
                @if ($billing_address)
                    {!! $adresse($billing_address) !!}
                @else
                    <h3>{{ $estimate->customer->name }}</h3>
                @endif
                @if ($shipping_address && $shipping_address !== $billing_address)
                    <div class="etiquette" style="margin-top: 3mm">Lieu du projet</div>
                    {!! $adresse($shipping_address) !!}
                @endif
            </td>
        </tr>
    </table>

    <table class="lignes">
        <thead>
            <tr>
                <th class="etiquette debut">Prestation</th>
                @foreach ($customFields as $champ)
                    <th class="etiquette nombre">{{ $champ->label }}</th>
                @endforeach
                <th class="etiquette nombre">Quantité</th>
                <th class="etiquette nombre">Prix unitaire</th>
                @if ($remiseParLigne)
                    <th class="etiquette nombre">Remise</th>
                @endif
                <th class="etiquette nombre">Montant</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($estimate->items as $ligne)
                <tr>
                    <td class="debut">
                        {{ $ligne->name }}
                        @if (filled($ligne->description))
                            <div class="detail">{!! nl2br(e($ligne->description)) !!}</div>
                        @endif
                    </td>
                    @foreach ($customFields as $champ)
                        <td class="nombre">{{ $ligne->getFormattedCustomFieldValueBySlug($champ->slug) }}</td>
                    @endforeach
                    <td class="nombre">{{ Documents::quantite($ligne->quantity, $ligne->unit_name) }}</td>
                    <td class="nombre">{{ $euros($ligne->price) }}</td>
                    @if ($remiseParLigne)
                        <td class="nombre">
                            @if ($ligne->discount_val > 0)
                                {{ $ligne->discount_type === 'percentage' ? Documents::nombre($ligne->discount).' %' : $euros($ligne->discount_val) }}
                            @endif
                        </td>
                    @endif
                    <td class="nombre">{{ $euros($ligne->total) }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>

    <div class="bloc">
        <table class="totaux">
            @if (! $remiseParLigne && $estimate->discount_val > 0)
                <tr><td>Sous-total</td><td class="nombre">{{ $euros($estimate->sub_total) }}</td></tr>
                <tr>
                    <td>Remise{{ $estimate->discount_type === 'percentage' ? ' ('.Documents::nombre($estimate->discount).' %)' : '' }}</td>
                    <td class="nombre">- {{ $euros($estimate->discount_val) }}</td>
                </tr>
            @endif
            @if ($avecTaxes)
                <tr><td>Total HT</td><td class="nombre">{{ $euros($estimate->total - $estimate->tax) }}</td></tr>
                @foreach ($lignesTaxes as $taxe)
                    <tr>
                        <td>{{ $taxe->name }}{{ $taxe->calculation_type === 'fixed' ? '' : ' ('.Documents::nombre($taxe->percent).' %)' }}</td>
                        <td class="nombre">{{ $euros($taxe->amount) }}</td>
                    </tr>
                @endforeach
            @endif
            {{-- Sans taxe : « Total » si la mention de TVA l'explique, sinon le montant est annoncé hors taxes. --}}
            <tr class="final">
                <td>{{ $avecTaxes ? 'Total TTC' : ($textes['mention_tva'] !== '' ? 'Total' : 'Total HT') }}</td>
                <td class="nombre">{{ $euros($estimate->total) }}</td>
            </tr>
        </table>
        @if (! $avecTaxes && $textes['mention_tva'] !== '')
            <div class="tva">{{ $textes['mention_tva'] }}</div>
        @endif
    </div>

    @if ($textes['mention_devis'] !== '')
        <div class="reserve">{!! nl2br(e($textes['mention_devis'])) !!}</div>
    @endif

    @if (filled($notes))
        <div class="notes">{!! $notes !!}</div>
    @endif

    <table class="accord">
        <tr>
            <td width="50%"></td>
            <td width="50%" class="cadre">Bon pour accord<br>Date et signature du client :</td>
        </tr>
    </table>
</body>
</html>
