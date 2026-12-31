const { z } = require('zod');
const { prisma } = require('../config/db');
const { AppError } = require('../middleware/errorHandler');
const { storeUploadedFile } = require('../services/storage.service');
const { slugify, toJsonString, safeJsonParse } = require('../utils/helpers');
const { formatSettings } = require('./public.controller');

async function getDashboard(_req, res) {
  const [
    visits,
    resumeDownloads,
    unreadMessages,
    totalMessages,
    projectsCount,
    blogsCount,
    skillsCount,
    experiencesCount,
    recentMessages,
  ] = await Promise.all([
    prisma.analyticsEvent.count({ where: { type: 'VISIT' } }),
    prisma.analyticsEvent.count({ where: { type: 'RESUME_DOWNLOAD' } }),
    prisma.contactMessage.count({ where: { isRead: false } }),
    prisma.contactMessage.count(),
    prisma.project.count(),
    prisma.blogPost.count(),
    prisma.skillItem.count(),
    prisma.experience.count(),
    prisma.contactMessage.findMany({ orderBy: { createdAt: 'desc' }, take: 5 }),
  ]);

  res.json({
    stats: { visits, resumeDownloads, unreadMessages, totalMessages, projectsCount, blogsCount, skillsCount, experiencesCount },
    recentMessages,
  });
}

const settingsSchema = z.object({
  fullName: z.string().trim().min(1).max(120).optional(),
  initials: z.string().trim().min(1).max(4).optional(),
  roles: z.array(z.string().trim().min(1).max(80)).max(10).optional(),
  heroTagline: z.string().trim().max(400).optional(),
  aboutTitle: z.string().trim().max(120).optional(),
  aboutStory: z.string().max(10000).optional(),
  photoUrl: z.string().max(1000).optional(),
  aboutPhotoUrl: z.string().max(1000).optional(),
  location: z.string().trim().max(160).optional(),
  mapEmbedUrl: z.string().max(1000).optional(),
  email: z.string().trim().max(160).optional(),
  phone: z.string().trim().max(40).optional(),
  openToWork: z.boolean().optional(),
  openToWorkText: z.string().trim().max(80).optional(),
  resumeUrl: z.string().max(1000).optional(),
  githubUsername: z.string().trim().max(80).optional(),
  heroCtaPrimary: z.string().trim().max(60).optional(),
  heroCtaSecondary: z.string().trim().max(60).optional(),
  quickFacts: z.array(z.object({ label: z.string().max(60), value: z.string().max(120) })).max(12).optional(),
  counters: z.array(z.object({ label: z.string().max(60), value: z.number(), suffix: z.string().max(12).optional() })).max(8).optional(),
  accentColor: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  fontHeading: z.string().trim().max(60).optional(),
  fontBody: z.string().trim().max(60).optional(),
  animationsEnabled: z.boolean().optional(),
  seoTitle: z.string().trim().max(120).optional(),
  seoDescription: z.string().trim().max(320).optional(),
  ogImageUrl: z.string().max(1000).optional(),
  footerText: z.string().trim().max(240).optional(),
});

async function getSettings(_req, res) {
  let row = await prisma.siteSettings.findUnique({ where: { id: 'singleton' } });
  if (!row) row = await prisma.siteSettings.create({ data: { id: 'singleton' } });
  res.json(formatSettings(row));
}

async function updateSettings(req, res) {
  const input = req.body;
  const data = {};

  const directKeys = [
    'fullName', 'initials', 'heroTagline', 'aboutTitle', 'aboutStory',
    'photoUrl', 'aboutPhotoUrl', 'location', 'mapEmbedUrl', 'email', 'phone',
    'openToWork', 'openToWorkText', 'resumeUrl', 'githubUsername',
    'heroCtaPrimary', 'heroCtaSecondary', 'accentColor', 'fontHeading',
    'fontBody', 'animationsEnabled', 'seoTitle', 'seoDescription',
    'ogImageUrl', 'footerText',
  ];

  for (const key of directKeys) {
    if (input[key] !== undefined) data[key] = input[key];
  }

  if (input.roles !== undefined) data.rolesJson = JSON.stringify(input.roles);
  if (input.quickFacts !== undefined) data.quickFactsJson = JSON.stringify(input.quickFacts);
  if (input.counters !== undefined) data.countersJson = JSON.stringify(input.counters);
  if (input.resumeUrl !== undefined) data.resumeUpdatedAt = new Date();

  const updated = await prisma.siteSettings.upsert({
    where: { id: 'singleton' },
    update: data,
    create: { id: 'singleton', ...data },
  });
  res.json(formatSettings(updated));
}

async function uploadFile(req, res) {
  if (!req.file) throw new AppError('No file provided', 400);
  const result = await storeUploadedFile(req.file);
  res.status(201).json(result);
}

async function listMessages(_req, res) {
  res.json(await prisma.contactMessage.findMany({ orderBy: { createdAt: 'desc' } }));
}

async function toggleMessageRead(req, res) {
  const isRead = typeof req.body?.isRead === 'boolean' ? req.body.isRead : true;
  res.json(await prisma.contactMessage.update({ where: { id: req.params.id }, data: { isRead } }));
}

async function deleteMessage(req, res) {
  await prisma.contactMessage.delete({ where: { id: req.params.id } });
  res.json({ deleted: true });
}

const reorderSchema = z.object({ orderedIds: z.array(z.string().min(1)).min(1) });
const visibilitySchema = z.object({ isVisible: z.boolean() });

const socialSchema = z.object({
  platform: z.string().trim().min(1).max(60),
  label: z.string().trim().min(1).max(80),
  url: z.string().trim().url('Must be a valid URL'),
  icon: z.string().trim().max(40).optional().default('Globe'),
  isVisible: z.boolean().optional(),
});

const skillCategorySchema = z.object({
  name: z.string().trim().min(1).max(80),
  icon: z.string().trim().max(40).optional().default('Code2'),
  isVisible: z.boolean().optional(),
});

const skillItemSchema = z.object({
  categoryId: z.string().min(1),
  name: z.string().trim().min(1).max(80),
  icon: z.string().trim().max(40).optional().default('Sparkles'),
  isVisible: z.boolean().optional(),
});

const experienceSchema = z.object({
  role: z.string().trim().min(1).max(120),
  company: z.string().trim().min(1).max(120),
  location: z.string().trim().max(120).optional().default(''),
  startDate: z.string().trim().min(1).max(40),
  endDate: z.string().trim().max(40).optional().default(''),
  isCurrent: z.boolean().optional().default(false),
  description: z.string().max(4000).optional().default(''),
  highlights: z.array(z.string().trim().min(1).max(400)).optional().default([]),
  isVisible: z.boolean().optional(),
});

const projectSchema = z.object({
  title: z.string().trim().min(1).max(140),
  slug: z.string().trim().max(160).optional(),
  category: z.string().trim().min(1).max(60).optional().default('Web App'),
  shortDesc: z.string().trim().min(1).max(400),
  problem: z.string().max(5000).optional().default(''),
  solution: z.string().max(5000).optional().default(''),
  myRole: z.string().max(3000).optional().default(''),
  techStack: z.array(z.string().trim().min(1).max(50)).optional().default([]),
  thumbnailUrl: z.string().max(1000).optional().default(''),
  screenshots: z.array(z.string().max(1000)).optional().default([]),
  githubUrl: z.string().max(1000).optional().default(''),
  liveUrl: z.string().max(1000).optional().default(''),
  featured: z.boolean().optional().default(false),
  isVisible: z.boolean().optional(),
});

const serviceSchema = z.object({
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().min(1).max(800),
  icon: z.string().trim().max(40).optional().default('Layers'),
  isVisible: z.boolean().optional(),
});

const educationSchema = z.object({
  degree: z.string().trim().min(1).max(140),
  institution: z.string().trim().min(1).max(160),
  location: z.string().trim().max(120).optional().default(''),
  startDate: z.string().trim().min(1).max(40),
  endDate: z.string().trim().max(40).optional().default(''),
  grade: z.string().trim().max(60).optional().default(''),
  description: z.string().max(2000).optional().default(''),
  isVisible: z.boolean().optional(),
});

const certificationSchema = z.object({
  title: z.string().trim().min(1).max(160),
  issuer: z.string().trim().min(1).max(120),
  issueDate: z.string().trim().max(40).optional().default(''),
  credentialUrl: z.string().max(1000).optional().default(''),
  imageUrl: z.string().max(1000).optional().default(''),
  isVisible: z.boolean().optional(),
});

const achievementSchema = z.object({
  title: z.string().trim().min(1).max(160),
  organization: z.string().trim().max(120).optional().default(''),
  date: z.string().trim().max(40).optional().default(''),
  description: z.string().max(2000).optional().default(''),
  isVisible: z.boolean().optional(),
});

const testimonialSchema = z.object({
  name: z.string().trim().min(1).max(120),
  role: z.string().trim().max(120).optional().default(''),
  company: z.string().trim().max(120).optional().default(''),
  avatarUrl: z.string().max(1000).optional().default(''),
  quote: z.string().trim().min(1).max(1500),
  isVisible: z.boolean().optional(),
});

const blogSchema = z.object({
  title: z.string().trim().min(1).max(180),
  slug: z.string().trim().max(200).optional(),
  excerpt: z.string().max(500).optional().default(''),
  contentMd: z.string().max(100000).optional().default(''),
  coverImageUrl: z.string().max(1000).optional().default(''),
  tags: z.array(z.string().trim().min(1).max(40)).optional().default([]),
  status: z.enum(['DRAFT', 'PUBLISHED']).optional().default('DRAFT'),
  isVisible: z.boolean().optional(),
});

const serializers = {
  experience: (e) => ({ ...e, highlights: safeJsonParse(e.highlightsJson, []) }),
  project: (p) => ({
    ...p,
    techStack: safeJsonParse(p.techStackJson, []),
    screenshots: safeJsonParse(p.screenshotsJson, []),
  }),
  blog: (b) => ({ ...b, tags: safeJsonParse(b.tagsJson, []) }),
};

function prepareProjectData(body, isCreate) {
  const baseSlug = slugify(body.slug || body.title);
  return {
    title: body.title,
    ...(isCreate ? { slug: baseSlug } : body.slug ? { slug: baseSlug } : {}),
    category: body.category,
    shortDesc: body.shortDesc,
    problem: body.problem,
    solution: body.solution,
    myRole: body.myRole,
    techStackJson: toJsonString(body.techStack),
    thumbnailUrl: body.thumbnailUrl,
    screenshotsJson: toJsonString(body.screenshots),
    githubUrl: body.githubUrl,
    liveUrl: body.liveUrl,
    featured: body.featured,
    ...(body.isVisible !== undefined ? { isVisible: body.isVisible } : {}),
  };
}

function prepareBlogData(body, isCreate) {
  const baseSlug = slugify(body.slug || body.title);
  return {
    title: body.title,
    ...(isCreate ? { slug: baseSlug } : body.slug ? { slug: baseSlug } : {}),
    excerpt: body.excerpt,
    contentMd: body.contentMd,
    coverImageUrl: body.coverImageUrl,
    tagsJson: toJsonString(body.tags),
    status: body.status,
    ...(body.status === 'PUBLISHED' ? { publishedAt: new Date() } : {}),
    ...(body.isVisible !== undefined ? { isVisible: body.isVisible } : {}),
  };
}

module.exports = {
  getDashboard,
  settingsSchema,
  getSettings,
  updateSettings,
  uploadFile,
  listMessages,
  toggleMessageRead,
  deleteMessage,
  reorderSchema,
  visibilitySchema,
  socialSchema,
  skillCategorySchema,
  skillItemSchema,
  experienceSchema,
  projectSchema,
  serviceSchema,
  educationSchema,
  certificationSchema,
  achievementSchema,
  testimonialSchema,
  blogSchema,
  serializers,
  prepareProjectData,
  prepareBlogData,
};
