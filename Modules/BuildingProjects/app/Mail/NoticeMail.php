<?php

namespace Modules\BuildingProjects\Mail;

use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

/** A short email with one button. Texts are keys of lang/{locale}/mail.php. */
final class NoticeMail extends Mailable
{
    /**
     * @param  array{string, array<string, mixed>}  $title
     * @param  list<array{string, array<string, mixed>}>  $lines
     * @param  array{string, string}  $button  text and address
     */
    public function __construct(
        private readonly array $title,
        private readonly array $lines,
        private readonly array $button,
        private readonly string $company,
        private readonly ?string $quote = null,
        private readonly ?string $password = null,
        private readonly ?string $answerTo = null,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: $this->say($this->title), replyTo: $this->answerTo === null ? [] : [$this->answerTo]);
    }

    public function content(): Content
    {
        $color = (string) config('buildingprojects.mail_color');

        return new Content(view: 'buildingprojects::notice', text: 'buildingprojects::notice-text', with: [
            'title' => $this->say($this->title),
            'lines' => array_map($this->say(...), $this->lines),
            'quote' => $this->quote,
            'button' => trans('buildingprojects::mail.'.$this->button[0]),
            'url' => $this->button[1],
            'passwordUrl' => $this->password,
            'company' => $this->company,
            'color' => preg_match('/^#[0-9a-fA-F]{6}$/', $color) === 1 ? $color : '#1f2937',
        ]);
    }

    /** @param  array{string, array<string, mixed>}  $text */
    private function say(array $text): string
    {
        return trans('buildingprojects::mail.'.$text[0], $text[1]);
    }
}
