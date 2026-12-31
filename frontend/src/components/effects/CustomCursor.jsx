import { useEffect, useState } from 'react';
export function CustomCursor({ enabled }) {
    const [pos, setPos] = useState({ x: -100, y: -100 });
    const [hovering, setHovering] = useState(false);
    const [active, setActive] = useState(false);
    useEffect(() => {
        const isDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!enabled || !isDesktop || reduced) {
            document.body.classList.remove('custom-cursor-active');
            setActive(false);
            return;
        }
        document.body.classList.add('custom-cursor-active');
        setActive(true);
        const onMove = (e) => {
            setPos({ x: e.clientX, y: e.clientY });
            const target = e.target;
            setHovering(Boolean(target?.closest('a, button, [role="button"], input, textarea, select')));
        };
        window.addEventListener('mousemove', onMove);
        return () => {
            window.removeEventListener('mousemove', onMove);
            document.body.classList.remove('custom-cursor-active');
        };
    }, [enabled]);
    if (!active)
        return null;
    return (<>
      <div className="pointer-events-none fixed z-[90] w-2 h-2 rounded-full accent-bg -translate-x-1/2 -translate-y-1/2 transition-transform duration-75" style={{ left: pos.x, top: pos.y }} aria-hidden="true"/>
      <div className={`pointer-events-none fixed z-[89] rounded-full border border-[var(--accent)] -translate-x-1/2 -translate-y-1/2 transition-all duration-150 ${hovering ? 'w-11 h-11 opacity-75 bg-[rgba(var(--accent-rgb)/0.1)]' : 'w-7 h-7 opacity-40'}`} style={{ left: pos.x, top: pos.y }} aria-hidden="true"/>
    </>);
}
