const { Router } = require('express');
const { prisma } = require('../config/db');
const {
  achievementSchema,
  blogSchema,
  certificationSchema,
  deleteMessage,
  educationSchema,
  experienceSchema,
  getDashboard,
  getSettings,
  listMessages,
  prepareBlogData,
  prepareProjectData,
  projectSchema,
  reorderSchema,
  serializers,
  serviceSchema,
  settingsSchema,
  skillCategorySchema,
  skillItemSchema,
  socialSchema,
  testimonialSchema,
  toggleMessageRead,
  updateSettings,
  uploadFile,
  visibilitySchema,
} = require('../controllers/admin.controller');
const { requireAdmin } = require('../middleware/auth');
const { asyncHandler } = require('../middleware/errorHandler');
const { uploadSingle } = require('../middleware/upload');
const { validateBody } = require('../middleware/validate');
const { toJsonString } = require('../utils/helpers');

const router = Router();
router.use(requireAdmin);

router.get('/dashboard', asyncHandler(getDashboard));
router.get('/settings', asyncHandler(getSettings));
router.put('/settings', validateBody(settingsSchema), asyncHandler(updateSettings));
router.post('/upload', uploadSingle, asyncHandler(uploadFile));

router.get('/messages', asyncHandler(listMessages));
router.patch('/messages/:id', asyncHandler(toggleMessageRead));
router.delete('/messages/:id', asyncHandler(deleteMessage));

function mountCrud({ path, model, schema, transformIn, transformOut, include }) {
  const out = transformOut || ((row) => row);

  router.get(
    `/${path}`,
    asyncHandler(async (_req, res) => {
      const rows = await model().findMany({
        orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
        ...(include ? { include } : {}),
      });
      res.json(rows.map(out));
    })
  );

  router.post(
    `/${path}`,
    validateBody(schema),
    asyncHandler(async (req, res) => {
      const count = await model().count();
      const data = transformIn ? transformIn(req.body, true) : req.body;
      const created = await model().create({
        data: { ...data, sortOrder: count },
        ...(include ? { include } : {}),
      });
      res.status(201).json(out(created));
    })
  );

  router.patch(
    `/${path}/reorder`,
    validateBody(reorderSchema),
    asyncHandler(async (req, res) => {
      const { orderedIds } = req.body;
      await prisma.$transaction(
        orderedIds.map((id, index) => model().update({ where: { id }, data: { sortOrder: index } }))
      );
      res.json({ reordered: true });
    })
  );

  router.patch(
    `/${path}/:id/visibility`,
    validateBody(visibilitySchema),
    asyncHandler(async (req, res) => {
      const updated = await model().update({
        where: { id: req.params.id },
        data: { isVisible: req.body.isVisible },
      });
      res.json(out(updated));
    })
  );

  router.put(
    `/${path}/:id`,
    validateBody(schema),
    asyncHandler(async (req, res) => {
      const data = transformIn ? transformIn(req.body, false) : req.body;
      const updated = await model().update({
        where: { id: req.params.id },
        data,
        ...(include ? { include } : {}),
      });
      res.json(out(updated));
    })
  );

  router.delete(
    `/${path}/:id`,
    asyncHandler(async (req, res) => {
      await model().delete({ where: { id: req.params.id } });
      res.json({ deleted: true });
    })
  );
}

mountCrud({ path: 'socials', model: () => prisma.socialLink, schema: socialSchema });
mountCrud({
  path: 'skill-categories',
  model: () => prisma.skillCategory,
  schema: skillCategorySchema,
  include: { items: { orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }] } },
});
mountCrud({ path: 'skills', model: () => prisma.skillItem, schema: skillItemSchema });
mountCrud({
  path: 'experiences',
  model: () => prisma.experience,
  schema: experienceSchema,
  transformIn: (body) => ({
    role: body.role,
    company: body.company,
    location: body.location,
    startDate: body.startDate,
    endDate: body.endDate,
    isCurrent: body.isCurrent,
    description: body.description,
    highlightsJson: toJsonString(body.highlights),
    ...(body.isVisible !== undefined ? { isVisible: body.isVisible } : {}),
  }),
  transformOut: serializers.experience,
});
mountCrud({
  path: 'projects',
  model: () => prisma.project,
  schema: projectSchema,
  transformIn: prepareProjectData,
  transformOut: serializers.project,
});
mountCrud({ path: 'services', model: () => prisma.service, schema: serviceSchema });
mountCrud({ path: 'educations', model: () => prisma.education, schema: educationSchema });
mountCrud({ path: 'certifications', model: () => prisma.certification, schema: certificationSchema });
mountCrud({ path: 'achievements', model: () => prisma.achievement, schema: achievementSchema });
mountCrud({ path: 'testimonials', model: () => prisma.testimonial, schema: testimonialSchema });
mountCrud({
  path: 'blogs',
  model: () => prisma.blogPost,
  schema: blogSchema,
  transformIn: prepareBlogData,
  transformOut: serializers.blog,
});

module.exports = router;
