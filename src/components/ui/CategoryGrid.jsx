import Link from 'next/link';
import Image from 'next/image';

const categories = [
    { name: 'Engagement Rings', image: '/images/ring.png', href: '/engagement-rings' },
    { name: 'Wedding Rings', image: '/images/ring.png', href: '/wedding-rings' },
    { name: 'Diamonds', image: '/images/ring.png', href: '/diamonds' },
    { name: 'Gemstones', image: '/images/ring.png', href: '/gemstones' },
];

export default function CategoryGrid() {
    return (
        <section className="py-12">
            <div className="container mx-auto px-4">
                <h2 className="font-heading text-2xl md:text-3xl text-center mb-10 font-bold text-primary">Shop by Category</h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {categories.map((cat) => (
                        <Link key={cat.name} href={cat.href} className="group text-center">
                            <div className="relative aspect-square mb-4 overflow-hidden rounded-full border border-transparent group-hover:border-secondary/30 transition-all duration-300">
                                <div className="absolute inset-0 bg-secondary/5 group-hover:bg-secondary/10 transition-colors duration-300" />
                                <Image
                                    src={cat.image}
                                    alt={cat.name}
                                    fill
                                    className="object-contain p-6 transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                            <h3 className="font-medium text-lg text-primary group-hover:text-secondary transition-colors underline-offset-4 group-hover:underline">
                                {cat.name}
                            </h3>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
