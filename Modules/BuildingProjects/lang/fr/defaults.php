<?php

return [
    'type' => ['Artisan', "Bureau d'études", 'Contrôle technique', 'Collectivité'],
    'trade' => ['Maçonnerie', 'Charpente', 'Couverture', 'Menuiserie', 'Plomberie', 'Électricité', 'Plâtrerie', 'Peinture', 'Structure'],
    'new_version' => 'Nouvelle version',
    // [label, sent by a contractor, [[step, who acts, action]]]
    'documents' => [
        ["Devis d'entreprise", true, [
            ['Dépôt du devis', 'contractor', 'deposit'],
            ['Visa et transmission au client', 'office', 'decision'],
            ['Accord du client', 'customer', 'decision'],
            ["Envoi du bon pour accord à l'entreprise", 'office', 'task'],
        ]],
        ["Facture d'entreprise", true, [
            ['Dépôt de la facture', 'contractor', 'deposit'],
            ['Visa et transmission au client', 'office', 'decision'],
            ['Validation du client', 'customer', 'decision'],
            ["Retour à l'entreprise", 'office', 'task'],
        ]],
        ['CCTP', false, [
            ['Dépôt du CCTP', 'office', 'deposit'],
            ['Validation du client', 'customer', 'decision'],
        ]],
        ['Plan', false, []],
    ],
];
