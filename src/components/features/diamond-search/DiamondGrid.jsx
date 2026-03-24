"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";

export default function DiamondGrid({ diamonds }) {
    const { addToCart } = useCart();
    if (diamonds.length === 0) {
        return <div className="text-center py-20 text-muted-foreground">No diamonds found matching your criteria.</div>;
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {diamonds.map((diamond) => (
                <div key={diamond.id} className="group border rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-white">
                    <div className="relative aspect-square bg-secondary/5 p-8">
                        <Image
                            src={diamond.image}
                            alt={`${diamond.carat} Carat ${diamond.shape} Diamond`}
                            fill
                            className="object-contain transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 text-xs font-bold rounded">
                            {diamond.cut}
                        </div>
                    </div>
                    <div className="p-4 text-center">
                        <h3 className="font-bold text-lg mb-1">{diamond.carat} Carat {diamond.shape}</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                            {diamond.color} Color • {diamond.clarity} Clarity
                        </p>
                        <p className="font-serif text-xl font-bold text-primary mb-4">
                            ${diamond.price.toLocaleString()}
                        </p>
                        <div className="flex gap-2 justify-center">
                            <Button size="sm" variant="outline" asChild>
                                <Link href={`/products/${diamond.id}`}>View Details</Link>
                            </Button>
                            <Button
                                size="sm"
                                onClick={() => addToCart("VmxpYW50OjI4Ng==")}
                            >
                                Add to Bag
                            </Button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
