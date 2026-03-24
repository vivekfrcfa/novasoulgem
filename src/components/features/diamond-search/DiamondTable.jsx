"use client";

import { Button } from "@/components/ui/button";
import Image from 'next/image';
import Link from 'next/link';

export default function DiamondTable({ diamonds }) {
    if (diamonds.length === 0) {
        return <div className="text-center py-20 text-muted-foreground">No diamonds found matching your criteria.</div>;
    }

    return (
        <div className="overflow-x-auto border rounded-lg">
            <table className="w-full text-sm text-left">
                <thead className="bg-secondary/10 text-primary uppercase text-xs font-bold">
                    <tr>
                        <th className="px-4 py-3">Inage</th>
                        <th className="px-4 py-3">Shape</th>
                        <th className="px-4 py-3">Carat</th>
                        <th className="px-4 py-3">Color</th>
                        <th className="px-4 py-3">Clarity</th>
                        <th className="px-4 py-3">Cut</th>
                        <th className="px-4 py-3">Depth %</th>
                        <th className="px-4 py-3">Table %</th>
                        <th className="px-4 py-3">Price</th>
                        <th className="px-4 py-3 text-right">Action</th>
                    </tr>
                </thead>
                <tbody className="divide-y">
                    {diamonds.map((diamond) => (
                        <tr key={diamond.id} className="hover:bg-accent/5 transition-colors group">
                            <td className="px-4 py-2">
                                <div className="relative w-10 h-10">
                                    <Image src={diamond.image} alt={diamond.shape} fill className="object-contain" />
                                </div>
                            </td>
                            <td className="px-4 py-3 font-medium">{diamond.shape}</td>
                            <td className="px-4 py-3">{diamond.carat}</td>
                            <td className="px-4 py-3">{diamond.color}</td>
                            <td className="px-4 py-3">{diamond.clarity}</td>
                            <td className="px-4 py-3">{diamond.cut}</td>
                            <td className="px-4 py-3 text-muted-foreground">{diamond.depth}</td>
                            <td className="px-4 py-3 text-muted-foreground">{diamond.table}</td>
                            <td className="px-4 py-3 font-bold">${diamond.price.toLocaleString()}</td>
                            <td className="px-4 py-3 text-right">
                                <Button size="sm" variant="ghost" className="opacity-0 group-hover:opacity-100 transition-opacity" asChild>
                                    <Link href={`/products/${diamond.id}`}>View</Link>
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
