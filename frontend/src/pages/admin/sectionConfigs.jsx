import { DynamicIcon } from '../../lib/icons';
export const socialsConfig = {
    endpoint: 'socials',
    queryKey: 'admin-socials',
    title: 'Social Links',
    subtitle: 'Drag to reorder social profiles shown in your Hero and Footer.',
    addLabel: 'Add Social',
    defaultValues: { platform: '', label: '', url: '', icon: 'Globe' },
    fields: [
        { name: 'platform', label: 'Platform', type: 'text', required: true, placeholder: 'GitHub, LinkedIn, X...' },
        { name: 'label', label: 'Label', type: 'text', required: true, placeholder: '@yourusername' },
        { name: 'url', label: 'Profile URL', type: 'url', required: true, placeholder: 'https://github.com/...' },
        { name: 'icon', label: 'Icon', type: 'icon' },
    ],
    renderItem: (item) => (<div className="flex items-center gap-3 min-w-0">
      <div className="w-9 h-9 rounded-xl bg-[rgba(var(--accent-rgb)/0.14)] accent-text flex items-center justify-center shrink-0">
        <DynamicIcon name={item.icon} className="w-4 h-4"/>
      </div>
      <div className="min-w-0">
        <p className="font-semibold text-sm truncate">{item.platform}</p>
        <p className="text-xs text-[var(--text-muted)] truncate">{item.url}</p>
      </div>
    </div>),
};
export const experiencesConfig = {
    endpoint: 'experiences',
    queryKey: 'admin-experiences',
    title: 'Experience',
    subtitle: 'Add real work history or internships. Drag to reorder timeline.',
    addLabel: 'Add Experience',
    defaultValues: { role: '', company: '', location: '', startDate: '', endDate: '', isCurrent: false, description: '', highlights: '' },
    fields: [
        { name: 'role', label: 'Role / Title', type: 'text', required: true },
        { name: 'company', label: 'Company', type: 'text', required: true },
        { name: 'location', label: 'Location', type: 'text' },
        { name: 'startDate', label: 'Start Date', type: 'text', required: true, placeholder: 'Jan 2025' },
        { name: 'endDate', label: 'End Date', type: 'text', placeholder: 'Leave empty if current' },
        { name: 'isCurrent', label: 'Currently working here', type: 'checkbox' },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'highlights', label: 'Highlights (one per line)', type: 'lines' },
    ],
    renderItem: (item) => (<div className="min-w-0">
      <p className="font-semibold text-sm truncate">{item.role} <span className="text-[var(--text-muted)] font-normal">@ {item.company}</span></p>
      <p className="text-xs text-[var(--text-soft)]">{item.startDate} — {item.isCurrent ? 'Present' : item.endDate || 'N/A'}</p>
    </div>),
};
export const projectsConfig = {
    endpoint: 'projects',
    queryKey: 'admin-projects',
    title: 'Projects',
    subtitle: 'Manage filterable 3D-tilt cards and full detail pages.',
    addLabel: 'Add Project',
    defaultValues: {
        title: '', slug: '', category: 'Web App', shortDesc: '', problem: '', solution: '', myRole: '',
        techStack: '', thumbnailUrl: '', screenshots: '', githubUrl: '', liveUrl: '', featured: false,
    },
    fields: [
        { name: 'title', label: 'Project Title', type: 'text', required: true },
        { name: 'slug', label: 'Slug (optional, auto-generated)', type: 'text', placeholder: 'my-awesome-app' },
        { name: 'category', label: 'Category', type: 'text', required: true, placeholder: 'Web App, API, Mobile...' },
        { name: 'shortDesc', label: 'Short Summary (card)', type: 'textarea', required: true },
        { name: 'problem', label: 'Problem Statement', type: 'textarea' },
        { name: 'solution', label: 'Solution Built', type: 'textarea' },
        { name: 'myRole', label: 'My Role', type: 'textarea' },
        { name: 'techStack', label: 'Tech Stack (comma-separated)', type: 'tags', placeholder: 'React, Node.js, PostgreSQL' },
        { name: 'thumbnailUrl', label: 'Thumbnail Image', type: 'image' },
        { name: 'screenshots', label: 'Additional Screenshot URLs (one per line)', type: 'lines' },
        { name: 'githubUrl', label: 'GitHub URL', type: 'url', placeholder: 'https://github.com/...' },
        { name: 'liveUrl', label: 'Live Demo URL', type: 'url', placeholder: 'https://...' },
        { name: 'featured', label: 'Featured Project', type: 'checkbox' },
    ],
    renderItem: (item) => (<div className="flex items-center gap-3 min-w-0">
      {item.thumbnailUrl ? (<img src={item.thumbnailUrl} alt={item.title} className="w-12 h-9 rounded-lg object-cover border border-[var(--border)] shrink-0"/>) : (<div className="w-12 h-9 rounded-lg bg-white/5 border border-[var(--border)] shrink-0"/>)}
      <div className="min-w-0">
        <p className="font-semibold text-sm truncate">
          {item.title}
          {item.featured && <span className="ml-2 text-[10px] px-2 py-0.5 rounded-full bg-[rgba(var(--accent-rgb)/0.16)] accent-text">Featured</span>}
        </p>
        <p className="text-xs text-[var(--text-muted)] truncate">{item.category} · {item.techStack?.join(', ')}</p>
      </div>
    </div>),
};
export const servicesConfig = {
    endpoint: 'services',
    queryKey: 'admin-services',
    title: 'Services',
    subtitle: 'Highlight what you can build or help clients with.',
    addLabel: 'Add Service',
    defaultValues: { title: '', description: '', icon: 'Layers' },
    fields: [
        { name: 'title', label: 'Service Title', type: 'text', required: true },
        { name: 'description', label: 'Description', type: 'textarea', required: true },
        { name: 'icon', label: 'Icon', type: 'icon' },
    ],
    renderItem: (item) => (<div className="flex items-center gap-3 min-w-0">
      <div className="w-9 h-9 rounded-xl bg-[rgba(var(--accent-rgb)/0.14)] accent-text flex items-center justify-center shrink-0">
        <DynamicIcon name={item.icon} className="w-4 h-4"/>
      </div>
      <div className="min-w-0">
        <p className="font-semibold text-sm truncate">{item.title}</p>
        <p className="text-xs text-[var(--text-muted)] truncate">{item.description}</p>
      </div>
    </div>),
};
export const educationsConfig = {
    endpoint: 'educations',
    queryKey: 'admin-educations',
    title: 'Education',
    subtitle: 'Degrees, bootcamps, or coursework.',
    addLabel: 'Add Education',
    defaultValues: { degree: '', institution: '', location: '', startDate: '', endDate: '', grade: '', description: '' },
    fields: [
        { name: 'degree', label: 'Degree / Program', type: 'text', required: true },
        { name: 'institution', label: 'Institution', type: 'text', required: true },
        { name: 'location', label: 'Location', type: 'text' },
        { name: 'startDate', label: 'Start Date', type: 'text', required: true },
        { name: 'endDate', label: 'End Date', type: 'text' },
        { name: 'grade', label: 'Grade / GPA (optional)', type: 'text' },
        { name: 'description', label: 'Description', type: 'textarea' },
    ],
    renderItem: (item) => (<div className="min-w-0">
      <p className="font-semibold text-sm truncate">{item.degree}</p>
      <p className="text-xs text-[var(--text-muted)] truncate">{item.institution} · {item.startDate} — {item.endDate || 'Present'}</p>
    </div>),
};
export const certificationsConfig = {
    endpoint: 'certifications',
    queryKey: 'admin-certifications',
    title: 'Certifications',
    subtitle: 'Upload certificate images or link to verified credentials.',
    addLabel: 'Add Certification',
    defaultValues: { title: '', issuer: '', issueDate: '', credentialUrl: '', imageUrl: '' },
    fields: [
        { name: 'title', label: 'Certificate Title', type: 'text', required: true },
        { name: 'issuer', label: 'Issuer', type: 'text', required: true },
        { name: 'issueDate', label: 'Issue Date', type: 'text' },
        { name: 'credentialUrl', label: 'Credential URL', type: 'url' },
        { name: 'imageUrl', label: 'Certificate Image', type: 'image' },
    ],
    renderItem: (item) => (<div className="min-w-0">
      <p className="font-semibold text-sm truncate">{item.title}</p>
      <p className="text-xs text-[var(--text-muted)] truncate">{item.issuer} {item.issueDate && `· ${item.issueDate}`}</p>
    </div>),
};
export const achievementsConfig = {
    endpoint: 'achievements',
    queryKey: 'admin-achievements',
    title: 'Achievements',
    subtitle: 'Awards, hackathons, or milestones.',
    addLabel: 'Add Achievement',
    defaultValues: { title: '', organization: '', date: '', description: '' },
    fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'organization', label: 'Organization', type: 'text' },
        { name: 'date', label: 'Date', type: 'text' },
        { name: 'description', label: 'Description', type: 'textarea' },
    ],
    renderItem: (item) => (<div className="min-w-0">
      <p className="font-semibold text-sm truncate">{item.title}</p>
      <p className="text-xs text-[var(--text-muted)] truncate">{item.organization} {item.date && `· ${item.date}`}</p>
    </div>),
};
export const testimonialsConfig = {
    endpoint: 'testimonials',
    queryKey: 'admin-testimonials',
    title: 'Testimonials',
    subtitle: 'Real recommendations from colleagues or clients.',
    addLabel: 'Add Testimonial',
    defaultValues: { name: '', role: '', company: '', avatarUrl: '', quote: '' },
    fields: [
        { name: 'name', label: 'Person Name', type: 'text', required: true },
        { name: 'role', label: 'Role', type: 'text' },
        { name: 'company', label: 'Company', type: 'text' },
        { name: 'avatarUrl', label: 'Avatar Photo', type: 'image' },
        { name: 'quote', label: 'Quote', type: 'textarea', required: true },
    ],
    renderItem: (item) => (<div className="min-w-0">
      <p className="font-semibold text-sm truncate">{item.name} {item.role && <span className="text-[var(--text-muted)] font-normal">— {item.role}</span>}</p>
      <p className="text-xs text-[var(--text-muted)] truncate">“{item.quote}”</p>
    </div>),
};
export const blogsConfig = {
    endpoint: 'blogs',
    queryKey: 'admin-blogs',
    title: 'Blog Posts',
    subtitle: 'Write in Markdown with live preview and draft/publish status.',
    addLabel: 'New Post',
    defaultValues: { title: '', slug: '', excerpt: '', contentMd: '', coverImageUrl: '', tags: '', status: 'DRAFT' },
    fields: [
        { name: 'title', label: 'Post Title', type: 'text', required: true },
        { name: 'slug', label: 'Slug (optional)', type: 'text' },
        { name: 'status', label: 'Status', type: 'select', options: [{ label: 'Draft', value: 'DRAFT' }, { label: 'Published', value: 'PUBLISHED' }] },
        { name: 'excerpt', label: 'Excerpt', type: 'textarea' },
        { name: 'coverImageUrl', label: 'Cover Image', type: 'image' },
        { name: 'tags', label: 'Tags (comma-separated)', type: 'tags', placeholder: 'React, Architecture, Career' },
        { name: 'contentMd', label: 'Content (Markdown)', type: 'markdown' },
    ],
    renderItem: (item) => (<div className="min-w-0">
      <p className="font-semibold text-sm truncate flex items-center gap-2">
        {item.title}
        <span className={`text-[10px] px-2 py-0.5 rounded-full ${item.status === 'PUBLISHED' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-500/15 text-amber-400'}`}>
          {item.status}
        </span>
      </p>
      <p className="text-xs text-[var(--text-muted)] truncate">{item.excerpt || item.slug}</p>
    </div>),
};
