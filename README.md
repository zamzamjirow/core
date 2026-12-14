# Core

Backend API built with NestJS.

## Week 1
- Design document: [docs/design.md](docs/design.md)
- Communities module with in-memory storage: `src/communities`
- End-to-end tests: `test/communities.e2e-spec.ts`

## Run it
```
npm install
npm run start:dev
```
The API runs on http://localhost:3000/api

## Test it
```
npm run test:e2e
```

## Endpoints
- POST   /api/communities
- GET    /api/communities?search=keyword
- GET    /api/communities/:id
- PATCH  /api/communities/:id
- DELETE /api/communities/:id