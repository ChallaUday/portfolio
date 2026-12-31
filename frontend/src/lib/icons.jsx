import { Award, Briefcase, Cloud, Code2, Cpu, Database, ExternalLink, Figma, FileCode2, Github, Globe, GraduationCap, Layers, Layout, Linkedin, Mail, Palette, Rocket, Server, Shield, Smartphone, Sparkles, Terminal, Twitter, Wrench, Youtube, Instagram, } from 'lucide-react';
const ICON_MAP = {
    Award,
    Briefcase,
    Cloud,
    Code2,
    Cpu,
    Database,
    ExternalLink,
    Figma,
    FileCode2,
    Github,
    Globe,
    GraduationCap,
    Instagram,
    Layers,
    Layout,
    Linkedin,
    Mail,
    Palette,
    Rocket,
    Server,
    Shield,
    Smartphone,
    Sparkles,
    Terminal,
    Twitter,
    Wrench,
    Youtube,
};
export const AVAILABLE_ICONS = Object.keys(ICON_MAP);
export function DynamicIcon({ name, className = 'w-5 h-5' }) {
    const Icon = (name && ICON_MAP[name]) || Sparkles;
    return <Icon className={className}/>;
}
