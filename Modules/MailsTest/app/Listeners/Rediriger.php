<?php

declare(strict_types=1);

namespace Modules\MailsTest\Listeners;

use Illuminate\Mail\Events\MessageSending;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Symfony\Component\Mime\Address;
use Throwable;

/**
 * Mode test : l'e-mail part vers une seule boîte. L'objet dit à qui il était destiné,
 * et le nom du destinataire rappelle son adresse. Texte et liens ne changent pas.
 */
final class Rediriger
{
    /** Étiquette => table et colonne où chercher l'adresse. La première trouvée l'emporte. */
    private const QUI = [
        'ENTREPRISE' => ['bpr_contacts', 'email'],
        'CLIENT' => ['customers', 'email'],
        'AGENCE' => ['users', 'email'],
    ];

    public function handle(MessageSending $envoi): void
    {
        $boite = (string) config('mailstest.vers');
        if ($boite === '') {
            return;
        }

        $message = $envoi->message;
        $adresses = array_map(
            fn (Address $a): string => $a->getAddress(),
            [...$message->getTo(), ...$message->getCc(), ...$message->getBcc()],
        );
        $etiquettes = array_unique(array_map(fn (string $a): string => $this->etiquette($a, $boite), $adresses));

        // Une boîte mal écrite fait échouer l'envoi : rien ne part ailleurs par erreur.
        $message->to(new Address($boite, 'pour '.implode(', ', $adresses)));
        $message->getHeaders()->remove('Cc');
        $message->getHeaders()->remove('Bcc');
        $message->subject('['.implode('+', $etiquettes).'] '.$message->getSubject());
    }

    private function etiquette(string $adresse, string $boite): string
    {
        $adresse = mb_strtolower($adresse);
        try {
            foreach (self::QUI as $etiquette => [$table, $colonne]) {
                if (Schema::hasTable($table) && DB::table($table)->whereRaw("lower({$colonne}) = ?", [$adresse])->exists()) {
                    return $etiquette;
                }
            }
        } catch (Throwable $e) {
            report($e); // L'étiquette manque, l'e-mail reste redirigé.
        }

        return $adresse === mb_strtolower($boite) ? 'AGENCE' : 'AUTRE';
    }
}
