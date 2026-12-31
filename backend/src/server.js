const app = require('./app');
const { prisma } = require('./config/db');
const { env } = require('./config/env');

async function bootstrap() {
  await prisma.$connect();

  const server = app.listen(env.PORT, () => {
    console.log(`Portfolio API running at http://localhost:${env.PORT}`);
    console.log(`Health check: http://localhost:${env.PORT}/api/health`);
  });

  const shutdown = async () => {
    console.log('Shutting down gracefully...');
    server.close(async () => {
      await prisma.$disconnect();
      process.exit(0);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

bootstrap().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
