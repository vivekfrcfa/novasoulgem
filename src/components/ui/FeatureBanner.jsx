import Link from 'next/link';
import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function FeatureBanner({
    title,
    subtitle,
    ctaText,
    ctaLink,
    image,
    align = "left",
    variant = "light",
    className
}) {
    const isDark = variant === "dark";

    return (
        <div className={cn(
            "relative w-full overflow-hidden rounded-lg group",
            isDark ? "bg-primary text-primary-foreground" : "bg-secondary/10 text-primary",
            className
        )}>
            <div className={cn(
                "container mx-auto px-6 py-12 md:py-24 flex flex-col md:flex-row items-center gap-8 md:gap-16",
                align === "right" ? "md:flex-row-reverse" : ""
            )}>
                <div className="flex-1 space-y-6 text-center md:text-left z-10">
                    <h2 className="font-serif text-3xl md:text-5xl font-medium tracking-tight">
                        {title}
                    </h2>
                    {subtitle && (
                        <p className={cn(
                            "text-lg md:text-xl max-w-xl mx-auto md:mx-0",
                            isDark ? "text-primary-foreground/90" : "text-muted-foreground"
                        )}>
                            {subtitle}
                        </p>
                    )}
                    <Button asChild size="lg" variant={isDark ? "secondary" : "default"} className="mt-4">
                        <Link href={ctaLink}>{ctaText}</Link>
                    </Button>
                </div>

                <div className="flex-1 relative w-full h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-xl">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                </div>
            </div>

            {/* Decorative Background Elements */}
            <div className={cn(
                "absolute top-0 w-full h-full opacity-10 pointer-events-none",
                isDark ? "bg-[radial-gradient(circle_at_top_right,var(--secondary),transparent_70%)]" : "bg-[radial-gradient(circle_at_bottom_left,var(--primary),transparent_70%)]"
            )} />
        </div>
    );
}
