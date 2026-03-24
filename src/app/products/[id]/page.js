"use client";

import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Star, Truck, ShieldCheck, RefreshCw } from "lucide-react";
import { useCart } from "@/hooks/useCart";

export default function ProductPage({ params }) {
    const { addToCart } = useCart();
    // Mock Data
    const product = {
        id: params.id,
        title: "Classic Six-Prong Solitaire Engagement Ring",
        price: 1250,
        description: "A timeless classic, this six-prong setting showcases your diamond to its fullest brilliance. The slender band gently tapers towards the center stone, creating a look of refined elegance.",
        images: ["/images/ring.png", "/images/ring.png", "/images/ring.png"],
        details: [
            { label: "Metal", value: "Platinum" },
            { label: "Width", value: "2.5mm" },
            { label: "Setting", value: "Prong" },
            { label: "Fit", value: "Comfort Fit" }
        ]
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Image Gallery */}
                <div className="space-y-4">
                    <div className="relative aspect-square bg-secondary/5 rounded-lg overflow-hidden">
                        <Image
                            src={product.images[0]}
                            alt={product.title}
                            fill
                            className="object-contain p-8"
                            priority
                            quality={100}
                        />
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                        {product.images.map((img, i) => (
                            <button key={i} className="relative aspect-square bg-secondary/5 rounded-md overflow-hidden border-2 border-transparent hover:border-primary transition-colors">
                                <Image src={img} alt="" fill className="object-contain p-2" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Details */}
                <div className="space-y-8">
                    <div>
                        <h1 className="font-serif text-3xl md:text-4xl text-primary font-bold mb-2">{product.title}</h1>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="flex text-accent">
                                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                            </div>
                            <span className="text-sm text-muted-foreground">(128 Reviews)</span>
                        </div>
                        <p className="text-2xl font-medium text-primary">${product.price.toLocaleString()}</p>
                    </div>

                    <p className="text-muted-foreground leading-relaxed">
                        {product.description}
                    </p>

                    <div className="space-y-4 pt-4 border-t">
                        <div className="flex gap-4">
                            <Button
                                size="lg"
                                className="flex-1 text-lg py-6"
                                onClick={() => addToCart("VmxpYW50OjI4Ng==")}
                            >
                                Add to Bag
                            </Button>
                            <Button size="lg" variant="outline" className="flex-1 text-lg py-6">
                                Book Appointment
                            </Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
                        <div className="flex flex-col items-center text-center p-4 bg-secondary/5 rounded-lg">
                            <Truck className="w-6 h-6 text-secondary mb-2" />
                            <span className="text-xs font-semibold">Free Shipping</span>
                        </div>
                        <div className="flex flex-col items-center text-center p-4 bg-secondary/5 rounded-lg">
                            <RefreshCw className="w-6 h-6 text-secondary mb-2" />
                            <span className="text-xs font-semibold">Free Returns</span>
                        </div>
                        <div className="flex flex-col items-center text-center p-4 bg-secondary/5 rounded-lg">
                            <ShieldCheck className="w-6 h-6 text-secondary mb-2" />
                            <span className="text-xs font-semibold">Lifetime Warranty</span>
                        </div>
                    </div>

                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="details">
                            <AccordionTrigger>Product Details</AccordionTrigger>
                            <AccordionContent>
                                <dl className="grid grid-cols-2 gap-y-2 text-sm">
                                    {product.details.map((detail) => (
                                        <div key={detail.label}>
                                            <dt className="font-medium text-muted-foreground">{detail.label}</dt>
                                            <dd>{detail.value}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="shipping">
                            <AccordionTrigger>Shipping & Returns</AccordionTrigger>
                            <AccordionContent>
                                Free insured shipping on all orders. Return within 30 days for a full refund or exchange.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>
            </div>
        </div>
    );
}
