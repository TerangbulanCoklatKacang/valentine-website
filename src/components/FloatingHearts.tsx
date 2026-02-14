import { useState, useEffect } from 'react';

interface FloatingHeart {
    id: number;
    left: number;
    size: number;
    duration: number;
    delay: number;
    opacity: number;
}

const FloatingHearts = () => {
    const [hearts, setHearts] = useState<FloatingHeart[]>([]);

    useEffect(() => {
        const generateHearts = () => {
            const newHearts: FloatingHeart[] = Array.from({ length: 15 }, (_, i) => ({
                id: i,
                left: Math.random() * 100,
                size: Math.random() * 16 + 8,
                duration: Math.random() * 8 + 10,
                delay: Math.random() * 12,
                opacity: Math.random() * 0.3 + 0.1,
            }));
            setHearts(newHearts);
        };

        generateHearts();
    }, []);

    return (
        <div className="floating-hearts-container">
            {hearts.map((heart) => (
                <div
                    key={heart.id}
                    className="floating-heart"
                    style={{
                        left: `${heart.left}%`,
                        fontSize: `${heart.size}px`,
                        animationDuration: `${heart.duration}s, ${heart.duration * 0.4}s`,
                        animationDelay: `${heart.delay}s, ${heart.delay}s`,
                        color: heart.id % 3 === 0
                            ? 'rgba(232, 77, 110, 0.3)'
                            : heart.id % 3 === 1
                                ? 'rgba(247, 164, 180, 0.4)'
                                : 'rgba(250, 197, 207, 0.35)',
                    }}
                >
                    ♥
                </div>
            ))}
        </div>
    );
};

export default FloatingHearts;
