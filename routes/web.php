<?php

use Illuminate\Support\Facades\Route;

Route::get('/robots.txt', function () {
    if (config('app.block_search_engines')) {
        return response("User-agent: *\nDisallow: /\n", 200, [
            'Content-Type' => 'text/plain',
        ]);
    }

    return response("User-agent: *\nDisallow:\n", 200, [
        'Content-Type' => 'text/plain',
    ]);
});
