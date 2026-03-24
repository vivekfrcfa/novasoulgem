"use client";

import { Provider } from "urql";
import { client } from "@/lib/saleor";

export function SaleorProvider({ children }) {
    return (
        <Provider value={client}>
            {children}
        </Provider>
    );
}
