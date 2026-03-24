import ProductCard from '@/components/ui/ProductCard';
import FilterSidebar from '@/components/ui/FilterSidebar';

export const metadata = {
    title: "Men's Wedding Rings | Nova Soul Gem",
    description: "Browse our collection of men's wedding bands.",
};

export default function MensWeddingRingsPage() {
    const products = Array.from({ length: 8 }).map((_, i) => ({
        id: `m-${i + 1}`,
        title: `Men's Classic Band ${i + 1}`,
        price: 800 + (i * 150),
        image: '/images/ring.png',
        metal: i % 2 === 0 ? 'Platinum' : 'White Gold',
        carat: 'N/A'
    }));

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row items-baseline justify-between mb-8 border-b pb-4">
                <h1 className="font-serif text-3xl md:text-4xl text-primary font-bold">Men's Wedding Rings</h1>
                <p className="text-muted-foreground">{products.length} Results</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                <FilterSidebar />

                <div className="flex-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {products.map(product => (
                            <ProductCard key={product.id} {...product} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
