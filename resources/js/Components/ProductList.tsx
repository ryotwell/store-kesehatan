"use client";

import { Heart, ShoppingCart, TrendingDown } from "lucide-react";

import { cn } from "@/lib/utils";

import { AspectRatio } from "@/Components/ui/aspect-ratio";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import { Card, CardContent } from "@/Components/ui/card";
import { Price, PriceValue } from "@/Components/Blocks/Price";
import { usePage } from "@inertiajs/react";

interface ProductItem {
    id: string;
    name: string;
    image: string;
    price: number;
    originalPrice?: number;
    inStock: boolean;
    priceDrop?: boolean;
}

const DEFAULT_ITEMS: ProductItem[] = [
    {
        id: "1",
        name: "Automatic Blood Pressure Monitor",
        image: "/product-bp-monitor.png",
        price: 1250000,
        originalPrice: 1500000,
        inStock: true,
        priceDrop: true,
    },
    {
        id: "2",
        name: "KN95 Protective Masks (50pcs)",
        image: "/product-masks.png",
        price: 150000,
        inStock: true,
    },
    {
        id: "3",
        name: "Premium Omega-3 Fish Oil",
        image: "/product-omega3.png",
        price: 450000,
        originalPrice: 600000,
        inStock: true,
        priceDrop: true,
    },
    {
        id: "4",
        name: "Digital Infrared Thermometer",
        image: "/product-thermometer.png",
        price: 350000,
        inStock: true,
    },
    {
        id: "5",
        name: "First Aid Kit - Premium",
        image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&q=80&w=1000",
        price: 750000,
        inStock: true,
    },
    {
        id: "6",
        name: "Daily Multivitamins",
        image: "https://images.unsplash.com/photo-1577401239170-897942555fb3?auto=format&fit=crop&q=80&w=1000",
        price: 250000,
        inStock: true,
    },
];

interface ProductListProps {
    items?: ProductItem[];
    className?: string;
}

const ProductList = ({ className }: ProductListProps) => {
    const { highlightProducts } = usePage().props;

    return (
        <section className={cn("py-16 md:py-24", className)}>
            <div className="container">
                {/* Header */}
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                            Featured Products
                        </h2>
                        <p className="mt-1 text-muted-foreground">
                            Explore our latest collection
                        </p>
                    </div>
                    <Button variant="outline">
                        View All
                    </Button>
                </div>

                {/* Grid */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {highlightProducts.map((item) => (
                        <Card key={item.id} className="group gap-0 overflow-hidden p-0">
                            <div className="relative">
                                <AspectRatio ratio={1} className="bg-muted">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className={cn(
                                            "size-full object-cover",
                                            !item.inStock && "opacity-50",
                                        )}
                                    />
                                </AspectRatio>

                                {/* Badges */}
                                {/* <div className="absolute left-3 top-3 flex flex-col gap-2">
                                    {item.priceDrop && (
                                        <Badge className="bg-emerald-600 hover:bg-emerald-600">
                                            <TrendingDown className="mr-1 size-3" />
                                            Price Drop
                                        </Badge>
                                    )}
                                    {!item.inStock && (
                                        <Badge variant="secondary">Out of Stock</Badge>
                                    )}
                                </div> */}

                                {/* Wishlist Button */}
                                <Button
                                    variant="secondary"
                                    size="icon"
                                    className="absolute right-3 top-3 opacity-0 transition-opacity group-hover:opacity-100"
                                >
                                    <Heart className="size-4" />
                                </Button>
                            </div>

                            <CardContent className="p-4">
                                <h3 className="font-medium leading-tight">{item.name}</h3>
                                <div className="mt-2 text-lg font-semibold">
                                    <Price onSale={!!item.price}>
                                        {/* {item.price && (
                                            <PriceValue
                                                price={item.price}
                                                variant="regular"
                                                currency="IDR"
                                            />
                                        )} */}
                                        <PriceValue
                                            price={item.price}
                                            variant={item.price ? "sale" : "regular"}
                                            className="text-lg font-semibold"
                                            currency="IDR"
                                        />
                                    </Price>
                                </div>
                                <Button
                                    className="mt-4 w-full"
                                    disabled={!item.inStock}
                                    variant={item.inStock ? "default" : "secondary"}
                                >
                                    {item.inStock ? (
                                        <>
                                            <ShoppingCart className="mr-2 size-4" />
                                            Add to Cart
                                        </>
                                    ) : (
                                        "Notify When Available"
                                    )}
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export { ProductList };
