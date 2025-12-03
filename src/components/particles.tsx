'use client';
import { useEffect, useState } from 'react';

export default function Particles() {
    const [particles, setParticles] = useState<any[]>([]);

    useEffect(() => {
        const newParticles = Array.from({ length: 50 }).map(() => ({
            id: Math.random(),
            left: `${Math.random() * 100}%`,
            size: `${Math.random() * 2 + 1}px`,
            duration: `${Math.random() * 10 + 10}s`,
            delay: `${Math.random() * -20}s`,
        }));
        setParticles(newParticles);
    }, []);

    return (
        <div className="absolute inset-0 -z-10 overflow-hidden">
            {particles.map(p => (
                <div
                    key={p.id}
                    className="particle"
                    style={{
                        left: p.left,
                        width: p.size,
                        height: p.size,
                        animationDuration: p.duration,
                        animationDelay: p.delay,
                    }}
                />
            ))}
        </div>
    );
}
