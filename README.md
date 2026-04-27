# Next.js + Prisma Project

This project is a web application built with Next.js, TypeScript, and Prisma ORM. It includes authentication, user (driver) management, and vehicle management.

## Main Technologies
- Next.js
- TypeScript
- Prisma ORM
- PostgreSQL

## Project Structure
- `src/app/` — Application pages and routes
- `src/components/` — Reusable components (forms, navigation, etc.)
- `src/services/` — Business logic and data access
- `src/lib/` — Utilities (hash, JWT, Prisma connection)
- `prisma/schema.prisma` — Database schema definition
- `generated/prisma/` — Prisma generated files

## Useful Scripts
- `npm run dev` — Start the development server
- `npx prisma migrate dev` — Apply database migrations
- `npx prisma generate` — Generate the Prisma client

## Initial Setup
1. Install dependencies:
	```bash
	npm install
	```
2. Configure your database in `.env` (example for PostgreSQL):
	```env
	DATABASE_URL="postgresql://user:password@localhost:5432/your_db"
	```
3. Run migrations and generate the Prisma client:
	```bash
	npx prisma migrate dev
	npx prisma generate
	```
4. Start the app:
	```bash
	npm run dev
	```

## Main Models
- **User**: System users
- **Conductor**: Registered drivers
- **Vehicle**: Vehicles associated with drivers

## Authentication
The system uses JWT for user authentication and authorization.

## Contact
For questions or support, contact the development team.
