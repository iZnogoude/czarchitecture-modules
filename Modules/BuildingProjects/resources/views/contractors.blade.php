<!DOCTYPE html>
<html lang="{{ $language }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex, nofollow">
    <title>{{ $company['name'] }}</title>
    <link rel="stylesheet" href="/{{ $company['slug'] }}/customer/contractors/assets/contractors.css?v={{ $version('contractors.css') }}">
    @foreach ($styles as $name => $hash)
        <link rel="stylesheet" href="/modules/styles/{{ $name }}?v={{ $hash }}">
    @endforeach
</head>
<body class="bpr-page @if ($theme) theme-{{ $theme }} @endif">
    <div id="contractors" data-slug="{{ $company['slug'] }}" data-company="{{ $company['name'] }}" data-logo="{{ $logo }}"></div>
    <script type="module" src="/{{ $company['slug'] }}/customer/contractors/assets/contractors.js?v={{ $version('contractors.js') }}"></script>
</body>
</html>
