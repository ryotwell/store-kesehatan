<?php

namespace App\Filament\Resources\Products\Schemas;

use App\Models\Product;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Components\Grid;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Components\Utilities\Get;
use Filament\Schemas\Components\Utilities\Set;
use Filament\Schemas\Schema;
use Illuminate\Support\Str;

class ProductForm
{
    protected static ?string $model = Product::class;

    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Grid::make(2)->columnSpanFull()->schema([
                    Section::make('Product')->schema([
                        TextInput::make('name')
                            ->required()
                            ->maxLength(255)
                            ->afterStateUpdated(function (Get $get, Set $set, ?string $old, ?string $state, ?string $operation, ?Product $product) {
                                if (($get('slug') ?? '') !== Str::slug($old)) {
                                    return;
                                }

                                if ($operation === 'edit') {
                                    return;
                                }

                                $set('slug', Str::slug($state));
                            }),

                        TextInput::make('slug')
                            ->prefix(config('app.url') . '/products/')
                            ->readOnly()
                            ->maxLength(255)
                            ->placeholder('product-name')
                            ->hint('Di generate otomatis oleh sistem dari name')
                            ->unique(Product::class, 'slug', ignoreRecord: true),

                        // stock
                        TextInput::make('stock')
                            ->required()
                            ->minValue(0)
                            ->default(0)
                            ->numeric(),

                        TextInput::make('price')
                            ->prefix('Rp. ')
                            ->minValue(0)
                            ->required()
                            ->currencyMask(
                                thousandSeparator: '.',
                                decimalSeparator: ',',
                                precision: 0
                            ),

                        // category
                        Select::make('category_id')
                            ->relationship('category', 'name')
                            ->required(),
                    ]),
                    Section::make('Image & Description')->schema([
                        // image
                        FileUpload::make('image')
                            ->disk('public')
                            ->directory('uploads')
                            ->visibility('public')
                            ->required()
                            ->imageEditor()
                            ->image()
                            ->imageAspectRatio('4:4')
                            ->automaticallyCropImagesToAspectRatio()
                            ->automaticallyResizeImagesMode('cover')
                            ->automaticallyResizeImagesToWidth('1024')
                            ->automaticallyResizeImagesToHeight('1024'),
                        // description
                        Textarea::make('description')
                            ->required()
                            ->rows(3),

                    ]),
                ]),


            ]);
    }
}
