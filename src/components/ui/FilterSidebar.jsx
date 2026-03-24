"use client";

import { useState } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
// The original file had a Label import and comments about it. The new code uses a standard HTML label, so the Label import is no longer needed.
// I will remove the Label import and the related comments as they are not relevant to the new code.

export default function FilterSidebar() {
    const [priceRange, setPriceRange] = useState([1000, 50000]);

    const filters = [
        {
            id: 'metal',
            name: 'Metal',
            options: ['Platinum', '18k White Gold', '18k Yellow Gold', '14k Rose Gold', 'Silver']
        },
        {
            id: 'shape',
            name: 'Diamond Shape',
            options: ['Round', 'Princess', 'Cushion', 'Oval', 'Emerald', 'Pear']
        },
        {
            id: 'style',
            name: 'Ring Style',
            options: ['Solitaire', 'Halo', 'Vintage', 'Sidestone', 'Three-Stone']
        }
    ];

    return (
        <aside className="w-full lg:w-64 space-y-6">
            <div className="pb-4 border-b">
                <h3 className="font-heading text-lg font-semibold">Filters</h3>
            </div>

            <Accordion type="multiple" defaultValue={['price', 'metal', 'shape', 'style']} className="w-full">
                <AccordionItem value="price">
                    <AccordionTrigger className="text-base font-medium">Price</AccordionTrigger>
                    <AccordionContent>
                        <div className="px-1 py-4">
                            <Slider
                                defaultValue={[1000, 50000]}
                                max={100000}
                                step={100}
                                value={priceRange}
                                onValueChange={setPriceRange}
                                className="my-4"
                            />
                            <div className="flex justify-between text-sm text-muted-foreground">
                                <span>${priceRange[0].toLocaleString()}</span>
                                <span>${priceRange[1].toLocaleString()}</span>
                            </div>
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {filters.map((section) => (
                    <AccordionItem key={section.id} value={section.id}>
                        <AccordionTrigger className="text-base font-medium">{section.name}</AccordionTrigger>
                        <AccordionContent>
                            <div className="space-y-3 pt-2">
                                {section.options.map((option, optionIdx) => (
                                    <div key={optionIdx} className="flex items-center space-x-2">
                                        <Checkbox id={`${section.id}-${optionIdx}`} />
                                        <label
                                            htmlFor={`${section.id}-${optionIdx}`}
                                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                                        >
                                            {option}
                                        </label>
                                    </div>
                                ))}
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </aside>
    );
}
