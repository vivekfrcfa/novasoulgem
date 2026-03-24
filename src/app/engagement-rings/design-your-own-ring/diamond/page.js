"use client";

import { useState, useEffect, useMemo } from 'react';
import { useRingBuilder } from '@/context/RingBuilderContext';
import ConfiguratorSteps from '@/components/features/ring-configurator/ConfiguratorSteps';
import DiamondFilters from '@/components/features/diamond-search/DiamondFilters';
import { generateDiamonds } from '@/lib/mockData';
import { Button } from "@/components/ui/button";
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function ChooseDiamondPage() {
    const { setDiamond, ringState } = useRingBuilder();
    const router = useRouter();
    const [diamonds, setDiamonds] = useState([]);
    const [filters, setFilters] = useState({
        shape: [],
        price: [0, 50000],
        carat: [0.3, 5],
        color: [],
        clarity: [],
        cut: [],
    });

    useEffect(() => {
        setDiamonds(generateDiamonds(100));
    }, []);

    const filteredDiamonds = useMemo(() => {
        return diamonds.filter(d => {
            const matchShape = filters.shape.length === 0 || filters.shape.includes(d.shape);
            const matchPrice = d.price >= filters.price[0] && d.price <= filters.price[1];
            const matchCarat = d.carat >= filters.carat[0] && d.carat <= filters.carat[1];
            return matchShape && matchPrice && matchCarat;
        });
    }, [diamonds, filters]);

    const handleSelect = (diamond) => {
        setDiamond(diamond);
        router.push('/engagement-rings/design-your-own-ring/complete');
    };

    if (!ringState.setting) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <h2 className="text-2xl font-bold mb-4">Wait! You haven't chosen a setting yet.</h2>
                <Button asChild>
                    <Link href="/engagement-rings/design-your-own-ring">Go to Step 1</Link>
                </Button>
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen">
            <ConfiguratorSteps currentStep={2} />

            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    <aside className="w-full lg:w-64">
                        <DiamondFilters filters={filters} setFilters={setFilters} />
                    </aside>

                    <main className="flex-1">
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {filteredDiamonds.map(diamond => (
                                <div key={diamond.id} className="border rounded-lg p-6 flex flex-col items-center text-center bg-white hover:shadow-md transition-shadow">
                                    <div className="relative w-32 h-32 mb-4">
                                        <Image src={diamond.image} alt="Diamond" fill className="object-contain" />
                                    </div>
                                    <h3 className="font-bold text-lg">{diamond.carat} ct {diamond.shape}</h3>
                                    <p className="text-sm text-muted-foreground mb-4">{diamond.color} • {diamond.clarity} • {diamond.cut}</p>
                                    <p className="font-serif text-xl font-bold mb-4">${diamond.price.toLocaleString()}</p>
                                    <Button onClick={() => handleSelect(diamond)} className="w-full">Select Diamond</Button>
                                </div>
                            ))}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}

// Redirect client side Link component if it's missing in some contexts
import Link from 'next/link';
