require('dotenv/config');
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const email = (process.env.ADMIN_EMAIL || 'admin@portfolio.local').toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
  const name = process.env.ADMIN_NAME || '[YOUR NAME]';

  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.adminUser.upsert({
    where: { email },
    update: { name },
    create: {
      email,
      passwordHash,
      name,
    },
  });

  await prisma.siteSettings.upsert({
    where: { id: 'singleton' },
    update: {},
    create: {
      id: 'singleton',
      fullName: '[YOUR NAME]',
      initials: 'YN',
      rolesJson: JSON.stringify(['[YOUR ROLE]', 'Full Stack Developer', 'React & Node.js Builder']),
      heroTagline: '[Short headline describing what you build and the goal you are focused on.]',
      aboutTitle: 'About Me',
      aboutStory:
        '[Write your personal story here in /admin. Share what sparked your interest in software development, the technologies you enjoy working with, and what you are aiming for next.]',
      photoUrl: '',
      aboutPhotoUrl: '',
      location: '[CITY, COUNTRY]',
      mapEmbedUrl: '',
      email: '[YOUR_EMAIL@EXAMPLE.COM]',
      phone: '',
      openToWork: true,
      openToWorkText: 'Open to work',
      resumeUrl: '',
      githubUsername: '',
      heroCtaPrimary: 'View Projects',
      heroCtaSecondary: 'Download Resume',
      quickFactsJson: JSON.stringify([
        { label: 'Experience', value: '1 Year' },
        { label: 'Location', value: '[CITY]' },
        { label: 'Goal', value: '[Job Switch / Freelancing]' },
      ]),
      countersJson: JSON.stringify([
        { label: 'Years Experience', value: 1, suffix: '+' },
      ]),
      accentColor: '#06b6d4',
      fontHeading: 'Space Grotesk',
      fontBody: 'Inter',
      animationsEnabled: true,
      seoTitle: '[YOUR NAME] — Portfolio',
      seoDescription: 'Personal portfolio showcasing projects, skills, experience, and writing.',
      ogImageUrl: '',
      footerText: 'Designed & built with React, Node.js, and care.',
    },
  });

  console.log(`Seed complete. Admin account ready: ${email}`);
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
