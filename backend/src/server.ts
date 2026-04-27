import { app } from './app';
import { env } from './config/env';
import { prisma } from './config/prisma';

app.listen(env.PORT, () => {
  console.log(`Explorer backend listening on http://localhost:${env.PORT}`);

  // Keep the API up for non-DB routes, but report DB reachability clearly at startup.
  prisma
    .$connect()
    .then(() => {
      console.log('Database connection established.');
    })
    .catch((error) => {
      const message = error instanceof Error ? error.message : 'Unknown database connection error';
      console.error(`Database connection check failed: ${message}`);
    });
});
