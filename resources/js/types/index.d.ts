export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at?: string;
}

export type Category = {
    id: number;
    name: string;
    slug: string;
    short_description: string;
    created_at: string;
    updated_at: string;
}

export type Product = {
    id: number;
    name: string;
    slug: string;
    image: string;
    description: string;
    price: number;
    stock: number;
    created_at: string;
    updated_at: string;

    category_id: number;
    category: Category;

    inStock: boolean;

}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
    appName: string,
    appLogo: string,

    heroProducts: Product[],
    highlightProducts: Product[],
    highlightCategories: {
        [key: string]: {
            id: number;
            name: string;
            slug: string;
            short_description: string;
            created_at: string;
            updated_at: string;
        };
    };
};
