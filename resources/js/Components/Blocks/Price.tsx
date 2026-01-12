import { ReactNode } from "react";
import { createContext, useContext } from "react";

import { cn } from "@/lib/utils";

const PriceContext = createContext<{ onSale?: boolean }>({ onSale: false });
export const usePriceContext = () => useContext(PriceContext);

interface PriceProps {
    className?: string;
    children: ReactNode;
    onSale?: boolean;
}

interface PriceValueProps {
    price?: number;
    currency?: string;
    variant?: "regular" | "sale";
    className?: string;
}

export type PriceType = {
    currency?: string;
    regular: number;
    sale?: number;
};

const formatterCache = new Map<string, Intl.NumberFormat>();

function formatCurrency(
    value: number,
    currency = "USD",
    locale = "en-US",
    options: Intl.NumberFormatOptions = {},
) {
    const key = `${locale}-${currency}-${JSON.stringify(options)}`;
    if (!formatterCache.has(key)) {
        formatterCache.set(
            key,
            new Intl.NumberFormat(locale, {
                style: "currency",
                currency,
                ...options,
            }),
        );
    }
    return formatterCache.get(key)!.format(value);
}

const Price = ({ className, children, onSale }: PriceProps) => {
    return (
        <PriceContext.Provider value={{ onSale }}>
            <div className={cn("flex flex-wrap items-center gap-x-2", className)}>
                {children}
            </div>
        </PriceContext.Provider>
    );
};

const PriceValue = ({
    price,
    currency = "USD",
    variant = "regular",
    className,
}: PriceValueProps & { locale?: string }) => {
    const { onSale } = usePriceContext();

    if (price == null) return null;

    // For IDR, we typically don't want decimal places
    const isIDR = currency === "IDR";
    const locale = isIDR ? "id-ID" : "en-US";
    const formatOptions: Intl.NumberFormatOptions = isIDR
        ? { minimumFractionDigits: 0, maximumFractionDigits: 0 }
        : {};

    return (
        <span
            className={cn(
                "leading-tight",
                variant === "regular"
                    ? onSale
                        ? "text-muted-foreground line-through"
                        : "text-foreground"
                    : "text-foreground",
                className,
            )}
        >
            {formatCurrency(price, currency, locale, formatOptions)}
        </span>
    );
};

export { Price, PriceValue };
