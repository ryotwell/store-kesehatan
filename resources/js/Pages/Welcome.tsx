"use client";

// import { ProductList } from "@/components/product-list";
// import { EcommerceFooter1 } from "@/components/ecommerce-footer1";
import { Navbar1 } from "@/Components/navbar1";
import { PageProps } from "@/types";
import { Head } from "@inertiajs/react";
// import StorefrontHero2 from "@/components/storefront-hero-2";

export default function Home({ appName, appLogo }: PageProps) {
    return (
        <>
            <Head title="Welcome" />

            <div className="px-4 mx-auto max-w-7xl">
                <Navbar1 logo={{ url: "/", src: appLogo, alt: appName, title: appName }} />
            </div>
            {/* <div className="px-4 mx-auto max-w-7xl flex min-h-screen items-center justify-center">
                <StorefrontHero2 />
            </div>
            <div className="px-4 mx-auto max-w-7xl">
                <ProductList />
            </div>
            <div className="px-4 mx-auto max-w-7xl">
                <EcommerceFooter1 />
            </div> */}
        </>
    )
}