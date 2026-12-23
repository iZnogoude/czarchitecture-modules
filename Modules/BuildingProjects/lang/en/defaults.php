<?php

return [
    'type' => ['Contractor', 'Engineering firm', 'Building inspector', 'Public authority'],
    'trade' => ['Masonry', 'Carpentry', 'Roofing', 'Joinery', 'Plumbing', 'Electrical', 'Plastering', 'Painting', 'Structural'],
    'new_version' => 'New version',
    // [label, sent by a contractor, [[step, who acts, action]]]
    'documents' => [
        ['Contractor quote', true, [
            ['Quote received', 'contractor', 'deposit'],
            ['Review and hand over to the customer', 'office', 'decision'],
            ['Customer approval', 'customer', 'decision'],
            ['Send the approval to the contractor', 'office', 'task'],
        ]],
        ['Contractor invoice', true, [
            ['Invoice received', 'contractor', 'deposit'],
            ['Review and hand over to the customer', 'office', 'decision'],
            ['Customer approval', 'customer', 'decision'],
            ['Reply to the contractor', 'office', 'task'],
        ]],
        ['Specifications', false, [
            ['Specifications issued', 'office', 'deposit'],
            ['Customer approval', 'customer', 'decision'],
        ]],
        ['Drawing', false, []],
    ],
];
