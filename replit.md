# Jambo Xpress

## Overview

Jambo Xpress is a travel and transportation platform for Kenya, offering airport transfers, safaris, and local experiences. It provides booking capabilities through a full-stack TypeScript application with a React frontend and an Express backend. The platform aims to be a comprehensive solution for travel within Kenya, integrating various services and catering to clients, hosts, and drivers with dedicated dashboards and administrative tools.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
-   **Framework**: React 18 with TypeScript
-   **Routing**: Wouter
-   **State Management**: TanStack React Query
-   **Styling**: Tailwind CSS v4 with CSS variables, shadcn/ui (New York style) built on Radix UI primitives
-   **Animations**: Framer Motion
-   **Form Handling**: React Hook Form with Zod validation
-   **Theme Support**: Dark/light mode with system preference detection
-   **UI/UX**: Emphasis on a modern, immersive design, especially for virtual experiences, with interactive elements and clear navigation. Dashboards are designed for different user roles (Admin, Driver, Host, Client) with specific functionalities.

### Backend
-   **Framework**: Express.js with TypeScript
-   **Server**: Node.js HTTP server
-   **API Pattern**: RESTful endpoints prefixed with `/api`
-   **Build Tool**: esbuild for production bundling

### Data Layer
-   **ORM**: Drizzle ORM configured for PostgreSQL
-   **Schema**: `shared/schema.ts` for shared type definitions, Drizzle-Zod for runtime validation
-   **Storage**: Abstract storage interface (`IStorage`) designed for database integration.

### Core Features
-   **Booking System**: Supports airport transfers, safaris, and various local experiences.
-   **Authentication**: Supports email/password registration and Google sign-in. Role-based access control for Admin, Host, Driver, and Client dashboards. Passwords are securely hashed using bcrypt.
-   **Payout System**: Tracks and manages earnings for hosts and drivers with commission calculations.
-   **Verification System**: Admin-controlled workflow for approving host and driver applications, including document review and profile change requests.
-   **CMS**: Administrative content management for safaris, experiences, transfers, and fleet.
-   **Dynamic Pricing**: Distance-based pricing for transfers with tiered surcharges.
-   **Trip Lifecycle Management**: Full trip tracking with driver start/end controls, GPS tracking activation, admin remote trip termination, and client rating prompts upon completion.
-   **Admin Tools**: Comprehensive dashboards for managing bookings, users, payouts, fleet, content, and active transfer monitoring. Includes role management for assigning user roles (Client, Driver, Host, Admin). Sidebar navigation includes notification badges showing pending items count for tabs requiring attention (experience approvals, incoming transfers, etc.).
-   **Analytics & Reporting**: Financial reports with date range filtering, revenue breakdown by service type, CSV export and PDF export for financial transactions and payouts. Reports include gross/paid/pending revenue, booking status summaries, and commission tracking. Individual booking receipts can be exported as PDF.
-   **Virtual Experiences**: Dedicated pages with immersive UI, live stats, chat, and subscription-gated paywall functionality for virtual safaris. Client dashboard includes virtual access panel with expiry logic (>7 days → Continue, 1-7 days → Renew highlight, Expired → Renew Now).
-   **Subscription System**: Stripe-powered subscriptions with Basic ($9.99/mo) and Premium ($29/mo) tiers. Automatic access control via webhooks - active subscribers get full virtual experience access, free users get 2-minute previews with paywall. Yearly billing options with discounts. User schema includes stripeCustomerId, stripeSubscriptionId, subscriptionStatus, accessLevel, and subscriptionExpiresAt fields.
-   **Safari Customization Requests**: Users can submit custom safari requests which are saved to the database and trigger admin notifications.
-   **Progressive Web App (PWA)**: Installable mobile app experience with offline caching, app icons, and service worker support via vite-plugin-pwa.
-   **Client Dashboard**: Real-time booking management with status-based CTAs (View/Retry Payment/Pay Now/WhatsApp Reminder), summary bar showing upcoming bookings count, active virtual access count, and unpaid bookings alert. Includes upgrade suggestions based on user behavior.
-   **Host Dashboard**: Promotion management with ROI tracking (views gained, bookings gained, estimated revenue, ROI percentage). Summary stats for active promotions.
-   **Upgrade Suggestions Engine**: Contextual upgrade prompts based on user booking history with 7-day cooldown after dismissal. Tracks shown/clicked/converted states for analytics.
-   **Referral System**: Users receive unique referral codes and earn points for successful referrals. Admin configurable settings for referrer/referred rewards, expiry days, and status tracking. API endpoints: `/api/referrals/my-code`, `/api/admin/referrals`, `/api/admin/referral-settings`.
-   **Loyalty Points Program**: Tier-based system (Bronze/Silver/Gold/Platinum) with points earned per dollar spent. Rewards catalog for point redemption, admin can award bonus points. Schema includes loyaltyPoints, loyaltyTransactions, loyaltyRewards, loyaltySettings tables.

### Project Structure
-   `client/`: React frontend
-   `server/`: Express backend
-   `shared/`: Shared types and schemas
-   `migrations/`: Database migrations

## External Dependencies

-   **Database**: PostgreSQL
-   **ORM Utilities**: Drizzle Kit (for migrations)
-   **Authentication**: Email/password with bcrypt hashing, Google OAuth
-   **Payments**: Stripe for subscription payments with stripe-replit-sync for webhook management
-   **UI Libraries**: Radix UI, Lucide React (icons), Embla Carousel, Vaul (drawer)
-   **Development Tools**: Vite, Replit Plugins (Cartographer, dev banner, runtime error overlay), Meta Images Plugin
-   **Fonts**: Outfit, DM Sans (Google Fonts)

## Recent Changes

### Live Stream System & Document Uploads (Latest)
- Host dashboard now has full live stream functionality with go-live/end-stream controls
- Hosts can select from approved experiences and start live streaming directly
- Admin Virtual Experiences Monitor shows all live streams in real-time with 10-second refresh
- Grid monitor mode with 2x2, 3x3, or 4x4 layouts for multi-stream monitoring
- Chat moderation with blocked patterns for phone numbers, emails, and inappropriate content
- Virtual experience checkbox added to experience creation form for hosts
- Document upload system for hosts and drivers with file storage
- Driver document URLs: profilePhotoUrl, nationalIdUrl, licenseUrl, psvBadgeUrl, goodConductUrl, insuranceUrl
- Host document URLs: profilePhotoUrl, idCardUrl, certificateUrl
- API endpoints: `/api/host/experiences/:id/go-live`, `/api/host/experiences/:id/end-stream`, `/api/upload`, `/api/host/documents`, `/api/driver/documents`

### Dual Payment System
- Added M-Pesa as alternative payment method alongside card payments
- PaymentMethodSelector component allows users to choose between Card (Visa/Mastercard) and M-Pesa (mobile money)
- Virtual tour subscriptions now support both payment methods from pricing page
- Paid placements in host dashboard support both payment methods
- M-Pesa flow: phone number validation for Kenyan numbers (254 prefix), STK push simulation
- API endpoints: `/api/mpesa/subscription-checkout`, `/api/mpesa/placement-checkout`
- Payment transactions recorded with payment method type for tracking

### Subscription System
- Integrated Stripe subscription management with automatic webhook handling via stripe-replit-sync
- Added Basic ($9.99/mo, $99/yr) and Premium ($29/mo, $290/yr) subscription tiers
- User schema extended with Stripe fields: stripeCustomerId, stripeSubscriptionId, subscriptionStatus, accessLevel, subscriptionExpiresAt
- Webhook handler processes subscription events (created/updated/deleted) and automatically grants/revokes access
- Virtual experiences page now checks subscription status and gates content accordingly
- Pricing page displays live products from Stripe with monthly/yearly billing toggle
- Free users see 2-minute preview with paywall; subscribers get full access

### Referral and Loyalty Systems
- Added referral system with unique user codes, referrer/referred rewards, and admin management
- Built loyalty points program with Bronze/Silver/Gold/Platinum tiers based on lifetime points
- Admin dashboard now includes Referral System and Loyalty Points tabs
- Referral settings: configurable rewards, expiry days, and status tracking
- Loyalty features: points per dollar, tier thresholds, rewards catalog, bonus point awarding
- Mobile-responsive safaris page with collapsible filter drawer using Sheet component