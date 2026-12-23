<?php

namespace Modules\BuildingProjects\Rules;

use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Http\UploadedFile;
use Modules\BuildingProjects\Services\FileStore;

/**
 * Size, extension and content. A browser opens PDFs and images by itself, so their
 * content must match; the others are only ever downloaded, but may not hide a web page.
 */
final class AcceptedFile implements ValidationRule
{
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        if (! $value instanceof UploadedFile) {
            $fail('invalid');

            return;
        }
        if (! $value->isValid()) {
            $fail(in_array($value->getError(), [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true) ? 'file_too_big' : 'network');

            return;
        }
        if ($value->getSize() > (int) config('buildingprojects.max_file_mb') * 1024 * 1024) {
            $fail('file_too_big');

            return;
        }

        $extension = strtolower($value->getClientOriginalExtension());
        $content = (string) $value->getMimeType();
        $accepted = isset(FileStore::TYPES[$extension]) && $value->getSize() > 0 && (in_array($extension, FileStore::SHOWN, true)
            ? $content === FileStore::TYPES[$extension]
            : ! preg_match('/html|xml$|svg|php|javascript|executable|x-dosexec|shellscript/', $content));

        if (! $accepted) {
            $fail($value->getSize() > 0 ? 'file_type' : 'file_empty');
        }
    }
}
