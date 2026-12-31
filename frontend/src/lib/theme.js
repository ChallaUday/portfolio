function hexToRgbChannels(hex) {
    const clean = hex.replace('#', '');
    if (clean.length !== 6)
        return '6 182 212';
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    if ([r, g, b].some(Number.isNaN))
        return '6 182 212';
    return `${r} ${g} ${b}`;
}
export function applySiteTheme(settings) {
    if (!settings)
        return;
    const root = document.documentElement;
    root.style.setProperty('--accent', settings.accentColor || '#06b6d4');
    root.style.setProperty('--accent-rgb', hexToRgbChannels(settings.accentColor || '#06b6d4'));
    root.style.setProperty('--font-heading', `'${settings.fontHeading || 'Space Grotesk'}', system-ui, sans-serif`);
    root.style.setProperty('--font-body', `'${settings.fontBody || 'Inter'}', system-ui, sans-serif`);
    if (settings.animationsEnabled === false) {
        document.body.classList.add('animations-off');
    }
    else {
        document.body.classList.remove('animations-off');
    }
    if (settings.seoTitle) {
        document.title = settings.seoTitle;
    }
    if (settings.seoDescription) {
        let meta = document.querySelector('meta[name="description"]');
        if (!meta) {
            meta = document.createElement('meta');
            meta.setAttribute('name', 'description');
            document.head.appendChild(meta);
        }
        meta.setAttribute('content', settings.seoDescription);
    }
}
export const HEADING_FONTS = ['Space Grotesk', 'Outfit', 'Sora', 'Plus Jakarta Sans', 'Inter'];
export const BODY_FONTS = ['Inter', 'Plus Jakarta Sans', 'Outfit', 'Space Grotesk'];
export const ACCENT_PRESETS = [
    { name: 'Electric Cyan', hex: '#06b6d4' },
    { name: 'Indigo Pulse', hex: '#6366f1' },
    { name: 'Violet Glow', hex: '#8b5cf6' },
    { name: 'Emerald', hex: '#10b981' },
    { name: 'Amber Gold', hex: '#f59e0b' },
    { name: 'Rose', hex: '#f43f5e' },
];
