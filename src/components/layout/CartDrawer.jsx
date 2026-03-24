"use client";

import { useCart } from '@/hooks/useCart';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ShoppingBag, X, Plus, Minus } from "lucide-react";
import Image from 'next/image';

export default function CartDrawer() {
    const { checkout, loading, itemsCount } = useCart();

    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="relative" aria-label="Cart">
                    <ShoppingBag className="h-5 w-5" />
                    {itemsCount > 0 && (
                        <span className="absolute -top-1 -right-1 bg-secondary text-secondary-foreground text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                            {itemsCount}
                        </span>
                    )}
                </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md flex flex-col">
                <SheetHeader className="border-b pb-4">
                    <SheetTitle className="flex items-center gap-2">
                        <ShoppingBag className="h-5 w-5" />
                        Your Shopping Bag ({itemsCount})
                    </SheetTitle>
                </SheetHeader>

                <div className="flex-1 overflow-y-auto py-4">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center h-full gap-4">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
                            <p className="text-muted-foreground animate-pulse">Updating bag...</p>
                        </div>
                    ) : !checkout || checkout.lines.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center px-4">
                            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                                <ShoppingBag className="h-8 w-8 text-muted-foreground" />
                            </div>
                            <p className="text-lg font-medium mb-2">Your bag is empty</p>
                            <p className="text-sm text-muted-foreground mb-8">Items stay in your bag for 30 days. Don't let your favorites get away!</p>
                            <Button asChild className="w-full">
                                <button onClick={() => { }}>Continue Shopping</button>
                            </Button>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {checkout.lines.map((line) => (
                                <div key={line.id} className="flex gap-4 group">
                                    <div className="relative h-24 w-24 bg-secondary/5 rounded-lg overflow-hidden flex-shrink-0">
                                        <Image
                                            src={line.variant.product.thumbnail?.url || '/images/ring.png'}
                                            alt={line.variant.name}
                                            fill
                                            className="object-contain"
                                        />
                                    </div>
                                    <div className="flex-1 flex flex-col">
                                        <div className="flex justify-between items-start mb-1">
                                            <h4 className="font-bold text-sm text-primary leading-tight line-clamp-2">
                                                {line.variant.product.name}
                                            </h4>
                                            <button className="text-muted-foreground hover:text-destructive transition-colors">
                                                <X className="h-4 w-4" />
                                            </button>
                                        </div>
                                        <p className="text-xs text-muted-foreground mb-4">{line.variant.name}</p>

                                        <div className="mt-auto flex justify-between items-center">
                                            <div className="flex items-center border rounded-md">
                                                <button className="p-1 hover:bg-secondary/10 text-muted-foreground"><Minus className="h-3 w-3" /></button>
                                                <span className="px-3 text-xs font-bold">{line.quantity}</span>
                                                <button className="p-1 hover:bg-secondary/10 text-muted-foreground"><Plus className="h-3 w-3" /></button>
                                            </div>
                                            <p className="font-bold text-sm">
                                                ${line.totalPrice.gross.amount.toLocaleString()}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {checkout && checkout.lines.length > 0 && (
                    <div className="border-t pt-6 space-y-4">
                        <div className="flex justify-between items-baseline">
                            <span className="text-muted-foreground">Subtotal</span>
                            <span className="text-2xl font-serif font-bold text-primary">
                                ${checkout.totalPrice.gross.amount.toLocaleString()}
                            </span>
                        </div>
                        <p className="text-[10px] text-muted-foreground text-center uppercase tracking-widest">
                            Shipping & Taxes calculated at checkout
                        </p>
                        <Button className="w-full h-12 text-lg shadow-lg">
                            Secure Checkout
                        </Button>
                        <div className="flex justify-center gap-4 grayscale opacity-50 text-[10px] items-center">
                            <span>VISA</span>
                            <span>MASTERCARD</span>
                            <span>AMEX</span>
                            <span>PAYPAL</span>
                        </div>
                    </div>
                )}
            </SheetContent>
        </Sheet>
    );
}
