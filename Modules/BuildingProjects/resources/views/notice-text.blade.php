{!! __('buildingprojects::mail.hello') !!}

@foreach ($lines as $line)
{!! $line !!}

@endforeach
@if ($quote)
{!! $quote !!}

@endif
{!! $button !!} : {!! $url !!}

@if ($passwordUrl)
{!! __('buildingprojects::mail.first_visit') !!} {!! __('buildingprojects::mail.choose_password') !!} : {!! $passwordUrl !!}

@endif
{!! $company !!}
