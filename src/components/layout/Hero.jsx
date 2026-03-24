import Link from 'next/link';
import Image from 'next/image';
import { Button } from "@/components/ui/button";

export default function Hero() {
    return (
        <section className="relative h-[80vh] min-h-[600px] w-full flex items-center justify-center text-white overflow-hidden">
            <div className="absolute inset-0 -z-10">
                <Image
                    src="/images/hero.png"
                    alt="Luxury Engagement Ring"
                    fill
                    style={{ objectFit: 'cover' }}
                    priority
                    quality={100}
                />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a192f]/70 to-[#0a192f]/30 z-0" />

            <div className="relative z-10 text-center max-w-4xl px-4 animate-fade-in">
                <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg tracking-tight">
                    Refined by Love. Designed by You.
                </h1>
                <p className="text-lg md:text-xl mb-8 font-light tracking-wide opacity-90 max-w-2xl mx-auto">
                    Discover the world's finest hand-crafted diamond jewelry.
                    Start your journey with a stone as unique as your bond.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Button asChild size="lg" className="text-lg px-8 py-6 shadow-[0_4px_15px_rgba(0,95,115,0.4)] hover:shadow-[0_6px_20px_rgba(0,95,115,0.6)] hover:-translate-y-0.5 transition-all duration-300">
                        <Link href="/engagement-rings">Design Your Ring</Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent text-white border-white hover:bg-white hover:text-primary hover:-translate-y-0.5 transition-all duration-300">
                        <Link href="/diamonds">Shop Diamonds</Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
