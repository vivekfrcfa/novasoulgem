"use client";

import { useState, useEffect, useCallback } from 'react';
import { useMutation, useQuery } from 'urql';
import { CHECKOUT_CREATE_MUTATION, CHECKOUT_QUERY, CHECKOUT_LINES_ADD_MUTATION } from '@/lib/graphql';

export function useCart() {
    const [checkoutId, setCheckoutId] = useState(null);

    // Load checkoutId from localStorage
    useEffect(() => {
        const savedId = localStorage.getItem('saleor_checkout_id');
        if (savedId) setCheckoutId(savedId);
    }, []);

    const [checkoutResult] = useQuery({
        query: CHECKOUT_QUERY,
        variables: { id: checkoutId },
        pause: !checkoutId,
    });

    const [, createCheckout] = useMutation(CHECKOUT_CREATE_MUTATION);
    const [, addLines] = useMutation(CHECKOUT_LINES_ADD_MUTATION);

    const checkout = checkoutResult.data?.checkout;

    const addToCart = useCallback(async (variantId, quantity = 1) => {
        let currentId = checkoutId;

        if (!currentId) {
            const { data, error } = await createCheckout({
                input: {
                    channel: process.env.NEXT_PUBLIC_SALEOR_CHANNEL || "default-channel",
                    lines: [{ variantId, quantity }],
                },
            });

            if (data?.checkoutCreate?.checkout) {
                const newId = data.checkoutCreate.checkout.id;
                setCheckoutId(newId);
                localStorage.setItem('saleor_checkout_id', newId);
                return;
            }
            if (error) console.error("Checkout creation error:", error);
            return;
        }

        await addLines({
            id: currentId,
            lines: [{ variantId, quantity }],
        });
    }, [checkoutId, createCheckout, addLines]);

    return {
        checkout,
        loading: checkoutResult.fetching,
        addToCart,
        itemsCount: checkout?.lines?.reduce((acc, line) => acc + line.quantity, 0) || 0,
    };
}
