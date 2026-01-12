<?php

namespace App\Http\Middleware;

use App\Http\Resources\ProductResource;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user(),
            ],

            'appName' => config('app.name'),
            'appLogo' => config('app.logo'),

            // where in
            'highlightCategories' => collect(Category::whereIn('slug', ['vitamins-supplements', 'medical-devices', 'personal-care', 'first-aid'])->get())->keyBy('slug'),

            'heroProducts' => ProductResource::collection(Product::with('category')->limit(4)->get()),
            'highlightProducts' => ProductResource::collection(Product::with('category')->limit(6)->latest()->get()),
        ];
    }
}
