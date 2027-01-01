require('dotenv/config');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  console.log('Updating SiteSettings...');
  await prisma.siteSettings.upsert({
    where: { id: 'singleton' },
    update: {
      fullName: 'Challa Uday Kiran',
      initials: 'CU',
      rolesJson: JSON.stringify([
        'Software Engineer',
        'Full Stack Developer',
        'React · Node.js · Spring Boot',
        'Python & ML Builder',
      ]),
      heroTagline:
        'Software Engineer with 1 year of professional experience delivering production-ready full-stack web applications using the MERN stack, Java (Spring Boot), and Python.',
      aboutTitle: 'About Me',
      aboutStory:
        'Software Engineer with 1 year of professional experience delivering production-ready full-stack web applications using the MERN stack, Java (Spring Boot) and Python. Proven ability to own features end to end, from React front ends and REST APIs to database design and deployment.\n\nCurrently working at Sivion Global Technologies in Hyderabad, building scalable full-stack features across React.js, Node.js, Spring Boot, Python, MongoDB, and MySQL. Seeking to contribute to scalable, data-driven applications in a growth-focused engineering team.',
      location: 'Hyderabad, India',
      email: 'udaychalla03@gmail.com',
      phone: '+91 9391488969',
      openToWork: true,
      openToWorkText: 'Open to Software Engineer roles',
      githubUsername: 'ChallaUday',
      heroCtaPrimary: 'View Projects',
      heroCtaSecondary: 'Download Resume',
      quickFactsJson: JSON.stringify([
        { label: 'Experience', value: '1 Year' },
        { label: 'Current Role', value: 'Software Engineer' },
        { label: 'Company', value: 'Sivion Global Technologies' },
        { label: 'Location', value: 'Hyderabad, India' },
        { label: 'Education', value: 'B.Tech (IoT) · 8.18 CGPA' },
      ]),
      countersJson: JSON.stringify([
        { label: 'Years Experience', value: 1, suffix: '+' },
        { label: 'Projects Built', value: 3, suffix: '' },
        { label: 'Certifications', value: 4, suffix: '' },
      ]),
      accentColor: '#2563eb',
      seoTitle: 'Challa Uday Kiran — Software Engineer',
      seoDescription:
        'Portfolio of Challa Uday Kiran, a Software Engineer in Hyderabad building full-stack web applications with React.js, Node.js, Java (Spring Boot), Python, MySQL, and MongoDB.',
      footerText: 'All rights reserved.',
    },
    create: {
      id: 'singleton',
      fullName: 'Challa Uday Kiran',
      initials: 'CU',
      rolesJson: JSON.stringify([
        'Software Engineer',
        'Full Stack Developer',
        'React · Node.js · Spring Boot',
        'Python & ML Builder',
      ]),
      heroTagline:
        'Software Engineer with 1 year of professional experience delivering production-ready full-stack web applications using the MERN stack, Java (Spring Boot), and Python.',
      aboutTitle: 'About Me',
      aboutStory:
        'Software Engineer with 1 year of professional experience delivering production-ready full-stack web applications using the MERN stack, Java (Spring Boot) and Python. Proven ability to own features end to end, from React front ends and REST APIs to database design and deployment.\n\nCurrently working at Sivion Global Technologies in Hyderabad, building scalable full-stack features across React.js, Node.js, Spring Boot, Python, MongoDB, and MySQL. Seeking to contribute to scalable, data-driven applications in a growth-focused engineering team.',
      location: 'Hyderabad, India',
      email: 'udaychalla03@gmail.com',
      phone: '+91 9391488969',
      openToWork: true,
      openToWorkText: 'Open to Software Engineer roles',
      githubUsername: 'ChallaUday',
      accentColor: '#2563eb',
      seoTitle: 'Challa Uday Kiran — Software Engineer',
      seoDescription:
        'Portfolio of Challa Uday Kiran, a Software Engineer in Hyderabad building full-stack web applications with React.js, Node.js, Java (Spring Boot), Python, MySQL, and MongoDB.',
      footerText: 'All rights reserved.',
    },
  });

  // Clear existing content tables so re-running is cleanly idempotent
  await Promise.all([
    prisma.socialLink.deleteMany(),
    prisma.skillItem.deleteMany(),
    prisma.skillCategory.deleteMany(),
    prisma.experience.deleteMany(),
    prisma.project.deleteMany(),
    prisma.service.deleteMany(),
    prisma.education.deleteMany(),
    prisma.certification.deleteMany(),
  ]);

  // ── Social Links ────────────────────────────────────────────────────────
  await prisma.socialLink.createMany({
    data: [
      { platform: 'GitHub', label: 'github.com/ChallaUday', url: 'https://github.com/ChallaUday', icon: 'Github', sortOrder: 0 },
      { platform: 'LinkedIn', label: 'in/challaudaykiran', url: 'https://www.linkedin.com/in/challaudaykiran', icon: 'Linkedin', sortOrder: 1 },
      { platform: 'Medium', label: '@udaychalla03', url: 'https://medium.com/@udaychalla03', icon: 'BookOpen', sortOrder: 2 },
      { platform: 'Email', label: 'udaychalla03@gmail.com', url: 'mailto:udaychalla03@gmail.com', icon: 'Mail', sortOrder: 3 },
    ],
  });

  // ── Technical Skills ────────────────────────────────────────────────────
  const skillGroups = [
    { name: 'Programming Languages', icon: 'Code2', items: ['Java', 'Python', 'JavaScript'] },
    { name: 'Frontend Technologies', icon: 'Layout', items: ['React.js', 'HTML5', 'CSS3', 'JavaScript'] },
    { name: 'Backend Technologies', icon: 'Server', items: ['Spring Boot', 'Node.js', 'Express.js', 'REST APIs', 'Spring Security', 'Hibernate'] },
    { name: 'Databases', icon: 'Database', items: ['MySQL', 'MongoDB'] },
    { name: 'Machine Learning', icon: 'Cpu', items: ['CNN', 'TensorFlow', 'NLP (Basics)'] },
    { name: 'Tools & Concepts', icon: 'Wrench', items: ['Git', 'GitHub', 'Postman', 'Maven', 'OOPs', 'Data Structures', 'SQL', 'End-to-End Deployment'] },
  ];

  for (let i = 0; i < skillGroups.length; i++) {
    const group = skillGroups[i];
    const cat = await prisma.skillCategory.create({
      data: { name: group.name, icon: group.icon, sortOrder: i },
    });
    await prisma.skillItem.createMany({
      data: group.items.map((name, idx) => ({
        categoryId: cat.id,
        name,
        icon: 'Sparkles',
        sortOrder: idx,
      })),
    });
  }

  // ── Professional Experience & Internships ───────────────────────────────
  await prisma.experience.createMany({
    data: [
      {
        role: 'Software Engineer',
        company: 'Sivion Global Technologies',
        location: 'Hyderabad',
        startDate: 'Dec 2025',
        endDate: '',
        isCurrent: true,
        description:
          'Tech Stack: React.js, Node.js, Express.js, MongoDB, Java, Spring Boot, Python, MySQL, REST APIs, Git.',
        highlightsJson: JSON.stringify([
          'Engineered and shipped full-stack web applications across the MERN stack, Java and Python, owning delivery from requirement analysis to production deployment.',
          'Built responsive, reusable React.js interfaces and integrated them with backend services, delivering smooth user experiences across devices.',
          'Designed and implemented scalable RESTful APIs with Node.js/Express and Spring Boot, enabling secure and reliable communication between client and server.',
          'Modelled and optimized data layers in MongoDB and MySQL, supporting efficient queries and consistent data handling.',
          'Deployed applications end to end, taking projects from local development to live environments and supporting them after release.',
          'Worked across both front-end (React) and back-end (Java, Node.js, Python) codebases, resolving defects and delivering features independently as a versatile full-stack contributor.',
          'Collaborated with the team using Git workflows, code reviews and API testing in Postman to maintain code quality and on-time delivery.',
        ]),
        sortOrder: 0,
      },
      {
        role: 'Java Full Stack Development Apprenticeship',
        company: 'EXCELR',
        location: 'Hyderabad',
        startDate: 'May 2025',
        endDate: 'Oct 2025',
        isCurrent: false,
        description:
          'Hands-on apprenticeship covering front-end and back-end full-stack Java development.',
        highlightsJson: JSON.stringify([
          'Completed a comprehensive Java Full Stack Development apprenticeship at EXCELR, gaining hands-on experience in both front-end and back-end technologies.',
          'Gained practical experience in building and integrating RESTful APIs and managing database operations.',
        ]),
        sortOrder: 1,
      },
      {
        role: 'ML Intern',
        company: '1Stop.ai',
        location: 'Remote',
        startDate: 'Jan 2024',
        endDate: 'Mar 2024',
        isCurrent: false,
        description:
          'Worked on AI-based text classification using Python and Natural Language Processing (NLP).',
        highlightsJson: JSON.stringify([
          'Collaborated on an AI-based text classification project using Python and Natural Language Processing (NLP) techniques.',
          'Gained practical experience in feature engineering, model training, and performance evaluation for production-ready NLP models.',
        ]),
        sortOrder: 2,
      },
    ],
  });

  // ── Projects ────────────────────────────────────────────────────────────
  await prisma.project.createMany({
    data: [
      {
        title: 'Dynamic Guest Parking and Visitor Management System',
        slug: 'dynamic-guest-parking-visitor-management',
        category: 'Full Stack',
        shortDesc:
          'Full-stack web app using Java Spring Boot, React.js, and MySQL for dynamic allocation of guest and resident parking slots with digital passes.',
        problem:
          'Manual parking allocation caused idle slots, visitor entry bottlenecks, disputes between residents and guests, and extra overhead for security staff.',
        solution:
          'Built Resident, Guest, and Admin modules with CRUD operations, digital parking passes, and real-time dashboards for security teams, secured with Spring Security.',
        myRole:
          'Designed and developed the full-stack application using Java Spring Boot, Spring Security, Hibernate, MySQL, REST APIs, Maven, and React.js.',
        techStackJson: JSON.stringify(['Java', 'Spring Boot', 'Spring Security', 'React.js', 'MySQL', 'Hibernate', 'REST APIs', 'Maven']),
        thumbnailUrl: '/projects/parking-system.jpg',
        featured: true,
        sortOrder: 0,
      },
      {
        title: 'Placement Management System',
        slug: 'placement-management-system',
        category: 'Full Stack',
        shortDesc:
          'Full-stack automation platform to manage student placement records with a Spring Boot backend, MySQL database, and responsive UI.',
        problem:
          'Managing student profiles and placement updates manually made tracking, updates, and coordination slow and error-prone.',
        solution:
          'Implemented complete CRUD operations for student and placement data with a responsive front-end interface and thoroughly tested REST APIs in Postman.',
        myRole:
          'Built the Spring Boot backend, MySQL/Hibernate data layer, responsive HTML/CSS/JavaScript UI, and verified API endpoints with Postman.',
        techStackJson: JSON.stringify(['Java', 'Spring Boot', 'MySQL', 'Hibernate', 'Postman', 'HTML5', 'CSS3', 'JavaScript', 'Git']),
        thumbnailUrl: '/projects/placement-system.jpg',
        featured: true,
        sortOrder: 1,
      },
      {
        title: 'Smart Farming System using Deep Learning',
        slug: 'smart-farming-system-deep-learning',
        category: 'Machine Learning',
        shortDesc:
          'Deep learning solution for plant disease detection achieving 92% accuracy on 5,000+ images, plus weather/soil API crop and fertilizer recommendations.',
        problem:
          'Delayed crop disease identification and suboptimal fertilizer choices reduce agricultural yield and increase losses for farmers.',
        solution:
          'Trained a CNN model with Python and TensorFlow achieving 92% accuracy across 5,000+ plant images, and integrated weather and soil APIs to recommend optimal crops and fertilizers — improving yield by 25%.',
        myRole:
          'Built the image classification pipeline using TensorFlow, Keras, OpenCV, NumPy, and Pandas, and exposed predictions and recommendations via Flask REST APIs.',
        techStackJson: JSON.stringify(['Python', 'TensorFlow', 'Keras', 'CNN', 'OpenCV', 'NumPy', 'Pandas', 'Flask', 'REST APIs']),
        thumbnailUrl: '/projects/smart-farming.jpg',
        featured: true,
        sortOrder: 2,
      },
    ],
  });

  // ── Services ────────────────────────────────────────────────────────────
  await prisma.service.createMany({
    data: [
      {
        title: 'Full-Stack Web Development',
        description: 'End-to-end web applications built with React.js, Node.js/Express, Java Spring Boot, and modern responsive UIs.',
        icon: 'Layers',
        sortOrder: 0,
      },
      {
        title: 'REST API Engineering',
        description: 'Clean, secure, and well-tested RESTful APIs using Spring Boot, Spring Security, Node.js, Express, and Postman.',
        icon: 'Server',
        sortOrder: 1,
      },
      {
        title: 'Database Design & Integration',
        description: 'Relational and document data modelling with MySQL (Hibernate) and MongoDB for reliable, consistent queries.',
        icon: 'Database',
        sortOrder: 2,
      },
      {
        title: 'Applied ML & Flask APIs',
        description: 'Python, TensorFlow, CNN, and NLP prototypes packaged into REST APIs for practical, data-driven workflows.',
        icon: 'Cpu',
        sortOrder: 3,
      },
    ],
  });

  // ── Education ───────────────────────────────────────────────────────────
  await prisma.education.create({
    data: {
      degree: 'B-Tech (Internet Of Things)',
      institution: 'Sri Indu College Of Engineering And Technology',
      location: 'Hyderabad',
      startDate: 'Nov 2021',
      endDate: 'Jun 2025',
      grade: 'CGPA – 8.18',
      description: 'Undergraduate degree in Internet of Things with strong focus on software engineering, databases, and machine learning fundamentals.',
      sortOrder: 0,
    },
  });

  // ── Certifications ──────────────────────────────────────────────────────
  await prisma.certification.createMany({
    data: [
      { title: 'Google AI Essentials', issuer: 'Coursera', sortOrder: 0 },
      { title: 'Getting Started with Enterprise Data Science', issuer: 'IBM SkillsBuild', sortOrder: 1 },
      { title: 'Getting Started with Enterprise-grade AI', issuer: 'IBM SkillsBuild', sortOrder: 2 },
      { title: 'Certification in Generative AI', issuer: 'Capgemini', sortOrder: 3 },
    ],
  });

  console.log('Successfully seeded Challa Uday Kiran portfolio into Neon PostgreSQL!');
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
