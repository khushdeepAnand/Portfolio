import { useEffect, useRef, useState } from 'react';

interface Item {
    id: string;
    label: string;
}

export default function MobileMenu({ items }: { items: Item[] }) {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState('');
    const [announcement, setAnnouncement] = useState('');
    const closeTimer = useRef<ReturnType<typeof setTimeout>>();

    useEffect(() => {
        setAnnouncement(open ? 'Menu opened' : 'Menu closed');
    }, [open]);

    useEffect(() => {
        clearTimeout(closeTimer.current);
        document.body.style.overflow = open ? 'hidden' : '';
        if (!open) return;

        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setOpen(false);
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [open]);

    useEffect(() => {
        const sectionIds = items.map((i) => i.id);
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id);
                });
            },
            { rootMargin: '-40% 0px -55% 0px' }
        );
        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, [items]);

    return (
        <>
            <button
                type="button"
                class="menu-btn"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                onClick={() => setOpen((v) => !v)}
            >
                <span class="menu-btn-line" />
                <span class="menu-btn-line" />
            </button>

            <div id="mobile-menu" class={`mobile-menu${open ? ' is-open' : ''}`} aria-hidden={!open} data-open={open}>
                <nav class="mobile-menu-nav" aria-label="Mobile">
                    {items.map((item, i) => (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            class={`mobile-menu-link${active === item.id ? ' is-active' : ''}`}
                            style={{ transitionDelay: `${80 + i * 45}ms` }}
                            onClick={() => setOpen(false)}
                        >
                            <span class="mobile-menu-num mono">0{i + 1}</span>
                            {item.label}
                        </a>
                    ))}
                </nav>
            </div>

            <span class="sr-only" role="status" aria-live="polite">
                {announcement}
            </span>
        </>
    );
}