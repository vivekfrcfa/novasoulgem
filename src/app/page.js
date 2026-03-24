import Link from 'next/link';
import Image from 'next/image';
import Hero from '@/components/layout/Hero';
import CategoryGrid from '@/components/ui/CategoryGrid';
import FeatureBanner from '@/components/ui/FeatureBanner';
import ProductCard from '@/components/ui/ProductCard';
import { Button } from "@/components/ui/button";
import { Truck, ShieldCheck, RefreshCw, Star } from "lucide-react";

export default function Home() {
  const featuredProducts = [
    { id: 1, title: 'Classic Solitaire Engagement Ring', price: 1250, image: '/images/ring.png', metal: 'Platinum', carat: '1.00 ct' },
    { id: 2, title: 'French Pave Diamond Engagement Ring', price: 1890, image: '/images/ring.png', metal: '18k White Gold', carat: '1.20 ct' },
    { id: 3, title: 'Studio Empress Diamond Engagement Ring', price: 2400, image: '/images/ring.png', metal: '18k Yellow Gold', carat: '1.50 ct' },
    { id: 4, title: 'Petite Twist Diamond Engagement Ring', price: 980, image: '/images/ring.png', metal: '14k Rose Gold', carat: '0.90 ct' },
  ];

  const shapes = [
    { name: 'Round', image: '/images/ring.png' }, // Using placeholder ring image for now as shape icons
    { name: 'Princess', image: '/images/ring.png' },
    { name: 'Cushion', image: '/images/ring.png' },
    { name: 'Oval', image: '/images/ring.png' },
    { name: 'Emerald', image: '/images/ring.png' },
    { name: 'Pear', image: '/images/ring.png' },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />

      <CategoryGrid />

      {/* Feature: Design Your Own */}
      <section className="py-8 px-4">
        <FeatureBanner
          title="Design Your Own Ring"
          subtitle="Start with a setting or a diamond. Create a ring as unique as your love."
          ctaText="Start Designing"
          ctaLink="/engagement-rings"
          image="/images/hero.png" // Reusing hero image for now
          variant="dark"
          align="left"
        />
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">Trending Engagement Rings</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Explore our most coveted designs, crafted to perfection.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="px-8 shadow-lg hover:shadow-xl transition-all">
              <Link href="/engagement-rings">View All Rings</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Shop by Shape */}
      <section className="py-16 bg-secondary/5">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-2xl md:text-3xl text-center mb-10 font-bold text-primary">Shop by Diamond Shape</h2>
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            {shapes.map((shape) => (
              <Link key={shape.name} href="/diamonds" className="group flex flex-col items-center gap-3">
                <div className="relative w-24 h-24 bg-white rounded-full shadow-sm flex items-center justify-center group-hover:shadow-md group-hover:-translate-y-1 transition-all duration-300">
                  {/* Placeholder for shape icon */}
                  <Star className="w-10 h-10 text-primary/40 group-hover:text-secondary transition-colors" strokeWidth={1} />
                </div>
                <span className="font-medium text-primary group-hover:text-secondary transition-colors">{shape.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Feature: Education / Value */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <Truck className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Free Secure Shipping</h3>
              <p className="text-muted-foreground">Fast, free, and fully insured delivery on every order.</p>
            </div>
            <div className="p-6">
              <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <RefreshCw className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">30-Day Returns</h3>
              <p className="text-muted-foreground">Detailed inspection and free returns if you're not 100% satisfied.</p>
            </div>
            <div className="p-6">
              <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Lifetime Warranty</h3>
              <p className="text-muted-foreground">We stand by the quality of our craftsmanship forever.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
