import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
    title: 'Fine Jewelry | Nova Soul Gem',
    description: 'Exquisite necklaces, earrings, bracelets, and rings.',
};

export default function JewelryPage() {
    const categories = [
        { name: 'Necklaces', image: '/images/ring.png', href: '/jewelry/necklaces' }, // Placeholder images
        { name: 'Earrings', image: '/images/ring.png', href: '/jewelry/earrings' },
        { name: 'Bracelets', image: '/images/ring.png', href: '/jewelry/bracelets' },
        { name: 'Rings', image: '/images/ring.png', href: '/jewelry/rings' },
    ];

    return (
        <div className="flex flex-col min-h-screen">
            <section className="relative h-[50vh] min-h-[400px] w-full flex items-center justify-center text-white overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <Image
                        src="/images/hero.png"
                        alt="Fine Jewelry"
                        fill
                        style={{ objectFit: 'cover' }}
                        priority
                        className="brightness-50"
                    />
                </div>
                <div className="relative z-10 text-center max-w-4xl px-4">
                    <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
                        Fine Jewelry
                    </h1>
                    <p className="text-lg mb-6 opacity-90 max-w-xl mx-auto">
                        From everyday essentials to statement pieces.
                    </p>
                </div>
            </section>

            <section className="py-20 bg-background">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                        {categories.map((cat) => (
                            <Link key={cat.name} href={cat.href} className="group relative h-[400px] rounded-lg overflow-hidden block">
                                <Image src={cat.image} alt={cat.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                                <div className="absolute bottom-8 left-8 text-white">
                                    <h3 className="text-3xl font-bold mb-2">{cat.name}</h3>
                                    <span className="underline underline-offset-4">Shop Now</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
