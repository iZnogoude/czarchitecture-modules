<?php

return [
    /*
     * Check applied to a contractor's registration number: 'free' (any text) or
     * 'siret' (France: 14 digits and their check digit).
     */
    'registration' => env('BUILDING_PROJECTS_REGISTRATION', 'free'),

    /* Days before its end date from which an insurance is shown as expiring. */
    'insurance_warning_days' => (int) env('BUILDING_PROJECTS_INSURANCE_WARNING_DAYS', 30),

    /* Private disk (config/filesystems.php) for the documents. Never a public one. */
    'disk' => env('BUILDING_PROJECTS_DISK', 'local'),

    /* Colour of the button in the emails, as #rrggbb. */
    'mail_color' => env('BUILDING_PROJECTS_MAIL_COLOR', '#1f2937'),

    /* Files each contact of a contractor can send per day from their portal. */
    'deposits_per_day' => (int) env('BUILDING_PROJECTS_DEPOSITS_PER_DAY', 30),

    /* Largest file, in MB. PHP and the web server have their own limits too. */
    'max_file_mb' => (int) env('BUILDING_PROJECTS_MAX_FILE_MB', 50),
];
