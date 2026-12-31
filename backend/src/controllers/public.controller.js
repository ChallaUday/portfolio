const { z } = require('zod');
const { prisma } = require('../config/db');
const { AppError } = require('../middleware/errorHandler');
const { fetchGitHubActivity } = require('../services/github.service');
const { safeJsonParse } = require('../utils/helpers');
const { hashIp } = require('../utils/jwt');

function formatSettings(s) {
  return {
    id: s.id,
    fullName: s.fullName,
    initials: s.initials,
    roles: safeJsonParse(s.rolesJson, []),
    heroTagline: s.heroTagline,
    aboutTitle: s.aboutTitle,
    aboutStory: s.aboutStory,
    photoUrl: s.photoUrl,
    aboutPhotoUrl: s.aboutPhotoUrl,
    location: s.location,
    mapEmbedUrl: s.mapEmbedUrl,
    email: s.email,
    phone: s.phone,
    openToWork: s.openToWork,
    openToWorkText: s.openToWorkText,
    resumeUrl: s.resumeUrl,
    resumeUpdatedAt: s.resumeUpdatedAt,
    githubUsername: s.githubUsername,
    heroCtaPrimary: s.heroCtaPrimary,
    heroCtaSecondary: s.heroCtaSecondary,
    quickFacts: safeJsonParse(s.quickFactsJson, []),
    counters: safeJsonParse(s.countersJson, []),
    accentColor: s.accentColor,
    fontHeading: s.fontHeading,
    fontBody: s.fontBody,
    animationsEnabled: s.animationsEnabled,
    seoTitle: s.seoTitle,
    seoDescription: s.seoDescription,
    ogImageUrl: s.ogImageUrl,
    footerText: s.footerText,
    updatedAt: s.updatedAt,
  };
}

async function getPortfolio(_req, res) {
  const [
    settingsRow,
    socials,
    skillCategories,
    experiences,
    projects,
    services,
    educations,
    certifications,
    achievements,
    testimonials,
    blogs,
  ] = await Promise.all([
    prisma.siteSettings.findUnique({ where: { id: 'singleton' } }),
    prisma.socialLink.findMany({ where: { isVisible: true }, orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }] }),
    prisma.skillCategory.findMany({
      where: { isVisible: true },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
      include: {
        items: { where: { isVisible: true }, orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }] },
      },
    }),
    prisma.experience.findMany({ where: { isVisible: true }, orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }] }),
    prisma.project.findMany({ where: { isVisible: true }, orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }] }),
    prisma.service.findMany({ where: { isVisible: true }, orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }] }),
    prisma.education.findMany({ where: { isVisible: true }, orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }] }),
    prisma.certification.findMany({ where: { isVisible: true }, orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }] }),
    prisma.achievement.findMany({ where: { isVisible: true }, orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }] }),
    prisma.testimonial.findMany({ where: { isVisible: true }, orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }] }),
    prisma.blogPost.findMany({
      where: { isVisible: true, status: 'PUBLISHED' },
      orderBy: [{ publishedAt: 'desc' }, { sortOrder: 'asc' }],
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        coverImageUrl: true,
        tagsJson: true,
        publishedAt: true,
        createdAt: true,
      },
    }),
  ]);

  const settings = settingsRow
    ? formatSettings(settingsRow)
    : formatSettings(await prisma.siteSettings.create({ data: { id: 'singleton' } }));

  res.json({
    settings,
    socials,
    skillCategories: skillCategories.filter((c) => c.items.length > 0),
    experiences: experiences.map((e) => ({ ...e, highlights: safeJsonParse(e.highlightsJson, []) })),
    projects: projects.map((p) => ({
      ...p,
      techStack: safeJsonParse(p.techStackJson, []),
      screenshots: safeJsonParse(p.screenshotsJson, []),
    })),
    services,
    educations,
    certifications,
    achievements,
    testimonials,
    blogs: blogs.map((b) => ({ ...b, tags: safeJsonParse(b.tagsJson, []) })),
  });
}

async function getProjectBySlug(req, res) {
  const project = await prisma.project.findFirst({ where: { slug: req.params.slug, isVisible: true } });
  if (!project) throw new AppError('Project not found', 404);
  res.json({
    ...project,
    techStack: safeJsonParse(project.techStackJson, []),
    screenshots: safeJsonParse(project.screenshotsJson, []),
  });
}

async function getBlogBySlug(req, res) {
  const post = await prisma.blogPost.findFirst({
    where: { slug: req.params.slug, isVisible: true, status: 'PUBLISHED' },
  });
  if (!post) throw new AppError('Blog post not found', 404);
  res.json({ ...post, tags: safeJsonParse(post.tagsJson, []) });
}

async function getGitHubActivity(_req, res) {
  const settings = await prisma.siteSettings.findUnique({ where: { id: 'singleton' } });
  if (!settings?.githubUsername?.trim()) {
    res.json({ configured: false, data: null });
    return;
  }
  try {
    const data = await fetchGitHubActivity(settings.githubUsername);
    res.json({ configured: true, data });
  } catch {
    res.json({ configured: true, data: null, error: 'Unable to fetch GitHub activity right now' });
  }
}

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(120),
  email: z.string().trim().email('Please enter a valid email').max(160),
  subject: z.string().trim().max(180).optional().default(''),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(4000),
  website: z.string().max(200).optional().default(''),
});

async function submitContact(req, res) {
  const { name, email, subject, message, website } = req.body;
  if (website && website.trim().length > 0) {
    res.status(201).json({ message: 'Message received. Thank you!' });
    return;
  }
  await prisma.contactMessage.create({ data: { name, email, subject, message } });
  res.status(201).json({ message: 'Message sent successfully! I will get back to you soon.' });
}

const trackSchema = z.object({
  type: z.enum(['VISIT', 'RESUME_DOWNLOAD']),
  path: z.string().max(200).optional().default('/'),
});

async function trackEvent(req, res) {
  const { type, path } = req.body;
  await prisma.analyticsEvent.create({ data: { type, path, ipHash: hashIp(req.ip) } });
  res.status(201).json({ ok: true });
}

module.exports = {
  formatSettings,
  getPortfolio,
  getProjectBySlug,
  getBlogBySlug,
  getGitHubActivity,
  contactSchema,
  submitContact,
  trackSchema,
  trackEvent,
};
