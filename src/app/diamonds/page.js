import Link from 'next/link';
import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { Gem } from "lucide-react"; // Using Gem for shape placeholder

export const metadata = {
    title: 'Diamonds | Nova Soul Gem',
    description: 'Explore our vast collection of certified loose diamonds.',
};

export default function DiamondsPage() {
    const shapes = [
        { name: 'Round', image: '/images/ring.png' },
        { name: 'Princess', image: '/images/ring.png' },
        { name: 'Cushion', image: '/images/ring.png' },
        { name: 'Oval', image: '/images/ring.png' },
        { name: 'Emerald', image: '/images/ring.png' },
        { name: 'Pear', image: '/images/ring.png' },
        { name: 'Radiant', image: '/images/ring.png' },
        { name: 'Asscher', image: '/images/ring.png' },
        { name: 'Marquise', image: '/images/ring.png' },
        { name: 'Heart', image: '/images/ring.png' },
    ];

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[60vh] min-h-[500px] w-full flex items-center justify-center text-white overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <Image
                        src="/images/hero.png"
                        alt="Diamonds"
                        fill
                        style={{ objectFit: 'cover' }}
                        priority
                        quality={100}
                        className="brightness-50"
                    />
                </div>
                <div className="relative z-10 text-center max-w-4xl px-4">
                    <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg tracking-tight">
                        Certified Diamonds
                    </h1>
                    <p className="text-lg md:text-xl mb-8 font-light tracking-wide opacity-90 max-w-2xl mx-auto">
                        Find the perfect diamond for your perfect ring.
                        All our diamonds are ethically sourced and certified.
                    </p>
                    <Button asChild size="lg" className="px-8 py-6 text-lg">
                        <Link href="/diamonds/search">Search All Diamonds</Link>
                    </Button>
                </div>
            </section>

            {/* Shop by Shape */}
            <section className="py-20 bg-background">
                <div className="container mx-auto px-4">
                    <h2 className="font-heading text-3xl text-center mb-12 font-bold text-primary">Shop by Shape</h2>
                    <div className="flex flex-wrap justify-center gap-6 md:gap-10">
                        {shapes.map((shape) => (
                            <Link key={shape.name} href={`/diamonds?shape=${shape.name.toLowerCase()}`} className="group flex flex-col items-center gap-4 p-4 hover:bg-secondary/5 rounded-lg transition-colors">
                                <div className="relative w-24 h-24 bg-white rounded-full shadow-sm flex items-center justify-center group-hover:shadow-md group-hover:-translate-y-1 transition-all duration-300 border border-primary/10">
                                    <Gem className="w-10 h-10 text-primary/40 group-hover:text-secondary transition-colors" strokeWidth={1} />
                                </div>
                                <span className="font-medium text-primary group-hover:text-secondary transition-colors">{shape.name}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Feature Banners */}
            <section className="py-16 bg-secondary/5">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="relative h-[400px] rounded-lg overflow-hidden group">
                            <Image src="/images/hero.png" alt="Lab Grown Diamonds" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white p-6 text-center">
                                <h3 className="font-serif text-3xl mb-4">Lab-Grown Diamonds</h3>
                                <p className="mb-6 max-w-sm">Chemically, physically, and visually identical to natural diamonds.</p>
                                <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                                    <Link href="/diamonds?type=lab">Shop Lab-Grown</Link>
                                </Button>
                            </div>
                        </div>
                        <div className="relative h-[400px] rounded-lg overflow-hidden group">
                            <Image src="/images/hero.png" alt="Colored Diamonds" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white p-6 text-center">
                                <h3 className="font-serif text-3xl mb-4">Colored Diamonds</h3>
                                <p className="mb-6 max-w-sm">Rare and beautiful fancy colored diamonds for a unique look.</p>
                                <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                                    <Link href="/diamonds?type=colored">Shop Colored</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
