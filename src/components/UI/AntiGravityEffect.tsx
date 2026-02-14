import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Particle {
    id: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    char: string;
    color: string;
    size: number;
}

export default function AntiGravityEffect() {
    const [particles, setParticles] = useState<Particle[]>([]);

    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            const chars = ['✦', '★', '◆', '▲', '●', '◇', '▽', '⬡', '⬢', '✧', '⚡', '✺'];
            const colors = ['#00f5ff', '#b44aff', '#ff2d95', '#00ff88', '#4d7cff', '#ff9900'];

            const newParticles: Particle[] = Array.from({ length: 8 }, (_, i) => ({
                id: Date.now() + i,
                x: e.clientX,
                y: e.clientY,
                vx: (Math.random() - 0.5) * 200,
                vy: (Math.random() - 0.5) * 200 - 100,
                char: chars[Math.floor(Math.random() * chars.length)],
                color: colors[Math.floor(Math.random() * colors.length)],
                size: 10 + Math.random() * 16,
            }));

            setParticles((prev) => [...prev, ...newParticles]);

            setTimeout(() => {
                setParticles((prev) =>
                    prev.filter((p) => !newParticles.find((np) => np.id === p.id))
                );
            }, 1500);
        };

        window.addEventListener('click', handleClick);
        return () => window.removeEventListener('click', handleClick);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-[60]">
            <AnimatePresence>
                {particles.map((p) => (
                    <motion.span
                        key={p.id}
                        initial={{
                            x: p.x,
                            y: p.y,
                            scale: 0,
                            opacity: 1,
                        }}
                        animate={{
                            x: p.x + p.vx,
                            y: p.y + p.vy,
                            scale: [0, 1.2, 0.8],
                            opacity: [1, 0.8, 0],
                            rotate: Math.random() * 360,
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                        className="absolute"
                        style={{
                            color: p.color,
                            fontSize: `${p.size}px`,
                            textShadow: `0 0 10px ${p.color}`,
                            filter: 'blur(0.5px)',
                        }}
                    >
                        {p.char}
                    </motion.span>
                ))}
            </AnimatePresence>
        </div>
    );
}
