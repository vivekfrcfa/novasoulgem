"use client";

import { useState, useEffect } from 'react';
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { shapes, cuts, colors, clarities } from '@/lib/mockData';
import { cn } from "@/lib/utils";

export default function DiamondFilters({ filters, setFilters, className }) {

    const handleShapeChange = (shape) => {
        setFilters(prev => {
            const newShapes = prev.shape.includes(shape)
                ? prev.shape.filter(s => s !== shape)
                : [...prev.shape, shape];
            return { ...prev, shape: newShapes };
        });
    };

    const handleRangeChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const handleMultiSelectChange = (key, value) => {
        setFilters(prev => {
            const current = prev[key] || [];
            const updated = current.includes(value)
                ? current.filter(item => item !== value)
                : [...current, value];
            return { ...prev, [key]: updated };
        });
    };

    return (
        <div className={cn("space-y-6", className)}>
            <div>
                <h3 className="font-heading text-lg font-bold mb-4">Shape</h3>
                <div className="grid grid-cols-5 gap-2">
                    {shapes.map(shape => (
                        <button
                            key={shape}
                            onClick={() => handleShapeChange(shape)}
                            className={cn(
                                "flex flex-col items-center justify-center p-2 rounded border text-xs transition-all",
                                filters.shape.includes(shape)
                                    ? "border-secondary bg-secondary/10 text-primary font-medium"
                                    : "border-border hover:border-primary/50 text-muted-foreground"
                            )}
                        >
                            <div className="w-8 h-8 rounded-full bg-primary/10 mb-1" /> {/* Placeholder icon */}
                            {shape}
                        </button>
                    ))}
                </div>
            </div>

            <Accordion type="multiple" defaultValue={['price', 'carat', 'color']} className="w-full">
                <AccordionItem value="price">
                    <AccordionTrigger>Price</AccordionTrigger>
                    <AccordionContent>
                        <div className="px-2 pt-4 pb-2">
                            <Slider
                                defaultValue={[0, 50000]}
                                value={filters.price}
                                max={50000}
                                step={100}
                                onValueChange={(val) => handleRangeChange('price', val)}
                                className="mb-4"
                            />
                            <div className="flex justify-between text-sm text-muted-foreground">
                                <span>${filters.price[0].toLocaleString()}</span>
                                <span>${filters.price[1].toLocaleString()}</span>
                            </div>
                        </div>
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="carat">
                    <AccordionTrigger>Carat</AccordionTrigger>
                    <AccordionContent>
                        <div className="px-2 pt-4 pb-2">
                            <Slider
                                defaultValue={[0.3, 5]}
                                value={filters.carat}
                                min={0.3}
                                max={5}
                                step={0.1}
                                onValueChange={(val) => handleRangeChange('carat', val)}
                                className="mb-4"
                            />
                            <div className="flex justify-between text-sm text-muted-foreground">
                                <span>{filters.carat[0]} ct</span>
                                <span>{filters.carat[1]} ct</span>
                            </div>
                        </div>
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="color">
                    <AccordionTrigger>Color</AccordionTrigger>
                    <AccordionContent>
                        <div className="flex flex-wrap gap-2">
                            {colors.map(c => (
                                <Button
                                    key={c}
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleMultiSelectChange('color', c)}
                                    className={cn(
                                        "w-10",
                                        filters.color.includes(c) && "bg-primary text-primary-foreground hover:bg-primary/90"
                                    )}
                                >
                                    {c}
                                </Button>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="clarity">
                    <AccordionTrigger>Clarity</AccordionTrigger>
                    <AccordionContent>
                        <div className="flex flex-wrap gap-2">
                            {clarities.map(c => (
                                <Button
                                    key={c}
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleMultiSelectChange('clarity', c)}
                                    className={cn(
                                        filters.clarity.includes(c) && "bg-primary text-primary-foreground hover:bg-primary/90"
                                    )}
                                >
                                    {c}
                                </Button>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="cut">
                    <AccordionTrigger>Cut</AccordionTrigger>
                    <AccordionContent>
                        <div className="flex flex-wrap gap-2">
                            {cuts.map(c => (
                                <Button
                                    key={c}
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleMultiSelectChange('cut', c)}
                                    className={cn(
                                        filters.cut.includes(c) && "bg-primary text-primary-foreground hover:bg-primary/90"
                                    )}
                                >
                                    {c}
                                </Button>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    );
}
