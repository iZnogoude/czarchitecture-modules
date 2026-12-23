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

    /* Largest file, in MB. PHP and the web server have their own limits too. */
    'max_file_mb' => (int) env('BUILDING_PROJECTS_MAX_FILE_MB', 50),
];
