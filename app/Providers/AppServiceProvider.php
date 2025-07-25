<?php

namespace App\Providers;

use App\Contracts\AttributeInterface;
use App\Contracts\AuthInterface;
use App\Contracts\CategoryInterface;
use App\Contracts\TrademarkInterface;
use App\Contracts\UserInterface;
use App\Services\AttributeService;
use App\Services\AuthService;
use App\Services\CategoryService;
use App\Services\TrademarkService;
use App\Services\UserService;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
        $this->app->bind(AuthInterface::class, AuthService::class);
        $this->app->bind(UserInterface::class, UserService::class);
        $this->app->bind(TrademarkInterface::class, TrademarkService::class);
        $this->app->bind(CategoryInterface::class, CategoryService::class);
        $this->app->bind(AttributeInterface::class, AttributeService::class);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
    }
}
