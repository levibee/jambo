# Jambo Xpress

## Overview

Jambo Xpress is a travel and transportation platform focused on Kenya, offering airport transfers and local experiences like safaris, hiking, and cultural tours. The application features a modern landing page with booking capabilities, built as a full-stack TypeScript application with a React frontend and Express backend.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS v4 with CSS variables for theming
- **UI Components**: shadcn/ui component library (New York style) built on Radix UI primitives
- **Animations**: Framer Motion for scroll-based and interactive animations
- **Form Handling**: React Hook Form with Zod validation
- **Theme Support**: Dark/light mode with system preference detection

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Server**: Node.js HTTP server
- **API Pattern**: RESTful endpoints prefixed with `/api`
- **Build Tool**: esbuild for production bundling with selective dependency bundling for faster cold starts

### Data Layer
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema Location**: `shared/schema.ts` for shared type definitions
- **Validation**: Drizzle-Zod integration for runtime validation
- **Storage Pattern**: Abstract storage interface (`IStorage`) with in-memory implementation, designed to swap to database storage

### Development Setup
- **Dev Server**: Vite with HMR for frontend development
- **Build Process**: Custom build script (`script/build.ts`) that builds client with Vite and server with esbuild
- **Path Aliases**: `@/` maps to client source, `@shared/` maps to shared code, `@assets/` maps to attached assets

### Project Structure
```
├── client/           # React frontend
│   ├── src/
│   │   ├── components/  # UI components (home/, layout/, ui/)
│   │   ├── hooks/       # Custom React hooks
│   │   ├── lib/         # Utilities and query client
│   │   └── pages/       # Route components
├── server/           # Express backend
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route definitions
│   ├── storage.ts    # Data access layer
│   └── vite.ts       # Vite dev server integration
├── shared/           # Shared types and schemas
│   └── schema.ts     # Drizzle schema definitions
└── migrations/       # Database migrations (output dir)
```

## External Dependencies

### Database
- **PostgreSQL**: Primary database (configured via `DATABASE_URL` environment variable)
- **Drizzle Kit**: Database migrations with `db:push` command

### UI Framework
- **Radix UI**: Full suite of accessible primitives (dialog, dropdown, tabs, etc.)
- **Lucide React**: Icon library
- **Embla Carousel**: Carousel component
- **Vaul**: Drawer component

### Development Tools
- **Replit Plugins**: Cartographer, dev banner, and runtime error overlay for Replit environment
- **Meta Images Plugin**: Custom Vite plugin for OpenGraph image handling

### Fonts
- **Outfit**: Heading font (loaded via Google Fonts)
- **DM Sans**: Body font (loaded via Google Fonts)