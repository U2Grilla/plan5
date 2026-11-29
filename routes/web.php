<?php

use Inertia\Inertia;

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DashboardController;

Route::get('/', function () {
    return redirect()->route('dashboard.index');
});
// TODO Add auth middleware to the dashboard route
Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard.index');
Route::get('/test', function () {
    return Inertia::render('admin/TestPage');
})->name('test.index');