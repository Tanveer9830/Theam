<?php

use Atyro\Installer\Http\Controllers\CatalogController;
use Illuminate\Support\Facades\Route;

Route::middleware('throttle:60,1')->group(function (): void {
    Route::get('/plugins', [CatalogController::class, 'search']);
    Route::get('/plugins/{project}/versions', [CatalogController::class, 'versions'])
        ->where('project', '[A-Za-z0-9_-]{1,64}');
});
