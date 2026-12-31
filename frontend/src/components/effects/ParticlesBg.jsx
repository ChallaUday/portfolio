import { useEffect, useRef } from 'react';
export function ParticlesBg({ enabled }) {
    const canvasRef = useRef(null);
    useEffect(() => {
        if (!enabled)
            return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
            return;
        const canvas = canvasRef.current;
        if (!canvas)
            return;
        const ctx = canvas.getContext('2d');
        if (!ctx)
            return;
        let rafId = 0;
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);
        const count = Math.min(36, Math.floor(window.innerWidth / 40));
        const particles = Array.from({ length: count }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 1.6 + 0.5,
            vx: (Math.random() - 0.5) * 0.28,
            vy: (Math.random() - 0.5) * 0.28,
            alpha: Math.random() * 0.35 + 0.1,
        }));
        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim() || '6 182 212';
            for (const p of particles) {
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0)
                    p.x = canvas.width;
                if (p.x > canvas.width)
                    p.x = 0;
                if (p.y < 0)
                    p.y = canvas.height;
                if (p.y > canvas.height)
                    p.y = 0;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgb(${accent} / ${p.alpha})`;
                ctx.fill();
            }
            rafId = requestAnimationFrame(draw);
        };
        draw();
        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('resize', resize);
        };
    }, [enabled]);
    if (!enabled)
        return null;
    return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 -z-10 opacity-70" aria-hidden="true"/>;
}
