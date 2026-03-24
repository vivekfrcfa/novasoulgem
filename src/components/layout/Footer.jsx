"use client";

import Link from 'next/link';
import { Button } from "@/components/ui/button";

export default function Footer() {
    return (
        <footer className="bg-primary text-primary-foreground pt-16 pb-8 mt-16 border-t border-primary-foreground/10">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-primary-foreground/10">
                    <div className="space-y-4">
                        <h4 className="font-heading text-lg tracking-widest uppercase mb-6">Customer Service</h4>
                        <ul className="space-y-3">
                            {['Contact Us', 'Free Shipping', 'Free Returns', 'Warranty', 'Order Status', 'fav'].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h4 className="font-heading text-lg tracking-widest uppercase mb-6">About Nova</h4>
                        <ul className="space-y-3">
                            {['Our Story', 'Quality Standards', 'Conflict Free', 'Careers'].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h4 className="font-heading text-lg tracking-widest uppercase mb-6">Education</h4>
                        <ul className="space-y-3">
                            {['Diamond Education', 'Metal Education', 'Ring Sizer', 'Buying Guide'].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <div className="bg-primary-foreground/5 p-6 rounded-lg border border-primary-foreground/10">
                            <h4 className="font-heading text-lg mb-2">Sign Up for Email</h4>
                            <p className="text-sm text-primary-foreground/70 mb-4">Exclusive offers, education, and more.</p>
                            <form className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="flex-1 bg-primary-foreground/10 border border-primary-foreground/20 rounded-md px-3 py-2 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-1 focus:ring-secondary/50"
                                />
                                <Button type="button" variant="secondary" className="font-semibold">
                                    SIGN UP
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="pt-8 text-center text-xs text-primary-foreground/40">
                    <p>&copy; {new Date().getFullYear()} Nova Soul Gem. All Rights Reserved.</p>
                </div>
            </div>
        </footer >
    );
}
