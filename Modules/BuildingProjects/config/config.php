<?php

return [
    /*
     * Check applied to a contractor's registration number: 'free' (any text) or
     * 'siret' (France: 14 digits and their check digit).
     */
    'registration' => env('BUILDING_PROJECTS_REGISTRATION', 'free'),

    /* Days before its end date from which an insurance is shown as expiring. */
    'insurance_warning_days' => (int) env('BUILDING_PROJECTS_INSURANCE_WARNING_DAYS', 30),
];
