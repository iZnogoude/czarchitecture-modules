<?php

declare(strict_types=1);

namespace Modules\MailsTest\Providers;

use Illuminate\Contracts\Events\Dispatcher;
use Illuminate\Mail\Events\MessageSending;
use InvoiceShelf\Modules\Support\ModuleServiceProvider;
use Modules\MailsTest\Listeners\Rediriger;

/** Un seul écouteur, sur chaque e-mail qui part : ni route, ni table, ni écran. */
class MailsTestServiceProvider extends ModuleServiceProvider
{
    protected string $name = 'MailsTest';

    protected string $nameLower = 'mailstest';

    public function boot(): void
    {
        parent::boot();

        $this->app->make(Dispatcher::class)->listen(MessageSending::class, Rediriger::class);
    }
}
