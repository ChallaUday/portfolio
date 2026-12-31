import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Loader2 } from 'lucide-react';
import { api } from '../lib/api';
import { applySiteTheme } from '../lib/theme';
import { Preloader } from '../components/effects/Preloader';
import { AuroraBackground } from '../components/effects/AuroraBackground';
import { ParticlesBg } from '../components/effects/ParticlesBg';
import { CustomCursor } from '../components/effects/CustomCursor';
import { CommandMenu } from '../components/effects/CommandMenu';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { SkillsSection } from '../components/sections/SkillsSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { EducationSection } from '../components/sections/EducationSection';
import { CertificationsSection } from '../components/sections/CertificationsSection';
import { AchievementsSection } from '../components/sections/AchievementsSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { BlogSection } from '../components/sections/BlogSection';
import { GitHubActivitySection } from '../components/sections/GitHubActivitySection';
import { ResumeSection } from '../components/sections/ResumeSection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { CalloutBanner } from '../components/sections/CalloutBanner';
import { ContactSection } from '../components/sections/ContactSection';
export function HomePage() {
    const [commandOpen, setCommandOpen] = useState(false);
    const { data, isLoading, isError } = useQuery({
        queryKey: ['portfolio'],
        queryFn: async () => (await api.get('/public/portfolio')).data,
    });
    useEffect(() => {
        if (data?.settings) {
            applySiteTheme(data.settings);
        }
    }, [data?.settings]);
    // Track unique session visit
    useEffect(() => {
        const key = 'portfolio_visit_tracked';
        if (!sessionStorage.getItem(key)) {
            sessionStorage.setItem(key, '1');
            api.post('/public/track', { type: 'VISIT', path: '/' }).catch(() => { });
        }
    }, []);
    // Ctrl+K / Cmd+K shortcut
    useEffect(() => {
        const onKey = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setCommandOpen((v) => !v);
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);
    const sections = useMemo(() => {
        if (!data)
            return [];
        const list = [{ id: 'about', label: 'About' }];
        if (data.skillCategories.length)
            list.push({ id: 'skills', label: 'Skills' });
        if (data.experiences.length)
            list.push({ id: 'experience', label: 'Experience' });
        if (data.projects.length)
            list.push({ id: 'projects', label: 'Projects' });
        if (data.services.length)
            list.push({ id: 'services', label: 'Services' });
        if (data.educations.length)
            list.push({ id: 'education', label: 'Education' });
        if (data.certifications.length)
            list.push({ id: 'certifications', label: 'Certifications' });
        if (data.achievements.length)
            list.push({ id: 'achievements', label: 'Achievements' });
        if (data.testimonials.length)
            list.push({ id: 'testimonials', label: 'Testimonials' });
        if (data.blogs.length)
            list.push({ id: 'blog', label: 'Blog' });
        if (data.settings.githubUsername?.trim())
            list.push({ id: 'github', label: 'GitHub' });
        if (data.settings.resumeUrl)
            list.push({ id: 'resume', label: 'Resume' });
        list.push({ id: 'process', label: 'Process' });
        list.push({ id: 'contact', label: 'Contact' });
        return list;
    }, [data]);
    if (isLoading) {
        return (<div className="min-h-screen flex items-center justify-center bg-[var(--bg)]">
        <Loader2 className="w-8 h-8 animate-spin accent-text"/>
      </div>);
    }
    if (isError || !data) {
        return (<div className="min-h-screen flex items-center justify-center px-4 text-center">
        <div className="glass rounded-2xl p-8 max-w-md space-y-2">
          <h1 className="text-xl font-bold">Unable to load portfolio</h1>
          <p className="text-sm text-[var(--text-muted)]">
            Please make sure the backend API server is running on port 5000.
          </p>
        </div>
      </div>);
    }
    const animationsOn = data.settings.animationsEnabled !== false;
    return (<div className="relative min-h-screen">
      <Preloader initials={data.settings.initials} enabled={animationsOn}/>
      <AuroraBackground />
      <ParticlesBg enabled={animationsOn}/>
      <CustomCursor enabled={animationsOn}/>
      <CommandMenu open={commandOpen} onClose={() => setCommandOpen(false)} sections={sections}/>

      <Navbar initials={data.settings.initials} fullName={data.settings.fullName} sections={sections} onOpenCommand={() => setCommandOpen(true)}/>

      <main>
        <HeroSection settings={data.settings} socials={data.socials} hasProjects={data.projects.length > 0}/>
        <AboutSection settings={data.settings}/>
        <SkillsSection categories={data.skillCategories}/>
        <ExperienceSection items={data.experiences}/>
        <ProjectsSection projects={data.projects}/>
        <ServicesSection items={data.services}/>
        <EducationSection items={data.educations}/>
        <CertificationsSection items={data.certifications}/>
        <AchievementsSection items={data.achievements}/>
        <TestimonialsSection items={data.testimonials}/>
        <BlogSection posts={data.blogs}/>
        <GitHubActivitySection username={data.settings.githubUsername}/>
        <ResumeSection settings={data.settings}/>
        <ProcessSection />
        <CalloutBanner settings={data.settings}/>
        <ContactSection settings={data.settings} socials={data.socials}/>
      </main>

      <Footer settings={data.settings} socials={data.socials} sections={sections}/>
    </div>);
}
