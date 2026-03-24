import ProductCard from '@/components/ui/ProductCard';
import FilterSidebar from '@/components/ui/FilterSidebar';

export const metadata = {
    title: "Women's Wedding Rings | Nova Soul Gem",
    description: "Browse our collection of women's wedding bands.",
};

export default function WomensWeddingRingsPage() {
    const products = Array.from({ length: 12 }).map((_, i) => ({
        id: `w-${i + 1}`,
        title: `Women's Diamond Band ${i + 1}`,
        price: 1200 + (i * 200),
        image: '/images/ring.png',
        metal: i % 2 === 0 ? 'Platinum' : 'Rose Gold',
        carat: '0.50 ct'
    }));

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row items-baseline justify-between mb-8 border-b pb-4">
                <h1 className="font-serif text-3xl md:text-4xl text-primary font-bold">Women's Wedding Rings</h1>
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
