import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MotionConfig } from 'framer-motion';
import { Toaster } from 'sonner';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminLayout } from './pages/admin/AdminLayout';
import { DashboardPage } from './pages/admin/DashboardPage';
import { ProfileSettingsPage } from './pages/admin/ProfileSettingsPage';
import { SkillsAdminPage } from './pages/admin/SkillsAdminPage';
import { MessagesInboxPage } from './pages/admin/MessagesInboxPage';
import { ThemeSeoPage } from './pages/admin/ThemeSeoPage';
import { GenericCrudPage } from './pages/admin/GenericCrudPage';
import { achievementsConfig, blogsConfig, certificationsConfig, educationsConfig, experiencesConfig, projectsConfig, servicesConfig, socialsConfig, testimonialsConfig, } from './pages/admin/sectionConfigs';
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 1,
            refetchOnWindowFocus: false,
        },
    },
});
export function App() {
    return (<QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <MotionConfig reducedMotion="user">
            <BrowserRouter>
              <Routes>
                {/* Public routes */}
                <Route path="/" element={<HomePage />}/>
                <Route path="/projects/:slug" element={<ProjectDetailPage />}/>
                <Route path="/blog/:slug" element={<BlogPostPage />}/>

                {/* Admin auth */}
                <Route path="/admin/login" element={<AdminLoginPage />}/>

                {/* Protected admin CMS */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<DashboardPage />}/>
                    <Route path="profile" element={<ProfileSettingsPage />}/>
                    <Route path="socials" element={<GenericCrudPage config={socialsConfig}/>}/>
                    <Route path="skills" element={<SkillsAdminPage />}/>
                    <Route path="experiences" element={<GenericCrudPage config={experiencesConfig}/>}/>
                    <Route path="projects" element={<GenericCrudPage config={projectsConfig}/>}/>
                    <Route path="services" element={<GenericCrudPage config={servicesConfig}/>}/>
                    <Route path="educations" element={<GenericCrudPage config={educationsConfig}/>}/>
                    <Route path="certifications" element={<GenericCrudPage config={certificationsConfig}/>}/>
                    <Route path="achievements" element={<GenericCrudPage config={achievementsConfig}/>}/>
                    <Route path="testimonials" element={<GenericCrudPage config={testimonialsConfig}/>}/>
                    <Route path="blogs" element={<GenericCrudPage config={blogsConfig}/>}/>
                    <Route path="messages" element={<MessagesInboxPage />}/>
                    <Route path="theme" element={<ThemeSeoPage />}/>
                  </Route>
                </Route>

                <Route path="*" element={<Navigate to="/" replace/>}/>
              </Routes>
            </BrowserRouter>
            <Toaster position="bottom-right" richColors theme="dark"/>
          </MotionConfig>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>);
}
export default App;
