"use client";

// import { EcommerceFooter1 } from "@/components/ecommerce-footer1";
import { Navbar1 } from "@/Components/navbar1";
import { PageProps } from "@/types";
import { Head } from "@inertiajs/react";
import StorefrontHero2 from "@/Components/StorefrontHero2";
import { ProductList } from "@/Components/ProductList";
import { EcommerceFooter1 } from "@/Components/EcommerceFooter1";

export default function Home({ appName, appLogo, highlightCategories, heroProducts }: PageProps) {
    return (
        <>
            <Head title="Welcome" />

            <div className="px-4 mx-auto max-w-7xl">
                <Navbar1 logo={{ url: "/", src: appLogo, alt: appName, title: appName }} />
            </div>

            <div className="px-4 mx-auto max-w-7xl flex min-h-screen items-center justify-center">
                <StorefrontHero2 />
            </div>
            <div className="px-4 mx-auto max-w-7xl">
                <ProductList />
            </div>
            <div className="px-4 mx-auto max-w-7xl">
                <EcommerceFooter1 />
            </div>
        </>
    )
}