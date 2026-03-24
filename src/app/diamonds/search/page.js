"use client";

import { useState, useEffect, useMemo } from 'react';
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Filter, Grid as GridIcon, List as ListIcon } from "lucide-react";

import DiamondFilters from '@/components/features/diamond-search/DiamondFilters';
import DiamondGrid from '@/components/features/diamond-search/DiamondGrid';
import DiamondTable from '@/components/features/diamond-search/DiamondTable';
import { generateDiamonds } from '@/lib/mockData';

export default function DiamondSearchPage() {
    // State
    const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'
    const [diamonds, setDiamonds] = useState([]);
    const [filters, setFilters] = useState({
        shape: [],
        price: [0, 50000],
        carat: [0.3, 5],
        color: [],
        clarity: [],
        cut: [],
    });

    // Load mock data on mount
    useEffect(() => {
        const data = generateDiamonds(200); // Generate 200 diamonds
        setDiamonds(data);
    }, []);

    // Filter Logic
    const filteredDiamonds = useMemo(() => {
        return diamonds.filter(d => {
            const matchShape = filters.shape.length === 0 || filters.shape.includes(d.shape);
            const matchPrice = d.price >= filters.price[0] && d.price <= filters.price[1];
            const matchCarat = d.carat >= filters.carat[0] && d.carat <= filters.carat[1];
            const matchColor = filters.color.length === 0 || filters.color.includes(d.color);
            const matchClarity = filters.clarity.length === 0 || filters.clarity.includes(d.clarity);
            const matchCut = filters.cut.length === 0 || filters.cut.includes(d.cut);

            return matchShape && matchPrice && matchCarat && matchColor && matchClarity && matchCut;
        });
    }, [diamonds, filters]);

    return (
        <div className="flex flex-col min-h-screen bg-background">
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row items-baseline justify-between mb-8 border-b pb-4 gap-4">
                    <div>
                        <h1 className="font-serif text-3xl md:text-4xl text-primary font-bold mb-2">
                            Loose Diamond Search
                        </h1>
                        <p className="text-muted-foreground">
                            {filteredDiamonds.length.toLocaleString()} diamonds found
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Mobile Filter Toggle */}
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="outline" className="lg:hidden gap-2">
                                    <Filter className="w-4 h-4" /> Filters
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left" className="overflow-y-auto">
                                <h2 className="font-heading text-xl font-bold mb-6">Filters</h2>
                                <DiamondFilters filters={filters} setFilters={setFilters} />
                            </SheetContent>
                        </Sheet>

                        {/* View Toggle */}
                        <div className="flex items-center border rounded-md overflow-hidden">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`p-2 hover:bg-secondary/10 transition-colors ${viewMode === 'grid' ? 'bg-secondary/20 text-primary' : 'text-muted-foreground'}`}
                                aria-label="Grid View"
                            >
                                <GridIcon className="w-5 h-5" />
                            </button>
                            <div className="w-px h-full bg-border" />
                            <button
                                onClick={() => setViewMode('table')}
                                className={`p-2 hover:bg-secondary/10 transition-colors ${viewMode === 'table' ? 'bg-secondary/20 text-primary' : 'text-muted-foreground'}`}
                                aria-label="Table View"
                            >
                                <ListIcon className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Desktop Filters */}
                    <aside className="hidden lg:block w-64 flex-shrink-0">
                        <DiamondFilters filters={filters} setFilters={setFilters} />
                    </aside>

                    {/* Results Area */}
                    <main className="flex-1">
                        {viewMode === 'grid' ? (
                            <DiamondGrid diamonds={filteredDiamonds} />
                        ) : (
                            <DiamondTable diamonds={filteredDiamonds} />
                        )}

                        {filteredDiamonds.length > 0 && (
                            <div className="mt-12 text-center">
                                <p className="text-muted-foreground text-sm mb-4">Showing all results</p>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
}
