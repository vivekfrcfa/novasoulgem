import Link from 'next/link';
import Image from 'next/image';
import { Button } from "@/components/ui/button";

export const metadata = {
    title: 'Wedding Rings | Nova Soul Gem',
    description: 'Find the perfect symbol of your forever.',
};

export default function WeddingRingsPage() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[60vh] min-h-[500px] w-full flex items-center justify-center text-white overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <Image
                        src="/images/hero.png" // Placeholder, should be a wedding ring specific hero
                        alt="Wedding Rings"
                        fill
                        style={{ objectFit: 'cover' }}
                        priority
                        quality={100}
                        className="brightness-50"
                    />
                </div>
                <div className="relative z-10 text-center max-w-4xl px-4">
                    <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg tracking-tight">
                        Wedding Rings
                    </h1>
                    <p className="text-lg md:text-xl mb-8 font-light tracking-wide opacity-90 max-w-2xl mx-auto">
                        Celebrate your commitment with our collection of timeless bands.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Button asChild size="lg" className="text-lg px-8 py-6">
                            <Link href="/wedding-rings/womens-wedding-rings">Shop Women's Rings</Link>
                        </Button>
                        <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent text-white border-white hover:bg-white hover:text-primary">
                            <Link href="/wedding-rings/mens-wedding-rings">Shop Men's Rings</Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Styles Grid */}
            <section className="py-20 bg-background">
                <div className="container mx-auto px-4">
                    <h2 className="font-heading text-3xl text-center mb-12 font-bold text-primary">Discover Your Style</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <Link href="/wedding-rings/womens-wedding-rings" className="group relative overflow-hidden rounded-lg aspect-[4/3] block">
                            <Image src="/images/ring.png" alt="Women's Wedding Rings" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                            <div className="absolute bottom-8 left-8 text-white">
                                <h3 className="text-2xl font-bold mb-2">Women's Wedding Rings</h3>
                                <span className="underline underline-offset-4">Shop Now</span>
                            </div>
                        </Link>
                        <Link href="/wedding-rings/mens-wedding-rings" className="group relative overflow-hidden rounded-lg aspect-[4/3] block">
                            <Image src="/images/ring.png" alt="Men's Wedding Rings" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                            <div className="absolute bottom-8 left-8 text-white">
                                <h3 className="text-2xl font-bold mb-2">Men's Wedding Rings</h3>
                                <span className="underline underline-offset-4">Shop Now</span>
                            </div>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Categories - Placeholder for specific styles like Eternity, Plain, etc. */}
            <section className="py-16 bg-secondary/5">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="font-heading text-2xl font-bold text-primary mb-8">Popular Styles</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {['Diamond Bands', 'Classic Bands', 'Eternity Rings', 'Curved Bands'].map((style) => (
                            <div key={style} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                <div className="h-32 w-full relative mb-4">
                                    <Image src="/images/ring.png" alt={style} fill className="object-contain" />
                                </div>
                                <h3 className="font-medium text-primary">{style}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </div>
    );
}
