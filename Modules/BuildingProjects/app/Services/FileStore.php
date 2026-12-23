<?php

namespace Modules\BuildingProjects\Services;

use Illuminate\Contracts\Filesystem\Filesystem;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use RuntimeException;
use Symfony\Component\HttpFoundation\StreamedResponse;

/**
 * Files of the documents, on a private disk: no public address, only the module's
 * routes give them, once the member's rights are checked.
 */
final class FileStore
{
    public const FOLDER = 'building-projects';

    /** Accepted extensions, and the type each is served as. SVG and HTML stay out: they can run code. */
    public const TYPES = [
        'pdf' => 'application/pdf',
        'jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'png' => 'image/png', 'webp' => 'image/webp', 'heic' => 'image/heic',
        'doc' => 'application/msword', 'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'xls' => 'application/vnd.ms-excel', 'xlsx' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'odt' => 'application/vnd.oasis.opendocument.text', 'ods' => 'application/vnd.oasis.opendocument.spreadsheet',
        'dwg' => 'image/vnd.dwg', 'dxf' => 'image/vnd.dxf',
    ];

    /** Accepted from the contractors' portal. */
    public const FROM_OUTSIDE = ['pdf', 'jpg', 'jpeg', 'png'];

    /** Types a browser shows by itself; their content must really be of that type. */
    public const SHOWN = ['pdf', 'jpg', 'jpeg', 'png', 'webp'];

    /** @return array{file_name: string, path: string, size: int, sha256: string} */
    public function put(int $company, UploadedFile $file): array
    {
        $extension = strtolower($file->getClientOriginalExtension());
        $path = $file->storeAs(self::FOLDER.'/'.$company, Str::random(40).'.'.$extension, ['disk' => $this->diskName()]);
        if ($path === false) {
            throw new RuntimeException('The file could not be stored.');
        }

        $name = trim((string) preg_replace('/[\p{C}\/\\\\]+/u', ' ', $file->getClientOriginalName()));

        return [
            'file_name' => mb_strlen($name) > 200 ? mb_substr($name, 0, 190).'.'.$extension : ($name !== '' ? $name : 'document.'.$extension),
            'path' => $path,
            'size' => (int) $file->getSize(),
            'sha256' => (string) hash_file('sha256', $file->getRealPath()),
        ];
    }

    public function delete(string $path): void
    {
        $this->disk()->delete($path);
    }

    public function deleteAll(): void
    {
        $this->disk()->deleteDirectory(self::FOLDER);
    }

    /** How the screens can show the file: its extension, or null. */
    public static function shown(string $path): ?string
    {
        $extension = pathinfo($path, PATHINFO_EXTENSION);

        return in_array($extension, self::SHOWN, true) ? $extension : null;
    }

    public function response(string $path, string $name): StreamedResponse
    {
        abort_unless($this->disk()->exists($path), 404);
        $extension = pathinfo($path, PATHINFO_EXTENSION);

        return Storage::disk($this->diskName())->response($path, $name, [
            'Content-Type' => self::TYPES[$extension] ?? 'application/octet-stream',
            'X-Content-Type-Options' => 'nosniff',
            'Cache-Control' => 'private, no-store',
        ], in_array($extension, self::SHOWN, true) ? 'inline' : 'attachment');
    }

    private function disk(): Filesystem
    {
        return Storage::disk($this->diskName());
    }

    private function diskName(): string
    {
        return (string) config('buildingprojects.disk');
    }
}
