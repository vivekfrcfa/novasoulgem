import { createClient, cacheExchange, fetchExchange } from 'urql';

const API_URL = process.env.NEXT_PUBLIC_SALEOR_API_URL || 'https://demo.saleor.io/graphql/';

export const client = createClient({
    url: API_URL,
    exchanges: [cacheExchange, fetchExchange],
    fetchOptions: () => {
        return {
            headers: {
                // Add any global headers here if needed
            },
        };
    },
});
