import { useRef, useState } from 'react';
export function MagneticButton({ children, className = '', onClick, type = 'button', disabled, ariaLabel, }) {
    const ref = useRef(null);
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const handleMove = (e) => {
        if (disabled || !ref.current)
            return;
        if (document.body.classList.contains('animations-off'))
            return;
        const rect = ref.current.getBoundingClientRect();
        const x = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const y = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        setOffset({ x, y });
    };
    const reset = () => setOffset({ x: 0, y: 0 });
    return (<button ref={ref} type={type} disabled={disabled} onClick={onClick} aria-label={ariaLabel} onMouseMove={handleMove} onMouseLeave={reset} style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
            transition: offset.x === 0 && offset.y === 0 ? 'transform 0.35s cubic-bezier(0.22,1,0.36,1)' : 'transform 0.1s ease-out',
        }} className={className}>
      {children}
    </button>);
}
