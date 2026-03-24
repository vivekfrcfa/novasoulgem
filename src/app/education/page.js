import Link from 'next/link';
import { BookOpen, Ruler, Hammer } from "lucide-react";

export const metadata = {
    title: 'Education | Nova Soul Gem',
    description: 'Learn everything you need to know about buying diamonds and jewelry.',
};

export default function EducationPage() {
    const guides = [
        { title: 'Diamond Guide', icon: <BookOpen className="w-8 h-8" />, desc: 'Learn about the 4Cs: Cut, Color, Clarity, and Carat.' },
        { title: 'Metal Education', icon: <Hammer className="w-8 h-8" />, desc: 'Understand the differences between Platinum, Gold, and Silver.' },
        { title: 'Ring Size Guide', icon: <Ruler className="w-8 h-8" />, desc: 'Find the perfect fit with our printable ring sizer.' },
    ];

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-16">
                <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">Education Center</h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Become an expert before you buy. Our comprehensive guides cover everything from diamond quality to jewelry care.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {guides.map((guide) => (
                    <div key={guide.title} className="p-8 border rounded-lg hover:shadow-lg transition-shadow text-center">
                        <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                            {guide.icon}
                        </div>
                        <h2 className="text-2xl font-bold text-primary mb-4">{guide.title}</h2>
                        <p className="text-muted-foreground mb-6">{guide.desc}</p>
                        <Link href="#" className="text-primary font-medium hover:underline">Read Guide &rarr;</Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
