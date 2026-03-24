import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ProductCard({ id = "1", title, price, image = "/images/ring.png", metal = "18k White Gold", carat = "1.00 ct." }) {
    return (
        <Link href={`/products/${id}`}>
            <Card className="group overflow-hidden border-transparent hover:border-border hover:shadow-lg transition-all duration-300 cursor-pointer h-full">
                <CardContent className="p-0 relative aspect-square bg-secondary/5 overflow-hidden">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                        <Button variant="secondary" size="sm" className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 font-semibold rounded-full shadow-md">
                            VIEW DETAILS
                        </Button>
                    </div>
                </CardContent>

                <CardFooter className="flex flex-col items-center p-4 text-center">
                    <h3 className="font-medium text-primary text-base mb-1 line-clamp-2 min-h-[3rem]">{title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{metal} | {carat}</p>
                    <p className="font-serif text-lg font-bold text-primary">${price.toLocaleString()}</p>
                </CardFooter>
            </Card>
        </Link>
    );
}
