import { useEffect, useState } from 'react';
export function useActiveSection(sectionIds) {
    const [activeId, setActiveId] = useState(sectionIds[0] || '');
    useEffect(() => {
        if (!sectionIds.length)
            return;
        const observer = new IntersectionObserver((entries) => {
            const visible = entries
                .filter((e) => e.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
            if (visible[0]?.target?.id) {
                setActiveId(visible[0].target.id);
            }
        }, { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] });
        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (el)
                observer.observe(el);
        });
        return () => observer.disconnect();
    }, [sectionIds.join(',')]);
    return activeId;
}
