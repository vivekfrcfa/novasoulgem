export const shapes = [
    'Round', 'Princess', 'Cushion', 'Oval', 'Emerald', 'Pear', 'Radiant', 'Asscher', 'Marquise', 'Heart'
];

export const cuts = ['Ideal', 'Excellent', 'Very Good', 'Good'];
export const colors = ['D', 'E', 'F', 'G', 'H', 'I', 'J', 'K'];
export const clarities = ['FL', 'IF', 'VVS1', 'VVS2', 'VS1', 'VS2', 'SI1', 'SI2'];

// Deterministic pseudo-random number generator for consistent results across renders
function seededRandom(seed) {
    var x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
}

export function generateDiamonds(count = 500) {
    return Array.from({ length: count }).map((_, i) => {
        const seed = i * 123.45; // specific seed for each item
        const shape = shapes[Math.floor(seededRandom(seed) * shapes.length)];
        const carat = 0.3 + (seededRandom(seed + 1) * 2.7); // 0.3 to 3.0
        const cut = cuts[Math.floor(seededRandom(seed + 2) * cuts.length)];
        const color = colors[Math.floor(seededRandom(seed + 3) * colors.length)];
        const clarity = clarities[Math.floor(seededRandom(seed + 4) * clarities.length)];

        // Price calculation logic (rough approximation)
        let basePrice = 500;
        basePrice *= carat * 3000;
        if (cut === 'Ideal') basePrice *= 1.2;
        if (color === 'D' || color === 'E') basePrice *= 1.3;
        if (clarity === 'FL' || clarity === 'IF') basePrice *= 1.5;

        return {
            id: `d-${i}`,
            shape,
            carat: parseFloat(carat.toFixed(2)),
            cut,
            color,
            clarity,
            price: Math.floor(basePrice),
            image: '/images/ring.png', // Placeholder
            certificate: 'GIA',
            depth: (59 + seededRandom(seed + 5) * 4).toFixed(1),
            table: (53 + seededRandom(seed + 6) * 7).toFixed(0),
        };
    });
}
