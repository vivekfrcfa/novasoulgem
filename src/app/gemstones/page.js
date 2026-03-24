import Link from 'next/link';
import Image from 'next/image';
import { Button } from "@/components/ui/button";

export const metadata = {
    title: 'Gemstones | Nova Soul Gem',
    description: 'Vibrant gemstone jewelry for every occasion.',
};

export default function GemstonesPage() {
    const birthstones = [
        { month: 'Jan', name: 'Garnet', color: 'bg-red-700' },
        { month: 'Feb', name: 'Amethyst', color: 'bg-purple-600' },
        { month: 'Mar', name: 'Aquamarine', color: 'bg-cyan-300' },
        { month: 'Apr', name: 'Diamond', color: 'bg-slate-200' },
        { month: 'May', name: 'Emerald', color: 'bg-emerald-600' },
        { month: 'Jun', name: 'Pearl', color: 'bg-stone-100' },
        { month: 'Jul', name: 'Ruby', color: 'bg-red-600' },
        { month: 'Aug', name: 'Peridot', color: 'bg-lime-400' },
        { month: 'Sep', name: 'Sapphire', color: 'bg-blue-700' },
        { month: 'Oct', name: 'Opal', color: 'bg-orange-100' },
        { month: 'Nov', name: 'Citrine', color: 'bg-yellow-500' },
        { month: 'Dec', name: 'Topaz', color: 'bg-sky-400' },
    ];

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero */}
            <section className="relative h-[50vh] min-h-[400px] w-full flex items-center justify-center text-white overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <Image
                        src="/images/hero.png"
                        alt="Gemstones"
                        fill
                        style={{ objectFit: 'cover' }}
                        priority
                        className="brightness-50"
                    />
                </div>
                <div className="relative z-10 text-center max-w-4xl px-4">
                    <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
                        Gemstone Jewelry
                    </h1>
                    <p className="text-lg mb-6 opacity-90 max-w-xl mx-auto">
                        Discover the vibrant world of colored gemstones.
                    </p>
                </div>
            </section>

            {/* Shop by Birthstone */}
            <section className="py-16 bg-background">
                <div className="container mx-auto px-4">
                    <h2 className="font-heading text-2xl md:text-3xl text-center mb-10 font-bold text-primary">Shop by Birthstone</h2>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6">
                        {birthstones.map((stone) => (
                            <Link key={stone.name} href={`/gemstones/${stone.name.toLowerCase()}`} className="group flex flex-col items-center gap-3">
                                <div className={`w-16 h-16 rounded-full shadow-sm border-2 border-transparent group-hover:border-primary/20 transition-all ${stone.color}`} />
                                <div className="text-center">
                                    <span className="block text-xs uppercase tracking-wider text-muted-foreground">{stone.month}</span>
                                    <span className="font-medium text-primary group-hover:text-secondary transition-colors">{stone.name}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="py-16 bg-secondary/5">
                <div className="container mx-auto px-4">
                    <h2 className="font-heading text-2xl text-center mb-10 font-bold text-primary">Shop by Category</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {['Rings', 'Earrings', 'Necklaces', 'Bracelets'].map((cat) => (
                            <Link key={cat} href={`/gemstones/${cat.toLowerCase()}`} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-all text-center group">
                                <div className="relative h-32 w-full mb-4">
                                    <Image src="/images/ring.png" alt={cat} fill className="object-contain group-hover:scale-105 transition-transform" />
                                </div>
                                <h3 className="font-medium text-lg text-primary">{cat}</h3>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
