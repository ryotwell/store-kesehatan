<?php

namespace App\Filament\Resources\Categories\Schemas;

use App\Models\Category;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Components\Utilities\Get;
use Filament\Schemas\Components\Utilities\Set;
use Filament\Schemas\Schema;
use Illuminate\Support\Str;

class CategoryForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')
                    ->required()
                    ->maxLength(255)
                    ->live(onBlur: true)
                    ->afterStateUpdated(function (Get $get, Set $set, ?string $old, ?string $state, ?string $operation) {
                        if (($get('slug') ?? '') !== Str::slug($old)) {
                            return;
                        }

                        if ($operation === 'edit') {
                            return;
                        }

                        $set('slug', Str::slug($state));
                    }),

                TextInput::make('slug')
                    ->maxLength(255)
                    ->readOnly()
                    ->unique(Category::class, 'slug', ignoreRecord: true)
                    ->placeholder('category-name')
                    ->hint('Di generate otomatis oleh sistem dari name'),

                // short_description
                TextInput::make('short_description')
                    ->required()
                    ->maxLength(255),
            ]);
    }
}
