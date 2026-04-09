<?php

use App\Http\Controllers\Authentication\Authentication;
use App\Http\Controllers\Authorization\Authorization;
use App\Http\Controllers\Files\Files;
use Illuminate\Support\Facades\Route;

// Rotas públicas (sem middleware)
Route::prefix('/api')->group(function () {
    Route::post('/register', [Authentication::class, 'SignUp']);
    Route::post('/login', [Authentication::class, 'SignIn']);
});

// Rotas protegidas pelo middleware
Route::prefix('/api')->middleware('authorization')->group(function () {
    Route::get('/sync', [Authorization::class, 'sync']);
    Route::get('/revoke', [Authorization::class, 'revoke']);

    Route::prefix('/files')->group(function () {
        Route::get('/', [Files::class, 'getFilesList']);
        Route::post('/', [Files::class, 'AddFile']);

        Route::get('/{id}/', [Files::class, 'fetchFile']);
        Route::put('/{id}/', [Files::class, 'updateFile']);
        Route::delete('/{id}/', [Files::class, 'deleteFile']);
    });
});