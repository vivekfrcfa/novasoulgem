import Link from 'next/link';
import Image from 'next/image';
import { Button } from "@/components/ui/button";

export const metadata = {
    title: 'Gifts | Nova Soul Gem',
    description: 'Find the perfect gift for your loved ones.',
};

export default function GiftsPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <section className="relative h-[50vh] min-h-[400px] w-full flex items-center justify-center text-white overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <Image
                        src="/images/hero.png"
                        alt="Gifts"
                        fill
                        style={{ objectFit: 'cover' }}
                        priority
                        className="brightness-50"
                    />
                </div>
                <div className="relative z-10 text-center max-w-4xl px-4">
                    <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
                        The Gift Guide
                    </h1>
                    <p className="text-lg mb-6 opacity-90 max-w-xl mx-auto">
                        Thoughtful gifts for every milestone and moment.
                    </p>
                </div>
            </section>

            <section className="py-20 bg-background">
                <div className="container mx-auto px-4">
                    <h2 className="font-heading text-3xl text-center mb-12 font-bold text-primary">Shop by Recipient</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        <Link href="/gifts/for-her" className="group relative h-[300px] rounded-lg overflow-hidden flex items-center justify-center bg-secondary/10">
                            <div className="text-center z-10 relative">
                                <h3 className="text-3xl font-serif text-primary mb-4">For Her</h3>
                                <Button variant="outline">Shop Now</Button>
                            </div>
                        </Link>
                        <Link href="/gifts/for-him" className="group relative h-[300px] rounded-lg overflow-hidden flex items-center justify-center bg-secondary/10">
                            <div className="text-center z-10 relative">
                                <h3 className="text-3xl font-serif text-primary mb-4">For Him</h3>
                                <Button variant="outline">Shop Now</Button>
                            </div>
                        </Link>
                    </div>
                </div>
            </section>

            <section className="py-16 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="font-heading text-2xl font-bold text-primary mb-10">Shop by Occasion</h2>
                    <div className="flex flex-wrap justify-center gap-4">
                        {['Anniversary', 'Birthday', 'Wedding', 'Graduation', 'Just Because'].map(occasion => (
                            <Button key={occasion} variant="secondary" size="lg" className="text-lg px-8 rounded-full">
                                {occasion}
                            </Button>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
