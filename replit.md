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

## Recent Changes (January 2026)

### Full Functionality Implementation
- **PostgreSQL Database**: Connected with Drizzle ORM for persistent storage
- **Replit Auth**: Integrated authentication with Google, GitHub, Apple, and email support
- **Transfer Booking API**: `/api/transfers/book` endpoint saves bookings to database
- **Safari Booking API**: `/api/safaris/book` endpoint for safari reservations
- **Experience Booking API**: `/api/experiences/book` endpoint for local experiences
- **Contact Form API**: `/api/contact` endpoint saves messages for admin review
- **User Bookings**: `/api/bookings/all` endpoint retrieves user's booking history
- **Session Management**: PostgreSQL-backed sessions for secure authentication

### Database Schema
- `users`: User accounts from Replit Auth
- `sessions`: Session storage for authentication
- `transfer_bookings`: Airport and city transfer reservations
- `safari_bookings`: Safari package bookings
- `experience_bookings`: Local experience reservations
- `contact_messages`: Contact form submissions
- `hosts`: Host profiles with verification status
- `profileChangeRequests`: Pending contact info changes requiring admin approval

### Safari CMS Admin Panel (Latest)
- Fully functional Safari CMS tab in admin dashboard
- Create, approve, reject, and delete safari packages via API
- Package stats display (total, published, draft)
- Analytics section with revenue and recent bookings
- Dialog-based package creation with all fields

### Login Page Sign In/Sign Up Tabs (Latest)
- New tabbed interface with Sign In and Sign Up options
- Sign Up shows role selection (Client, Host, Driver)
- Client accounts have instant access
- Host and Driver accounts show verification requirement notice
- After login, dashboard selector shows verification status badges (Pending, Verified)

### Driver Profile Enhancement (Latest)
- Added userId column to drivers table for proper user-driver linking
- `/api/driver/profile` endpoint now correctly matches by userId
- Enables driver verification status display on login page

### Host/Driver Verification System (January 2026)
- **Host Verification Tab**: Admin can review, approve, or reject host applications
- **Driver Verification Tab**: Admin can review driver applications with stats
- **Profile Requests Tab**: Admin reviews contact info change requests (email/phone) before applying
- **Host Dashboard Profile Tab**: Hosts can update basic info, request contact changes (require admin approval)
- **API Endpoints**:
  - `GET /api/admin/hosts` - List all hosts with verification stats
  - `POST /api/admin/hosts/:id/verify` - Approve/reject host
  - `POST /api/admin/drivers/:id/verify` - Approve/reject driver
  - `GET /api/admin/profile-requests` - List pending contact change requests
  - `POST /api/admin/profile-requests/:id/approve` - Approve and apply change
  - `POST /api/admin/profile-requests/:id/reject` - Reject with note
  - `GET /api/host/profile` - Get current host profile
  - `POST /api/host/profile` - Update host basic info
  - `POST /api/host/request-contact-change` - Submit email/phone change request

### Navigation Updates
- Added Transfers and About links to main navigation
- Added Safaris link to mobile menu
- Reorganized navigation for better user flow
- Login page connects to all dashboards (Admin, Driver, Host, Client)

### Safari Page Enhancements
- Added Group/Private toggle for safari filtering
- Added WhatsApp inquiry button in header
- Added floating WhatsApp CTA button
- Custom request form already present
- Removed group size option from safari package details (per user request)

### Virtual Safari Page Overhaul
- Complete visual redesign with immersive dark theme
- Live stats display (viewers, countries, reactions, shares)
- Animated viewer counts with real-time updates
- Enhanced video player with fullscreen, volume controls
- Live chat sidebar with host badges
- Paywall system with subscription and one-time payment options
- Preview restart functionality after paywall

### Dynamic Distance-Based Pricing (Transfers)
- Added getDistanceSurcharge function for radius-based pricing
- Pricing tiers: Standard (0-30km), +10% (31-50km), +20% (51-100km), +30% (101-200km), +50% (200km+)
- Distance surcharge displayed in fare estimate when applicable
- Popular Routes section now shows dynamic pricing with surcharge badges and original price strikethrough

### Admin Page Navigation
- Created reusable AdminPageHeader component with back navigation
- All admin pages (Fleet, Driver Verification, Commissions, Safari CMS, Experiences CMS, Transfers CMS, SMS Management) now have consistent back buttons
- Back button navigates to /admin-dashboard

### Admin Dashboard Driver Status
- Added real-time driver online/offline status section in Overview tab
- Shows 12 online and 8 offline drivers with pulse animation indicators
- Displays driver name, vehicle, city, and last seen/trips today
- Green-tinted cards for online drivers, gray for offline

### Contact Page
- Complete contact page with form validation
- Office locations for Nairobi (HQ), Mombasa, and Kisumu
- FAQ section with expandable answers
- WhatsApp integration button

### Fleet Management Module (Admin)
- Complete vehicle management with grid/table views
- Vehicle cards showing earnings, status, driver, city, insurance status
- Add vehicle dialog with document upload
- Maintenance log tracking
- Fare configuration settings
- Vehicle surcharges by type

### Driver Verification Center (Admin)
- New dedicated page at `/admin/driver-verification`
- Stats overview (pending, in review, approved, rejected)
- Document review workflow with status tracking
- Approve/reject functionality with rejection notes
- Document types: National ID, Driver License, PSV Badge, Good Conduct, Vehicle Docs, Profile Photo

### Driver Dashboard Enhancements
- Live availability toggle (Online/Offline)
- Accepting rides toggle
- Documents section with status tracking
- Document expiry warnings
- Upcoming bookings display
- Enhanced earnings display with pending payouts
- WhatsApp alerts configuration

### Host Dashboard Enhancements
- Experience Payout Tracker showing:
  - Experience name, bookings, revenue
  - Commission calculation (20%)
  - Net payout amounts
  - Payment status
- Payout History with export capability
- Content management section
- Referral program integration

### Client Dashboard Enhancements
- Sidebar navigation with tabs
- Booking History with receipt download buttons
- Saved Trips/Wishlist section
- Virtual Pass access
- Settings section
- Loyalty points display

### Homepage UI Improvements (Latest)
- **How It Works Section**: Redesigned with colored gradient icons (Search, CreditCard, Users, Star), improved animations with Framer Motion, step arrows between cards
- **Experience the Magical Kenya Section**: Added interactive Physical Tours / Virtual Tours tabs with smooth AnimatePresence transitions
- Physical Tours tab shows local experiences with images
- Virtual Tours tab shows live streams and recorded content with viewer counts

### Dashboard Sign Out Buttons
- Added Sign Out button to Admin, Driver, Host, and Client dashboards
- All sign out buttons redirect to `/api/logout`
- Consistent red styling for visual clarity

### Authentication
- Replit Auth integration supports Google, GitHub, Apple, and email login
- Login page shows dashboard selector after authentication (Client, Host, Driver, Admin)
- All booking endpoints require authentication

### Admin API Security
- All `/api/admin/*` endpoints secured with `isAuthenticated` middleware
- Prevents unauthenticated access to sensitive admin data

### Admin Client Portal (January 2026)
- **All Bookings Tab**: View all client bookings (transfers, safaris, experiences) with search/filter
- **Booking History Tab**: View completed bookings with receipt download functionality
- **Virtual Passes Tab**: Manage virtual safari subscriptions with active/expired status
- API endpoints: `/api/admin/client-bookings`, `/api/admin/subscriptions`, `/api/admin/bookings/:type/:id/status`
- Status management: Admins can update booking status (pending, confirmed, completed, cancelled)

### Authentication (January 2026)
- Uses Replit Auth for authentication
- Supports Google, GitHub, Apple, and email login
- Login page shows "Sign In" button that redirects to Replit Auth
- After authentication, dashboard selector appears (Client, Host, Driver, Admin)
- Sign out functionality via /api/logout endpoint

### Pages Structure
```
/                           - Home
/transfers                  - Airport Transfers
/safaris                    - Safari Listings
/safaris/:slug              - Safari Details
/adventures                 - Experiences
/about                      - About Page
/contact                    - Contact
/login                      - Login

/admin-dashboard            - Admin Overview
/admin/safari-cms           - Safari CMS
/admin/fleet                - Fleet Management
/admin/driver-verification  - Driver Verification
/admin/commissions          - Commissions
/admin/experiences-cms      - Experiences CMS
/admin/transfers-cms        - Transfers CMS
/admin/sms-management       - SMS Management

/driver-dashboard           - Driver Dashboard
/host-dashboard             - Host Dashboard
/client-dashboard           - Client Dashboard
```