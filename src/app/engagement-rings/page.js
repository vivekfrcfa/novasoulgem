import FilterSidebar from '@/components/ui/FilterSidebar';
import ProductCard from '@/components/ui/ProductCard';

export const metadata = {
    title: 'Engagement Rings | Nova Soul Gem',
    description: 'Browse our exquisite collection of engagement rings.',
};

export default function EngagementRingsPage() {
    // Mock data for grid
    const products = Array.from({ length: 12 }).map((_, i) => ({
        id: i + 1,
        title: `Nova Signature Ring ${i + 1}`,
        price: 1500 + (i * 200),
        image: '/images/ring.png',
        metal: i % 2 === 0 ? 'Platinum' : '18k Gold',
        carat: '1.2 ct'
    }));

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row items-baseline justify-between mb-8 border-b pb-4">
                <h1 className="font-serif text-3xl md:text-4xl text-primary font-bold">Engagement Rings</h1>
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
