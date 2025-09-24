# Sports Web App

This is a Next.js 14 (App Router) project. The frontend remains the same as before; the backend has been prepared to use MongoDB instead of Firebase.

## Getting Started

- Install dependencies

```bash
npm install
# or
yarn
# or
pnpm install
```

- Create an `.env` file at the project root and set your MongoDB connection string:

```bash
MONGODB_URI="your-mongodb-connection-string"
```

You can use MongoDB Atlas or a local MongoDB instance. The app will read `MONGODB_URI` at runtime.

## MongoDB Utilities

- Connection utility: `src/lib/mongodb.ts`
- Example health check route: `src/app/api/health/route.ts`

You can verify connectivity by starting the dev server and visiting:

```
GET /api/health
```

It should return `{ ok: true }` when the `MONGODB_URI` is set correctly.

## Frontend

The UI routes live under `src/app/`. Start with `src/app/page.tsx`.

## Notes

- All Firebase-specific references have been removed from the codebase. If you still see Firebase hosting/config files (e.g. `.firebaserc`, `apphosting.yaml`, or any `docs/` related to Firebase), you may delete them from your project if you are no longer using Firebase hosting.

