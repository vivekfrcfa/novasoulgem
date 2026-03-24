"use client";

import { useRingBuilder } from '@/context/RingBuilderContext';
import ConfiguratorSteps from '@/components/features/ring-configurator/ConfiguratorSteps';
import { Button } from "@/components/ui/button";
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, ChevronLeft } from "lucide-react";
import { useCart } from '@/hooks/useCart';

export default function CompleteRingPage() {
    const { ringState, resetRing } = useRingBuilder();
    const { setting, diamond } = ringState;

    if (!setting || !diamond) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <h2 className="text-2xl font-bold mb-4">Your ring isn't complete yet!</h2>
                <div className="flex gap-4">
                    {!setting && (
                        <Button asChild variant="outline">
                            <Link href="/engagement-rings/design-your-own-ring">Start with a Setting</Link>
                        </Button>
                    )}
                    {!diamond && (
                        <Button asChild>
                            <Link href="/engagement-rings/design-your-own-ring/diamond">Choose a Diamond</Link>
                        </Button>
                    )}
                </div>
            </div>
        );
    }

    const totalPrice = setting.price + diamond.price;

    return (
        <div className="flex flex-col min-h-screen">
            <ConfiguratorSteps currentStep={3} />

            <div className="container mx-auto px-4 py-8">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h1 className="font-serif text-3xl md:text-5xl text-primary font-bold mb-4">Your Custom Ring</h1>
                        <p className="text-muted-foreground">Exquisite craftsmanship meets your unique vision.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start bg-white p-8 rounded-2xl shadow-sm border">
                        {/* Visual Summary */}
                        <div className="space-y-6">
                            <div className="relative aspect-square bg-secondary/5 rounded-xl overflow-hidden p-12 group">
                                <Image
                                    src="/images/ring.png"
                                    alt="Complete Ring"
                                    fill
                                    className="object-contain"
                                />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <button onClick={() => { }} className="text-primary hover:underline font-medium">View Larger</button>
                                <button onClick={() => { }} className="text-primary hover:underline font-medium">Share Design</button>
                            </div>
                        </div>

                        {/* Details Summary */}
                        <div className="space-y-8">
                            <div>
                                <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-bold mb-4">The Selection</h3>

                                <div className="space-y-6">
                                    <div className="flex gap-4 items-center">
                                        <div className="relative w-16 h-16 bg-secondary/10 rounded-lg p-2">
                                            <Image src={setting.image} alt="Setting" fill className="object-contain" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-bold text-primary">{setting.title}</p>
                                            <p className="text-sm text-muted-foreground">{setting.metal} • ${setting.price.toLocaleString()}</p>
                                        </div>
                                        <Link href="/engagement-rings/design-your-own-ring" className="text-xs font-bold text-primary hover:underline">CHANGE</Link>
                                    </div>

                                    <div className="flex gap-4 items-center">
                                        <div className="relative w-16 h-16 bg-secondary/10 rounded-lg p-2">
                                            <Image src={diamond.image} alt="Diamond" fill className="object-contain" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-bold text-primary">{diamond.carat} ct {diamond.shape}</p>
                                            <p className="text-sm text-muted-foreground">{diamond.color}/{diamond.clarity} • ${diamond.price.toLocaleString()}</p>
                                        </div>
                                        <Link href="/engagement-rings/design-your-own-ring/diamond" className="text-xs font-bold text-primary hover:underline">CHANGE</Link>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-8 border-t space-y-4">
                                <div className="flex justify-between items-baseline">
                                    <span className="text-lg text-muted-foreground">Total Estimate</span>
                                    <span className="text-4xl font-serif font-bold text-primary">${totalPrice.toLocaleString()}</span>
                                </div>
                                <p className="text-xs text-muted-foreground italic">Tax calculated at checkout. Free secure shipping included.</p>
                            </div>

                            <div className="space-y-4">
                                <Button
                                    size="lg"
                                    className="w-full h-14 text-lg shadow-lg"
                                    onClick={() => {
                                        // For demo, we use placeholder variant IDs
                                        // in real app, these would come from Saleor product search
                                        addToCart("VmxpYW50OjI4Ng=="); // Example Saleor Variant ID
                                    }}
                                >
                                    <ShoppingBag className="mr-2 h-5 w-5" /> Add to Shopping Bag
                                </Button>
                                <button
                                    onClick={resetRing}
                                    className="w-full text-center py-2 text-sm text-muted-foreground hover:text-primary transition-colors flex items-center justify-center gap-1"
                                >
                                    <ChevronLeft className="w-4 h-4" /> Start Over
                                </button>
                            </div>

                            <div className="bg-primary/5 p-4 rounded-lg flex gap-4 items-start">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-primary">Lifetime Warranty</p>
                                    <p className="text-xs text-muted-foreground">We stand by our craftsmanship forever, including free cleaning and sizing.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
