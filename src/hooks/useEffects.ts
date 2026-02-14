import { useState, useEffect, useCallback } from 'react';

export function useMousePosition() {
    const [position, setPosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            setPosition({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handler);
        return () => window.removeEventListener('mousemove', handler);
    }, []);

    return position;
}

export function useScrollProgress() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handler = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            setProgress(docHeight > 0 ? scrollTop / docHeight : 0);
        };
        window.addEventListener('scroll', handler, { passive: true });
        handler();
        return () => window.removeEventListener('scroll', handler);
    }, []);

    return progress;
}

export function useActiveSection(sectionIds: string[]) {
    const [active, setActive] = useState(sectionIds[0]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActive(entry.target.id);
                    }
                });
            },
            { threshold: 0.35 }
        );

        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, [sectionIds]);

    return active;
}

export function useAntiGravity() {
    const [floatingElements, setFloatingElements] = useState<
        { id: number; x: number; y: number; vx: number; vy: number; char: string }[]
    >([]);

    const scatter = useCallback((x: number, y: number) => {
        const chars = '✦★◆▲●◇▽⬡⬢✧';
        const newElements = Array.from({ length: 12 }, (_, i) => ({
            id: Date.now() + i,
            x,
            y,
            vx: (Math.random() - 0.5) * 15,
            vy: (Math.random() - 0.5) * 15 - 5,
            char: chars[Math.floor(Math.random() * chars.length)],
        }));
        setFloatingElements((prev) => [...prev, ...newElements]);

        setTimeout(() => {
            setFloatingElements((prev) =>
                prev.filter((el) => !newElements.find((ne) => ne.id === el.id))
            );
        }, 2000);
    }, []);

    return { floatingElements, scatter };
}

export function useInView(threshold = 0.2) {
    const [ref, setRef] = useState<HTMLElement | null>(null);
    const [isInView, setIsInView] = useState(false);

    useEffect(() => {
        if (!ref) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                    observer.disconnect();
                }
            },
            { threshold }
        );
        observer.observe(ref);
        return () => observer.disconnect();
    }, [ref, threshold]);

    return { setRef, isInView };
}
