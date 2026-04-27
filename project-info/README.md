# Explorer Project Info

This folder documents the current Explorer app structure, database models, backend endpoints, authentication rules, seeded test accounts, and frontend integration notes.

Files:

- `database-structure.md`: Prisma/PostgreSQL models, enums, relationships, and multilingual content storage.
- `backend-endpoints.md`: API endpoints, auth requirements, request purpose, and query parameters.
- `auth-and-roles.md`: JWT/session flow, roles, permissions, and test accounts.
- `frontend-integration.md`: How the Expo frontend talks to the backend, including language handling.
- `setup-and-commands.md`: Useful commands for development, database updates, seed, build, and lint.

Base backend URL is configured on the frontend with `EXPO_PUBLIC_API_URL`.

API base path: `/api/v1`.
