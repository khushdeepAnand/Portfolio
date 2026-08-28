import { useEffect, useRef, useState } from 'react';

interface Stat {
    value: number;
    suffix: string;
    label: string;
}

export default function AnimatedStats({ stats }: { stats: Stat[] }) {
    const rootRef = useRef<HTMLDivElement>(null);
    const [started, setStarted] = useState(false);
    const [counts, setCounts] = useState<number[]>(stats.map(() => 0));

    useEffect(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const el = rootRef.current;
        if (!el) return;

        if (reduced || !('IntersectionObserver' in window)) {
            setCounts(stats.map((s) => s.value));
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setStarted(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.35 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [stats]);

    useEffect(() => {
        if (!started) return;
        const duration = 1100;
        const start = performance.now();
        let raf = 0;

        const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setCounts(stats.map((s) => Math.round(s.value * eased)));
            if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [started, stats]);

    return (
        <div class="stats" ref={rootRef}>
            {stats.map((stat, i) => (
                <div class="stat" key={stat.label}>
                    <span class="stat-value">
                        {counts[i]}
                        <span class="stat-suffix">{stat.suffix}</span>
                    </span>
                    <span class="stat-label">{stat.label}</span>
                </div>
            ))}
        </div>
    );
}