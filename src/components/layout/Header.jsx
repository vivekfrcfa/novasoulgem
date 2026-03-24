"use client";

import Link from 'next/link';
import { Search, ShoppingBag, Heart, User, Menu } from 'lucide-react';
import { Button } from "@/components/ui/button";
import CartDrawer from './CartDrawer';

const navigation = [
    {
        name: 'Engagement Rings',
        href: '/engagement-rings',
        megaMenu: [
            { title: 'Shop by Style', links: ['Solitaire', 'Halo', 'Vintage', 'Sidestone', 'Three-Stone'] },
            { title: 'Shop by Shape', links: ['Round', 'Princess', 'Cushion', 'Oval', 'Emerald'] },
            {
                title: 'Design Your Own',
                links: [
                    { label: 'Start with a Setting', href: '/engagement-rings/design-your-own-ring' },
                    { label: 'Start with a Diamond', href: '/engagement-rings/design-your-own-ring/diamond' }
                ]
            },
            { title: 'Top Collections', links: ['Nova Signature', 'Monique Lhuillier', 'Zac Posen'] },
        ]
    },
    {
        name: 'Wedding Rings',
        href: '/wedding-rings',
        megaMenu: [
            { title: 'Women\'s Rings', links: ['Diamond', 'Platinum', 'Gold', 'Eternity', 'Curved'] },
            { title: 'Men\'s Rings', links: ['Platinum', 'Gold', 'Tungsten', 'Titanium', 'Diamond'] },
            { title: 'Couples', links: ['Matching Sets', 'His & Hers'] },
            { title: 'Design Your Own', links: ['Start with a Band'] },
        ]
    },
    {
        name: 'Diamonds',
        href: '/diamonds',
        megaMenu: [
            { title: 'Shop by Shape', links: ['Round', 'Princess', 'Cushion', 'Oval', 'Emerald', 'Pear'] },
            { title: 'Shop by Variety', links: ['Natural', 'Lab-Grown', 'Colored Diamonds'] },
            { title: 'Education', links: ['The 4Cs', 'Diamond Certification', 'Buying Guide'] },
            {
                title: 'Loose Diamonds',
                links: [
                    { label: 'Search All Diamonds', href: '/diamonds/search' }
                ]
            },
        ]
    },
    { name: 'Gemstones', href: '/gemstones' },
    { name: 'Jewelry', href: '/jewelry' },
    { name: 'Gifts', href: '/gifts' },
    { name: 'Education', href: '/education' },
];

export default function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60" >
            <div className="bg-primary text-primary-foreground text-xs py-2 text-center tracking-wider font-medium">
                <div className="container mx-auto px-4">
                    FREE SHIPPING & RETURNS ON ALL ORDERS | LIFETIME WARRANTY
                </div>
            </div>

            <div className="container mx-auto flex h-20 items-center justify-between px-4">
                <Link href="/" className="font-heading text-2xl font-bold tracking-widest text-primary hover:text-primary/90 transition-colors">
                    NOVA SOUL GEM
                </Link>

                <nav className="hidden lg:flex items-center gap-8">
                    {navigation.map((item) => (
                        <div key={item.name} className="group relative py-6">
                            <Link
                                href={item.href}
                                className="text-sm font-medium uppercase tracking-wide text-primary hover:text-secondary bg-transparent transition-colors"
                            >
                                {item.name}
                            </Link>
                            <span className="absolute bottom-4 left-0 h-0.5 w-0 bg-secondary transition-all duration-300 group-hover:w-full" />

                            {item.megaMenu && (
                                <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 absolute left-1/2 -translate-x-1/2 top-full w-screen max-w-screen-xl bg-popover shadow-lg border-t transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 z-50 rounded-b-lg">
                                    <div className="grid grid-cols-4 gap-12 p-12">
                                        {item.megaMenu.map((col, idx) => (
                                            <div key={idx}>
                                                <h4 className="font-heading text-lg text-primary border-b-2 border-accent/30 pb-2 mb-4 inline-block">{col.title}</h4>
                                                <ul className="space-y-3">
                                                    {col.links.map((link) => {
                                                        const isObject = typeof link === 'object';
                                                        const label = isObject ? link.label : link;
                                                        const href = isObject ? link.href : "#";

                                                        return (
                                                            <li key={label}>
                                                                <Link
                                                                    href={href}
                                                                    className="text-sm text-muted-foreground hover:text-primary transition-colors block"
                                                                >
                                                                    {label}
                                                                </Link>
                                                            </li>
                                                        );
                                                    })}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" aria-label="Search">
                        <Search className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon" aria-label="Account">
                        <User className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon" aria-label="Wishlist">
                        <Heart className="h-5 w-5" />
                    </Button>
                    <CartDrawer />
                </div>
            </div>
        </header >
    );
}
