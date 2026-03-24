"use client";

import { useRingBuilder } from '@/context/RingBuilderContext';
import ConfiguratorSteps from '@/components/features/ring-configurator/ConfiguratorSteps';
import ProductCard from '@/components/ui/ProductCard';
import { Button } from "@/components/ui/button";
import Link from 'next/link';

const settings = [
    { id: 's1', title: 'Classic Solitaire Setting', price: 600, image: '/images/ring.png', metal: '14k White Gold' },
    { id: 's2', title: 'Petit Pave Mortgage Setting', price: 950, image: '/images/ring.png', metal: '18k Yellow Gold' },
    { id: 's3', title: 'Emerald Cut Halo Setting', price: 1200, image: '/images/ring.png', metal: 'Platinum' },
    { id: 's4', title: 'Vintage Milgrain Setting', price: 850, image: '/images/ring.png', metal: '14k Rose Gold' },
    { id: 's5', title: 'Trilogy Diamond Setting', price: 1500, image: '/images/ring.png', metal: 'Platinum' },
    { id: 's6', title: 'Split Shank Halo Setting', price: 1350, image: '/images/ring.png', metal: '18k White Gold' },
];

export default function ChooseSettingPage() {
    const { setSetting, ringState } = useRingBuilder();

    return (
        <div className="flex flex-col min-h-screen">
            <ConfiguratorSteps currentStep={1} />

            <div className="container mx-auto px-4 py-8">
                <div className="text-center mb-12">
                    <h1 className="font-serif text-3xl md:text-4xl text-primary font-bold mb-4">Step 1: Choose Your Setting</h1>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Select the perfect foundation for your custom engagement ring. All settings are handcrafted with precision.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {settings.map((setting) => (
                        <div key={setting.id} className="relative group">
                            <ProductCard {...setting} />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                                <Button
                                    onClick={() => setSetting(setting)}
                                    size="lg"
                                    className="shadow-xl"
                                >
                                    Select This Setting
                                </Button>
                            </div>
                            {ringState.setting?.id === setting.id && (
                                <div className="absolute top-4 left-4 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                                    SELECTED
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
