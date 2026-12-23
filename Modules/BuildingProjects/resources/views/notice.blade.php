<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{{ $title }}</title></head>
<body style="margin:0;padding:24px 12px;background:#f4f4f2;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#2b2824">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #dddddd"><tr><td style="padding:28px">
<p style="margin:0 0 16px">{{ __('buildingprojects::mail.hello') }}</p>
@foreach ($lines as $line)
<p style="margin:0 0 16px">{{ $line }}</p>
@endforeach
@if ($quote)
<p style="margin:0 0 16px;padding-left:12px;border-left:3px solid #cccccc;white-space:pre-line">{{ $quote }}</p>
@endif
<p style="margin:0 0 20px"><a href="{{ $url }}" style="display:inline-block;padding:12px 20px;background:{{ $color }};color:#ffffff;text-decoration:none">{{ $button }}</a></p>
@if ($passwordUrl)
<p style="margin:0 0 16px">{{ __('buildingprojects::mail.first_visit') }} <a href="{{ $passwordUrl }}" style="color:{{ $color }}">{{ __('buildingprojects::mail.choose_password') }}</a></p>
@endif
<p style="margin:0">{{ $company }}</p>
</td></tr></table>
</td></tr></table>
</body>
</html>
