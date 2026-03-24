import Link from 'next/link';
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export default function ConfiguratorSteps({ currentStep }) {
    const steps = [
        { number: 1, name: 'Choose Setting', link: '/engagement-rings/design-your-own-ring' },
        { number: 2, name: 'Choose Diamond', link: '/engagement-rings/design-your-own-ring/diamond' },
        { number: 3, name: 'Complete Ring', link: '/engagement-rings/design-your-own-ring/complete' },
    ];

    return (
        <div className="w-full bg-secondary/5 py-4 border-b mb-8">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-center gap-4 md:gap-12 text-sm md:text-base">
                    {steps.map((step, index) => {
                        const isCompleted = currentStep > step.number;
                        const isCurrent = currentStep === step.number;

                        return (
                            <div key={step.number} className="flex items-center gap-2">
                                {index > 0 && <div className="h-px w-8 bg-border hidden sm:block" />}

                                <Link
                                    href={step.link}
                                    className={cn(
                                        "flex items-center gap-2 transition-colors",
                                        isCurrent ? "font-bold text-primary" : "text-muted-foreground",
                                        isCompleted ? "text-primary" : ""
                                    )}
                                >
                                    <div className={cn(
                                        "w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all",
                                        isCompleted ? "bg-primary border-primary text-primary-foreground" :
                                            isCurrent ? "border-primary text-primary bg-background" : "border-muted text-muted-foreground"
                                    )}>
                                        {isCompleted ? <Check className="w-4 h-4" /> : step.number}
                                    </div>
                                    <span className="whitespace-nowrap">{step.name}</span>
                                </Link>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
